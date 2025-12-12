import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const logos = await prisma.partnerLogo.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: {
        position: "asc",
      },
    });

    return NextResponse.json(
      { success: true, data: logos },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error fetching partner logos:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
