import {
  DeleteObjectCommand,
  DeleteObjectsCommand,
  GetObjectCommand,
  ObjectCannedACL,
  PutObjectCommand,
  S3Client,
  type DeleteObjectCommandOutput,
  type DeleteObjectsCommandOutput,
} from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { createReadStream } from "node:fs";
import { v4 as uuid } from "uuid";
import { StorageEnum } from "./cloud.multer.js";
import { BadRequestException } from "../response/error.response.js";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const s3Config = () => {
  return new S3Client({
    region: process.env.AWS_REGION as string,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY as string,
    },
  });
};

export const uploadFile = async ({
  storageApproach = StorageEnum.MEMORY,
  Bucket = process.env.AWS_BUCKET_NAME as string,
  ACL = "private",
  path = "general",
  file,
}: {
  storageApproach?: StorageEnum;
  Bucket?: string;
  ACL?: ObjectCannedACL;
  path?: string;
  file: Express.Multer.File;
}) => {
  const command = new PutObjectCommand({
    Bucket,
    ACL,
    Key: `${process.env.APPLICATION_NAME}/${path}/${uuid()}-${file.originalname}`,
    Body:
      storageApproach === StorageEnum.MEMORY
        ? file.buffer
        : createReadStream(file.path),
    ContentType: file.mimetype,
  });

  await s3Config().send(command);

  if (!command.input.Key) {
    throw new BadRequestException("Fail to upload file");
  }

  return command.input.Key;
};

export const uploadLargeFile = async ({
  storageApproach = StorageEnum.MEMORY,
  Bucket = process.env.AWS_BUCKET_NAME as string,
  ACL = "private",
  path = "general",
  file,
}: {
  storageApproach?: StorageEnum;
  Bucket?: string;
  ACL?: ObjectCannedACL;
  path?: string;
  file: Express.Multer.File;
}) => {
  const upload = new Upload({
    client: s3Config(),
    params: {
      Bucket,
      ACL,
      Key: `${process.env.APPLICATION_NAME}/${path}/${uuid()}-${file.originalname}`,
      Body:
        storageApproach === StorageEnum.MEMORY
          ? file.buffer
          : createReadStream(file.path),
      ContentType: file.mimetype,
    },
    partSize: 5 * 1024 * 1024,
  });

  upload.on("httpUploadProgress", (progress) => {
    console.log("Upload Progress", progress);
  });

  const { Key } = await upload.done();

  if (!Key) {
    throw new BadRequestException("Fail to upload file");
  }

  return Key;
};

export const uploadFiles = async ({
  storageApproach = StorageEnum.MEMORY,
  Bucket = process.env.AWS_BUCKET_NAME as string,
  ACL = "private",
  path = "general",
  files,
}: {
  storageApproach?: StorageEnum;
  Bucket?: string;
  ACL?: ObjectCannedACL;
  path?: string;
  files: Express.Multer.File[];
}) => {
  return Promise.all(
    files.map((file) =>
      uploadFile({
        storageApproach,
        Bucket,
        ACL,
        path,
        file,
      }),
    ),
  );
};

export const createPresignedURL = async ({
  Bucket = process.env.AWS_BUCKET_NAME,
  Path = "general",
  originalname,
  ContentType,
  expiresIn = 120,
}: {
  Bucket?: string;
  Path?: string;
  originalname: string;
  ContentType: string;
  expiresIn?: number;
}) => {
  const command = new PutObjectCommand({
    Bucket,
    Key: `${process.env.APPLICATION_NAME}/${Path}/${uuid()}-${originalname}`,
    ContentType,
  });

  const url = await getSignedUrl(s3Config(), command, {
    expiresIn,
  });

  if (!url || !command.input.Key) {
    throw new BadRequestException("Fail to generate URL");
  }

  return {
    url,
    Key: command.input.Key,
  };
};

export const getFile = async ({
  Bucket = process.env.AWS_BUCKET_NAME as string,
  Key,
}: {
  Bucket?: string;
  Key: string;
}) => {
  const command = new GetObjectCommand({
    Bucket,
    Key,
  });

  return await s3Config().send(command);
};

export const createGetPresignedURL = async ({
  Bucket = process.env.AWS_BUCKET_NAME as string,
  Key,
  expiresIn = 120,
  downloadName,
}: {
  Bucket?: string;
  Key: string;
  expiresIn?: number;
  downloadName?: string;
}) => {
  const command = new GetObjectCommand({
    Bucket,
    Key,
    ...(downloadName
      ? {
          ResponseContentDisposition: `attachment; filename="${downloadName}"`,
        }
        : {}),
      });

      const url = await getSignedUrl(s3Config(), command, {
        expiresIn,
      });

  if (!url) {
    throw new BadRequestException("Fail to generate URL");
  }

  return url;
};


export const deleteFile = async ({
  Bucket = process.env.AWS_BUCKET_NAME as string,
  Key,
}: {
  Bucket?: string;
  Key: string;
}): Promise<DeleteObjectCommandOutput> => {
  const command = new DeleteObjectCommand({
    Bucket,
    Key,
  });

  return await s3Config().send(command);
};


export const deleteFiles = async ({
  Bucket = process.env.AWS_BUCKET_NAME as string,
  urls,
  Quiet = false,
}: {
  Bucket?: string;
  urls: string[];
  Quiet?: boolean;
}): Promise<DeleteObjectsCommandOutput> => {
  const Objects = urls.map((url) => {
    return { Key: url };
  });

  const command = new DeleteObjectsCommand({
    Bucket,
    Delete: {
      Objects,
      Quiet,
    },
  });

  return await s3Config().send(command);
};





