import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { config } from "dotenv";
import path from "node:path";
import authRouter from "./Modules/Auth/auth.controller.js";
import { globalErrorHandler } from "./utils/response/error.response.js";
import { connectDB } from "./DB/connection.js";
config({ path: path.resolve("./src/config/.env.dev") });
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        status: 429,
        message: "Too Many Requests,Please try again later",
    },
});
const bootstrap = async () => {
    const app = express();
    const port = Number(process.env.PORT) || 5000;
    app.use(cors(), express.json(), helmet());
    app.use("/api/v1/auth", authRouter);
    app.use(limiter);
    app.get("/", (req, res) => {
        return res.status(200).json({
            message: "Welcome To Social Media App",
        });
    });
    await connectDB();
    app.use("/*dummy", (req, res) => {
        return res.status(404).json({
            message: "Not found Handler",
        });
    });
    app.use(globalErrorHandler);
    app.listen(port, () => {
        console.log(`Server is Running on http://localhost:${port}`);
    });
};
export default bootstrap;
