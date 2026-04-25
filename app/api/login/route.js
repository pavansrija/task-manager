import { NextResponse } from "next/server";
import connectDB from "@/db";
import User from "@/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  const { email, password } = await req.json();

  await connectDB();

  const user = await User.findOne({ email });

  if (!user) {
    return NextResponse.json({ message: "User not found" });
  }

  const check = await bcrypt.compare(password, user.password);

  if (!check) {
    return NextResponse.json({ message: "Wrong Password" });
  }

  return NextResponse.json({ message: "Login Success" });
}