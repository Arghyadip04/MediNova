import { NextResponse } from "next/server";
import { connectDB } from "@/config/db";

import Doctor from "@/models/Doctor";
import User from "@/models/User";
import Appointment from "@/models/Appointment";

export async function GET() {
  try {
    await connectDB();

    const totalDoctors = await Doctor.countDocuments();

    const totalPatients = await User.countDocuments({
      role: "patient",
    });

    const totalAppointments =
      await Appointment.countDocuments();

    const pendingAppointments =
      await Appointment.countDocuments({
        status: "Pending",
      });

    const confirmedAppointments =
      await Appointment.countDocuments({
        status: "Confirmed",
      });

    const rejectedAppointments =
      await Appointment.countDocuments({
        status: "Rejected",
      });

    return NextResponse.json({
      success: true,

      totalDoctors,
      totalPatients,
      totalAppointments,

      pendingAppointments,
      confirmedAppointments,
      rejectedAppointments,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}