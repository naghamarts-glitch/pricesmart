import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const suppliers = await db.supplier.findMany({
      include: {
        products: {
          include: {
            costs: true,
          },
          take: 20,
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { rating: 'desc' },
    });

    return NextResponse.json(suppliers);
  } catch (error) {
    console.error('Suppliers fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
