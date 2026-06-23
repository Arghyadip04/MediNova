import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import Doctor from "@/models/Doctor";

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();

    const { id } = await req.json();

    await Doctor.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Doctor Deleted Successfully",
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