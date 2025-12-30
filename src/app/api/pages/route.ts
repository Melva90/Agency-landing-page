import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const pages = await prisma.page.findMany({
    where: { isEnabled: true },
    select: {
      slug: true,
      title: true,
    },
  });

  return NextResponse.json(pages);
}
