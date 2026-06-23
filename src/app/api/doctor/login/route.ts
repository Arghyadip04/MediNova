import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import Doctor from "@/models/Doctor";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all fields.",
        },
        {
          status: 400,
        }
      );
    }

    const doctor = await Doctor.findOne({ email });

    if (!doctor) {
      return NextResponse.json(
        {
          success: false,
          message: "Doctor not found.",
        },
        {
          status: 404,
        }
      );
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      doctor.password
    );

    if (!isPasswordCorrect) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid password.",
        },
        {
          status: 401,
        }
      );
    }

    const token = jwt.sign(
      {
        id: doctor._id,
        email: doctor.email,
        role: "doctor",
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "7d",
      }
    );

    return NextResponse.json({
      success: true,
      message: "Login Successful",
      token,
      doctor: {
        id: doctor._id,
        fullName: doctor.fullName,
        email: doctor.email,
      },
    });

  } catch (error) {
    console.error("Doctor Login Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}