import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const categories = await prisma.tool.findMany({
      distinct: ['category'],
      select: { category: true },
    });

    const categoryNames = categories.map((c) => c.category).sort();

    return NextResponse.json({ categories: categoryNames });
  } catch (error) {
    console.error('Categories fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}