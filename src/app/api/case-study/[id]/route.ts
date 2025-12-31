import { NextResponse, type NextRequest } from "next/server";
import { PrismaClient } from "@/generated/prisma/client";

const prisma = new PrismaClient();

export async function GET(
  context: { params: { id: string } } | { params: Promise<{ id: string }> }
) {
  const params =
    context.params instanceof Promise ? await context.params : context.params;

  const rawId = params?.id;
  if (!rawId) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const id = Number(rawId);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  try {
    const cs = await prisma.caseStudy.findFirst({
      where: {
        id,
        status: "PUBLISHED",
        deletedAt: null,
      },
      include: {
        CaseStudyService: { where: { deletedAt: null } },
        CaseStudyTeamMember: { where: { deletedAt: null } },
      },
    });

    if (!cs) {
      return NextResponse.json({ success: false, data: null }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: cs }, { status: 200 });
  } catch (err) {
    console.error("Error fetching case study by id:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
