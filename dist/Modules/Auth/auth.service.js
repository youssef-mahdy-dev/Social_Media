import { UserModel } from "../../DB/models/user.model.js";
import { UserRepository } from "../../DB/repository/user.repository.js";
import { BadRequestException, ConflictException, NotFoundException, } from "../../utils/response/error.response.js";
import { generateOtp } from "../../utils/generateOtp.js";
import { compareHash, generateHash, } from "../../utils/security/hash.js";
import { emailEvent } from "../../utils/events/email.events.js";
import { createLoginCredentials } from "../../utils/token/token.js";
class AuthenticationService {
    _userModel = new UserRepository(UserModel);
    constructor() { }
    // 1. Signup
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
    // 2. Login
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
            refreshToken: refresh_token
        });
    };
    // 3. Confirm Email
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
}
export default new AuthenticationService();
//# sourceMappingURL=auth.service.js.map