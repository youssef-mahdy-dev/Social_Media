import multer from "multer";
export declare enum StorageEnum {
    MEMORY = "MEMORY",
    DISK = "DISK"
}
export declare const fileValidation: {
    images: string[];
    pdf: string[];
    doc: string[];
};
export declare const cloudFileUpload: ({ validation, storageApproach, maxSizeMB, }: {
    validation?: string[];
    storageApproach?: StorageEnum;
    maxSizeMB?: number;
}) => multer.Multer;
//# sourceMappingURL=cloud.multer.d.ts.map