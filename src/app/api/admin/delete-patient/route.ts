import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import User from "@/models/User";

export async function DELETE(request: NextRequest) {
  try {
    await connectDB();

    const { id } = await request.json();

    await User.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Patient Deleted Successfully!",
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