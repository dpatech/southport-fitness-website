import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, message, type } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    await db.insert(inquiries).values({
      name,
      email,
      phone,
      message,
      type
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Failed to save inquiry:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}