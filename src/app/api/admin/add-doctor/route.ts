import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import Doctor from "@/models/Doctor";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const {
      fullName,
      email,
      phone,
      specialization,
      experience,
      qualification,
      hospital,
      password,
    } = await req.json();

    if (
      !fullName ||
      !email ||
      !phone ||
      !specialization ||
      !experience ||
      !qualification ||
      !hospital ||
      !password
    ) {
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

    const existingDoctor = await Doctor.findOne({ email });

    if (existingDoctor) {
      return NextResponse.json(
        {
          success: false,
          message: "Doctor already exists.",
        },
        {
          status: 400,
        }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = await Doctor.create({
      fullName,
      email,
      phone,
      specialization,
      experience,
      qualification,
      hospital,
      password: hashedPassword,
    });

    return NextResponse.json({
      success: true,
      message: "Doctor Added Successfully",
      doctor,
    });

  } catch (error: any) {
  console.error("ADD DOCTOR ERROR:", error);

  return NextResponse.json(
    {
      success: false,
      message: error.message,
    },
    {
      status: 500,
    }
  );
}
}