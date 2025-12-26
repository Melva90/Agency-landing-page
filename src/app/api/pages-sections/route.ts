export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

export async function GET() {
  const pages = await prisma.page.findMany({
    where: { isEnabled: true },
    orderBy: { id: "asc" },
    select: {
      slug: true,
      title: true,
      PageSection: {
        where: { isEnabled: true },
        orderBy: { order: "asc" },
        select: {
          key: true,
          label: true,
          order: true,
        },
      },
    },
  });

  return NextResponse.json(pages);
}
