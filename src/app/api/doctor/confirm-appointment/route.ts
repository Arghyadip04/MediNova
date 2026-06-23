import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import Appointment from "@/models/Appointment";

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const { id } = await req.json();

    await Appointment.findByIdAndUpdate(id, {
      status: "Confirmed",
    });

    return NextResponse.json({
      success: true,
      message: "Appointment Confirmed Successfully",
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