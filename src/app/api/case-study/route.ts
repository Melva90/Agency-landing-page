import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const caseStudies = await prisma.caseStudy.findMany({
      where: {
        status: "PUBLISHED",
        deletedAt: null,
      },
      include: {
        CaseStudyService: {
          where: {
            deletedAt: null,
          },
        },
        CaseStudyTeamMember: {
          where: {
            deletedAt: null,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      { success: true, data: caseStudies },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error fetching case studies:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
