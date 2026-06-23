import { NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import Doctor from "@/models/Doctor";

export async function GET() {
  try {
    await connectDB();

    const doctors = await Doctor.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      doctors,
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