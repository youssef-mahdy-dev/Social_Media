
import { randomInt } from "node:crypto";
export const generateOtp = (): string => String(randomInt(100000, 1000000));