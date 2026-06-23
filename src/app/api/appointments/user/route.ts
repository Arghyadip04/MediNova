import { NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import Appointment from "@/models/Appointment";

export async function GET() {
  try {
    await connectDB();

    // Temporary: fetch all appointments.
    // Later we'll filter by logged-in user.
    const appointments = await Appointment.find().sort({
      appointmentDate: 1,
    });

    return NextResponse.json({
      success: true,
      appointments,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch appointments.",
      },
      {
        status: 500,
      }
    );
  }
}