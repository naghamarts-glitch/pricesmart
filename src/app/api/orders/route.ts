import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let whereClause: Record<string, unknown> = {};

    if (user.role === 'admin') {
      // Admin can see all orders
      whereClause = {};
    } else if (user.role === 'supplier') {
      // Supplier sees orders that contain their products
      // Find supplier records matching user's company
      const suppliers = await db.supplier.findMany({
        where: {
          OR: [
            { nameAr: user.company || '' },
            { name: user.company || '' },
          ],
        },
        select: { id: true },
      });
      const supplierIds = suppliers.map(s => s.id);

      if (supplierIds.length > 0) {
        // Find product IDs belonging to these suppliers
        const products = await db.product.findMany({
          where: { supplierId: { in: supplierIds } },
          select: { id: true },
        });
        const productIds = products.map(p => p.id);

        // Find orders that contain these products
        const orderItems = await db.orderItem.findMany({
          where: { productId: { in: productIds } },
          select: { orderId: true },
          distinct: ['orderId'],
        });
        const orderIds = orderItems.map(oi => oi.orderId);

        whereClause = { id: { in: orderIds } };
      } else {
        // If no supplier match found, return empty
        whereClause = { id: 'never-match' };
      }
    } else {
      // Trader sees only their own orders
      whereClause = { userId: user.id };
    }

    const orders = await db.order.findMany({
      where: whereClause,
      include: {
        user: {
          select: { id: true, name: true, email: true, phone: true, company: true },
        },
        items: {
          include: {
            product: {
              include: {
                supplier: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error('Orders fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { items, notes, paymentMethod, shippingAddress } = body;

    if (!items || !items.length) {
      return NextResponse.json(
        { error: 'Order must have at least one item' },
        { status: 400 }
      );
    }

    // Validate products and calculate total
    let totalPrice = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await db.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        return NextResponse.json(
          { error: `Product ${item.productId} not found` },
          { status: 404 }
        );
      }

      if (item.quantity < product.minOrder) {
        return NextResponse.json(
          { error: `Minimum order for ${product.name} is ${product.minOrder} pieces` },
          { status: 400 }
        );
      }

      const itemTotal = product.price * item.quantity;
      totalPrice += itemTotal;
      orderItems.push({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: product.price,
        totalPrice: itemTotal,
        selectedColor: item.selectedColor || null,
        selectedSize: item.selectedSize || null,
      });
    }

    const order = await db.order.create({
      data: {
        userId: user.id,
        totalPrice,
        notes: notes || null,
        paymentMethod: paymentMethod || 'cash',
        paymentStatus: paymentMethod === 'cash' ? 'pending' : 'pending',
        shippingAddress: shippingAddress || null,
        status: 'pending',
        items: {
          create: orderItems,
        },
      },
      include: {
        items: {
          include: {
            product: {
              include: {
                supplier: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
