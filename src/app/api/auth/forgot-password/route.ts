import { NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({
        success: false,
        message: "Email is required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({
        success: false,
        message: "No account found with this email.",
      });
    }

    // Temporary (Development Version)
    return NextResponse.json({
      success: true,
      message:
        "Account found! Password reset feature will be connected with email service later.",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json({
      success: false,
      message: "Server Error",
    });
  }
}