import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, telegramOrWhatsapp, email, message } = body;

    if (!name || !telegramOrWhatsapp || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const contact = await prisma.contact.create({
      data: { name, telegramOrWhatsapp, email, message },
    });

    return NextResponse.json(
      { success: true, message: "Contact submitted successfully", contact },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error creating contact:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
