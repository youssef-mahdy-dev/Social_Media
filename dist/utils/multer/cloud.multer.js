import {} from "express";
import multer, {} from "multer";
import os from "node:os";
import { v4 as uuid } from "uuid";
import { BadRequestException } from "../response/error.response.js";
export var StorageEnum;
(function (StorageEnum) {
    StorageEnum["MEMORY"] = "MEMORY";
    StorageEnum["DISK"] = "DISK";
})(StorageEnum || (StorageEnum = {}));
export const fileValidation = {
    images: ["image/png", "image/jpeg", "image/jpg"],
    pdf: ["application/pdf"],
    doc: [
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ],
};
export const cloudFileUpload = ({ validation = [], storageApproach = StorageEnum.MEMORY, maxSizeMB = 2, }) => {
    const storage = storageApproach === StorageEnum.MEMORY
        ? multer.memoryStorage()
        : multer.diskStorage({
            destination: os.tmpdir(),
            filename(req, file, cb) {
                cb(null, `${uuid()}-${file.originalname}`);
            },
        });
    function fileFilter(req, file, cb) {
        if (!validation.includes(file.mimetype)) {
            return cb(new BadRequestException("Invalid File Type"));
        }
        return cb(null, true);
    }
    return multer({
        fileFilter,
        limits: { fileSize: maxSizeMB * 1024 * 1024 },
        storage,
    });
};
//# sourceMappingURL=cloud.multer.js.map