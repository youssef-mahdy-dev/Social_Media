import { ObjectCannedACL, S3Client, type DeleteObjectCommandOutput, type DeleteObjectsCommandOutput } from "@aws-sdk/client-s3";
import { StorageEnum } from "./cloud.multer.js";
export declare const s3Config: () => S3Client;
export declare const uploadFile: ({ storageApproach, Bucket, ACL, path, file, }: {
    storageApproach?: StorageEnum;
    Bucket?: string;
    ACL?: ObjectCannedACL;
    path?: string;
    file: Express.Multer.File;
}) => Promise<string>;
export declare const uploadLargeFile: ({ storageApproach, Bucket, ACL, path, file, }: {
    storageApproach?: StorageEnum;
    Bucket?: string;
    ACL?: ObjectCannedACL;
    path?: string;
    file: Express.Multer.File;
}) => Promise<string>;
export declare const uploadFiles: ({ storageApproach, Bucket, ACL, path, files, }: {
    storageApproach?: StorageEnum;
    Bucket?: string;
    ACL?: ObjectCannedACL;
    path?: string;
    files: Express.Multer.File[];
}) => Promise<string[]>;
export declare const createPresignedURL: ({ Bucket, Path, originalname, ContentType, expiresIn, }: {
    Bucket?: string;
    Path?: string;
    originalname: string;
    ContentType: string;
    expiresIn?: number;
}) => Promise<{
    url: string;
    Key: string;
}>;
export declare const getFile: ({ Bucket, Key, }: {
    Bucket?: string;
    Key: string;
}) => Promise<import("@aws-sdk/client-s3").GetObjectCommandOutput>;
export declare const createGetPresignedURL: ({ Bucket, Key, expiresIn, downloadName, }: {
    Bucket?: string;
    Key: string;
    expiresIn?: number;
    downloadName?: string;
}) => Promise<string>;
export declare const deleteFile: ({ Bucket, Key, }: {
    Bucket?: string;
    Key: string;
}) => Promise<DeleteObjectCommandOutput>;
export declare const deleteFiles: ({ Bucket, urls, Quiet, }: {
    Bucket?: string;
    urls: string[];
    Quiet?: boolean;
}) => Promise<DeleteObjectsCommandOutput>;
//# sourceMappingURL=s3.config.d.ts.map