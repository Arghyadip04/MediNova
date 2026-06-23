import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import Doctor from "@/models/Doctor";

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const {
      id,
      fullName,
      email,
      phone,
      specialization,
      qualification,
      experience,
      hospital,
    } = await req.json();

    await Doctor.findByIdAndUpdate(id, {
      fullName,
      email,
      phone,
      specialization,
      qualification,
      experience,
      hospital,
    });

    return NextResponse.json({
      success: true,
      message: "Doctor Updated Successfully",
    });

  } catch (error) {
    console.error(error);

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