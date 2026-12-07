import { hash, compare } from "bcrypt";
export const generateHash = async (plaintext, saltRound = Number(process.env.SALT)) => {
    return await hash(plaintext, saltRound);
};
export const compareHash = async (plaintext, hash) => {
    return await compare(plaintext, hash);
};
//# sourceMappingURL=hash.js.map