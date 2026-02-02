import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Get a random featured tool
    const count = await prisma.tool.count();
    const skip = Math.floor(Math.random() * count);

    const tool = await prisma.tool.findFirst({
      skip,
      take: 1,
    });

    return NextResponse.json({ tool });
  } catch (error) {
    console.error('Featured tool fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch featured tool' },
      { status: 500 }
    );
  }
}