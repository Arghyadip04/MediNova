import { NextRequest, NextResponse } from "next/server";
import { groq } from "@/lib/groq";

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        {
          success: false,
          message: "Message is required",
        },
        { status: 400 }
      );
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a helpful AI medical assistant. Provide educational information only. Never diagnose or prescribe treatment. Always advise consulting a qualified healthcare professional for medical concerns.",
        },
        {
          role: "user",
          content: message,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      max_tokens: 1024,
    });

    return NextResponse.json({
      success: true,
      reply: chatCompletion.choices[0]?.message?.content ?? "No response generated.",
    });
  } catch (error: any) {
    console.error("========== GROQ ERROR ==========");
    console.error(error);
    console.error("================================");

    return NextResponse.json(
      {
        success: false,
        message: error?.message || "AI Error",
      },
      { status: 500 }
    );
  }
}