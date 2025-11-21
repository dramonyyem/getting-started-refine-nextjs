import User from "@models/User";
import { NextResponse } from "next/server";
import { encryptPassword } from "@utils/encryptor";
import connection from "@utils/connectDB";

export async function POST(req: Request) {
  await connection();
  const { email, password } = await req.json();
  const hashedPassword: string = await encryptPassword(password);
  const user = new User({
    email: email,
    username: email,
    password: hashedPassword,
  });
  await user.save();
  return Response.json(user, { status: 200 });
}
