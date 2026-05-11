import jwt, { type SignOptions } from "jsonwebtoken";
import config from "@/config";

export const generateToken = (
  userId: string,
  expiresIn: SignOptions["expiresIn"] = config.JWT_EXPIRE as SignOptions["expiresIn"],
): string => {
  return jwt.sign({ userId }, config.JWT_SECRET, { expiresIn });
};

export const generateRefreshToken = (userId: string): string => {
  return jwt.sign({ userId }, config.REFRESH_TOKEN_SECRET, {
    expiresIn: config.REFRESH_TOKEN_EXPIRE as SignOptions["expiresIn"],
  });
};

export const verifyToken = (token: string): { userId: string } | null => {
  try {
    const decoded = jwt.verify(token, config.JWT_SECRET) as { userId: string };
    return decoded;
  } catch (error) {
    return null;
  }
};

export const verifyRefreshToken = (
  token: string,
): { userId: string } | null => {
  try {
    const decoded = jwt.verify(token, config.REFRESH_TOKEN_SECRET) as {
      userId: string;
    };
    return decoded;
  } catch (error) {
    return null;
  }
};
