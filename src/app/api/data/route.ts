import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const hotspots = await prisma.hotspot.findMany();
    const politicians = await prisma.politician.findMany();
    const tenders = await prisma.tender.findMany();

    return NextResponse.json({ hotspots, politicians, tenders }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
