import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/config/db";
import Appointment from "@/models/Appointment";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const appointment = await Appointment.create(body);

    return NextResponse.json(
      {
        success: true,
        message: "Appointment Booked Successfully",
        appointment,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to book appointment.",
      },
      {
        status: 500,
      }
    );
  }
}