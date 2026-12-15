import { rateLimit } from "express-rate-limit";
export const otpRequestLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
        status: 429,
        message: "Too many requests. Please try again later.",
    },
});
//# sourceMappingURL=otp.limiter.js.map