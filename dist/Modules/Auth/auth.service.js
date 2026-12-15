import { UserModel } from "../../DB/models/user.model.js";
import { UserRepository } from "../../DB/repository/user.repository.js";
import { BadRequestException, ConflictException, NotFoundException, UnauthorizedException, } from "../../utils/response/error.response.js";
import { generateOtp } from "../../utils/generateOtp.js";
import { compareHash, generateHash } from "../../utils/security/hash.js";
import { emailEvent } from "../../utils/events/email.events.js";
import { createLoginCredentials, generateToken, getSignature, getSignatureLevel } from "../../utils/token/token.js";
class AuthenticationService {
    _userModel = new UserRepository(UserModel);
    constructor() { }
    signup = async (req, res) => {
        const { username, email, password } = req.body;
        const checkUser = await this._userModel.findOne({
            filter: { email },
            select: "email",
        });
        if (checkUser) {
            throw new ConflictException("User Already Exists");
        }
        const otp = generateOtp();
        const otpExpiration = new Date(Date.now() + 5 * 60 * 1000);
        const user = await this._userModel.createUser({
            data: [
                {
                    username,
                    email,
                    password: await generateHash(password),
                    confirmEmailOTP: await generateHash(otp),
                    confirmEmailOTPExpiresAt: otpExpiration,
                },
            ],
            options: { validateBeforeSave: true },
        });
        await emailEvent.emit("confirmEmail", {
            to: email,
            verificationCode: otp,
            username,
        });
        return res.status(201).json({
            message: "User Created Successfully",
            user,
        });
    };
    login = async (req, res) => {
        const { email, password } = req.body;
        const user = await this._userModel.findOne({
            filter: { email },
        });
        if (!user) {
            throw new NotFoundException("User Not Found");
        }
        if (!(await compareHash(password, user.password))) {
            throw new BadRequestException("Invalid Password");
        }
        const { access_token, refresh_token } = await createLoginCredentials(user);
        return res.status(200).json({
            message: "Login Successfully",
            accessToken: access_token,
            refreshToken: refresh_token,
        });
    };
    refreshToken = async (req, res) => {
        const user = req.user;
        const decoded = req.decoded;
        if (!user || !decoded?.jti) {
            throw new UnauthorizedException("User not authenticated");
        }
        const signatures = getSignature(getSignatureLevel(user.role));
        const access_token = await generateToken({
            payload: { _id: user._id.toString() },
            secret: signatures.access_token,
            options: {
                expiresIn: Number(process.env.ACCESS_EXPIRES_IN),
                jwtid: decoded.jti,
            },
        });
        res.status(200).json({
            message: "Token Refreshed Successfully",
            accessToken: access_token,
        });
    };
    confirmEmail = async (req, res) => {
        const { email, otp } = req.body;
        const user = await this._userModel.findOne({
            filter: {
                email,
                confirmEmailOTP: { $exists: true },
                confirmEmailOTPExpiresAt: { $gt: new Date() },
                confirmedAt: { $exists: false },
            },
        });
        if (!user) {
            throw new NotFoundException("User Not Found");
        }
        if (!(await compareHash(otp, user.confirmEmailOTP))) {
            throw new BadRequestException("Invalid OTP");
        }
        await this._userModel.updateOne({
            filter: { email },
            update: {
                confirmedAt: new Date(),
                $unset: {
                    confirmEmailOTP: true,
                    confirmEmailOTPExpiresAt: true,
                },
            },
        });
        return res.status(200).json({
            message: "User Confirmed Successfully",
        });
    };
    forgetPassword = async (req, res) => {
        const { email } = req.body;
        const now = Date.now();
        const expiresAt = new Date(now + 5 * 60 * 1000);
        const otp = generateOtp();
        const hashedOtp = await generateHash(otp);
        const user = await this._userModel.findOneAndUpdate({
            filter: {
                email: email.trim(),
                forgetPasswordOTPExpiresAt: { $exists: false },
            },
            update: {
                $set: {
                    forgetPasswordOTP: hashedOtp,
                    forgetPasswordOTPExpiresAt: expiresAt,
                    forgetPasswordOTPAttempts: 0,
                },
            },
            select: "email firstName lastName",
        });
        if (user) {
            emailEvent.emit("resetPassword", {
                to: user.email,
                verificationCode: otp,
                username: `${user.firstName} ${user.lastName}`,
            });
        }
        res.status(200).json({
            message: "If this email is registered, you may receive a reset code",
        });
    };
    resendConfirmationOtp = async (req, res) => {
        const { email } = req.body;
        const now = Date.now();
        const ttlMs = 5 * 60 * 1000;
        const otp = generateOtp();
        const hashedOtp = await generateHash(otp);
        const user = await this._userModel.findOneAndUpdate({
            filter: {
                email: email.trim(),
                confirmedAt: { $exists: false },
                confirmEmailOTPExpiresAt: { $exists: false },
            },
            update: {
                $set: {
                    confirmEmailOTP: hashedOtp,
                    confirmEmailOTPExpiresAt: new Date(now + ttlMs),
                    confirmEmailOTPAttempts: 0,
                },
            },
            select: "email firstName lastName",
        });
        if (user) {
            emailEvent.emit("confirmEmail", {
                to: user.email,
                verificationCode: otp,
                username: `${user.firstName} ${user.lastName}`,
            });
        }
        res.status(200).json({
            message: "If this account needs confirmation, a new code has been sent",
        });
    };
    resetPassword = async (req, res) => {
        const { email, otp, password } = req.body;
        const errorMessage = "Invalid or expired code, request a new one";
        const user = await this._userModel.findOne({
            filter: {
                email: email.trim(),
                forgetPasswordOTPExpiresAt: { $gt: new Date() },
            },
            select: "forgetPasswordOTP forgetPasswordOTPAttempts",
        });
        const storedHash = user?.forgetPasswordOTP;
        if (!user || !storedHash) {
            throw new BadRequestException("Invalid or expired code, request a new one");
        }
        const attempts = user.forgetPasswordOTPAttempts;
        if (attempts == null || attempts >= 5) {
            throw new BadRequestException(errorMessage);
        }
        const reserved = await this._userModel.findOneAndUpdate({
            filter: {
                _id: user._id,
                forgetPasswordOTP: storedHash,
                forgetPasswordOTPExpiresAt: { $gt: new Date() },
                forgetPasswordOTPAttempts: attempts,
            },
            update: {
                $set: { forgetPasswordOTPAttempts: attempts + 1 },
            },
            select: "_id",
        });
        if (!reserved || !(await compareHash(otp, storedHash))) {
            throw new BadRequestException(errorMessage);
        }
        const hashedPassword = await generateHash(password);
        const updated = await this._userModel.findOneAndUpdate({
            filter: {
                _id: user._id,
                forgetPasswordOTP: storedHash,
                forgetPasswordOTPExpiresAt: { $gt: new Date() },
            },
            update: {
                $set: {
                    password: hashedPassword,
                    changeCredentialsTime: new Date(),
                },
                $unset: {
                    forgetPasswordOTP: true,
                    forgetPasswordOTPExpiresAt: true,
                    forgetPasswordOTPAttempts: true,
                },
            },
            select: "_id",
        });
        if (!updated) {
            throw new BadRequestException(errorMessage);
        }
        res.status(200).json({ message: "Password Reset Successfully" });
    };
}
export default new AuthenticationService();
//# sourceMappingURL=auth.service.js.map