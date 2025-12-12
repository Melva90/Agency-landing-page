import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, email, telegram, service, website, project } = body;

    if (!fullName || !email || !telegram || !service || !project) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const enquiry = await prisma.enquiry.create({
      data: { fullName, email, telegram, service, website, project },
    });

    return NextResponse.json(
      { success: true, message: "Enquiry submitted successfully", enquiry },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error creating enquiry:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
