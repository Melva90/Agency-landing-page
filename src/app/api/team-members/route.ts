import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const members = await prisma.teamMember.findMany({
      where: {
        deletedAt: null, 
      },
      orderBy: {
        order: "asc", 
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: members,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error fetching team members:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
