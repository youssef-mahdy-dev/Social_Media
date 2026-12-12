import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { config } from "dotenv";
import path from "node:path";
import authRouter from "./Modules/Auth/auth.controller.js";
import { BadRequestException, globalErrorHandler, } from "./utils/response/error.response.js";
import { connectDB } from "./DB/connection.js";
import userRouter from "./Modules/User/user.controller.js";
import { createGetPresignedURL, deleteFile, deleteFiles, getFile } from "./utils/multer/s3.config.js";
import { promisify } from "node:util";
import { pipeline } from "node:stream";
import { UserModel } from "./DB/models/user.model.js";
import { UserRepository } from "./DB/repository/user.repository.js";
import postRouter from "./Modules/post/post.controller.js";
const createS3WriteStreamPipe = promisify(pipeline);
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
    app.use("/api/v1/user", userRouter);
    app.use("/api/v1/post", postRouter);
    app.use(limiter);
    const user = UserModel;
    app.get("/", (req, res) => {
        return res.status(200).json({
            message: "Welcome To Social Media App",
        });
    });
    await connectDB();
    app.get("/uploads/presigned/*path", async (req, res) => {
        const { path } = req.params;
        const Key = path.join("/");
        const url = await createGetPresignedURL({
            Key,
        });
        return res.status(200).json({
            message: "Done",
            url,
        });
    });
    app.get("/uploads/*path", async (req, res) => {
        const { downloadName } = req.query;
        const { path } = req.params;
        const Key = path.join("/");
        const s3Response = await getFile({ Key });
        if (!s3Response.Body) {
            throw new BadRequestException("Fail to Fetch Asset");
        }
        res.setHeader("Content-Type", s3Response.ContentType || "application/octet-stream");
        if (typeof downloadName === "string") {
            const safeDownloadName = downloadName.replace(/[^\w.-]/g, "_");
            res.setHeader("Content-Disposition", `attachment; filename="${safeDownloadName}"`);
        }
        return await createS3WriteStreamPipe(s3Response.Body, res);
    });
    app.delete("/test-s3", async (req, res) => {
        const { key } = req.body;
        if (!key || typeof key !== "string") {
            throw new BadRequestException("Key is required");
        }
        const results = await deleteFile({
            Key: key,
        });
        return res.status(200).json({
            message: "Done",
            results,
        });
    });
    app.delete("/test-s3/batch", async (req, res) => {
        const { keys } = req.body;
        if (!Array.isArray(keys) ||
            keys.length === 0 ||
            keys.length > 1000 ||
            !keys.every((key) => typeof key === "string" && key.length > 0)) {
            throw new BadRequestException("Invalid keys array");
        }
        const results = await deleteFiles({
            urls: keys,
        });
        return res.status(200).json({
            message: "Done",
            results,
        });
    });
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
//# sourceMappingURL=app.controller.js.map