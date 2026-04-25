import { NextResponse } from "next/server";
import connectDB from "@/db";
import User from "@/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  const { email, password } = await req.json();

  await connectDB();

  const oldUser = await User.findOne({ email });

  if (oldUser) {
    return NextResponse.json({ message: "User already exists" });
  }

  const hash = await bcrypt.hash(password, 10);

  await User.create({
    email,
    password: hash,
  });

  return NextResponse.json({ message: "Signup Success" });
}