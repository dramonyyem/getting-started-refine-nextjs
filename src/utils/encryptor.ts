import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken"
dotenv.config();


const JWT_TOKEN = process.env.JWT_TOKEN as string;

const encryptPassword = async (password: string) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  return hashedPassword;
};
const decryptPassword = async (
  inputpassowrd: string,
  hashedpassword: string
  
) => {
  const checkPassword = await bcrypt.compare(inputpassowrd, hashedpassword);
  return checkPassword;
};

const generateAccessToken = async(payload: any) => {
  const token = await jwt.sign(payload, JWT_TOKEN, { expiresIn: "1h" });
  return token;
}

const generateRefreshToken = async (payload: any) => {
  const token = await jwt.sign(payload, JWT_TOKEN, { expiresIn: "7d" });
  return token;
};
export {
  encryptPassword,
  decryptPassword,
  generateAccessToken,
  generateRefreshToken,
};
