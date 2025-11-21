import User from "@models/User";
import { NextResponse } from "next/server";
import {
  decryptPassword,
  generateAccessToken,
  generateRefreshToken,
} from "@utils/encryptor";
import connection from "@utils/connectDB";

export async function POST(req: Request) {
  await connection();

  const { email, password } = await req.json();

  const user = await User.findOne({ email });
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const hashedPassword = user.password as string;
  const verifiedPassword = await decryptPassword(password, hashedPassword);

  if (!verifiedPassword) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const payload = {
    _id: user._id,
    email: user.email,
    phone: user.phone,
    name: user.name || user.email, // include name if exists
  };

  const accessToken = await generateAccessToken(payload);
  const refreshToken = await generateRefreshToken(payload);

  // Return user info + tokens
  return NextResponse.json(
    {
      user: {
        _id: user._id,
        name: user.email,
        email: user.email,
        phone: user.phone,
      },
      accessToken,
      refreshToken,
    },
    { status: 200 }
  );
}
