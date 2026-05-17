import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const order = await db.order.findUnique({
      where: { id },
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
    });

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    // Verify access: admin can see any order, trader can see own orders,
    // supplier can see orders containing their products
    if (user.role === 'trader' && order.userId !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (user.role === 'supplier') {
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

      // Check if any order item belongs to this supplier
      const hasSupplierProduct = order.items.some(item =>
        supplierIds.includes(item.product.supplierId)
      );

      if (!hasSupplierProduct) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      }
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error('Order fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    // Find the order first
    const existingOrder = await db.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: {
              select: { supplierId: true },
            },
          },
        },
      },
    });

    if (!existingOrder) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    // Parse body safely — default to { paymentStatus: 'paid' } if no body or invalid JSON
    let body: { paymentStatus?: string; status?: string } = {};
    try {
      const text = await request.text();
      if (text.trim()) {
        body = JSON.parse(text);
      }
    } catch {
      // If JSON parsing fails, use default empty body
    }

    const paymentStatus = body.paymentStatus || 'paid';
    const orderStatus = body.status;

    // Build update data
    const updateData: { paymentStatus?: string; status?: string } = {};

    // Payment status update — only the order owner or admin can update payment
    if (paymentStatus) {
      const validPaymentStatuses = ['pending', 'paid', 'failed', 'refunded'];
      if (!validPaymentStatuses.includes(paymentStatus)) {
        return NextResponse.json(
          { error: `Invalid payment status. Must be one of: ${validPaymentStatuses.join(', ')}` },
          { status: 400 }
        );
      }

      // Only the order owner or admin can update payment status
      if (existingOrder.userId === user.id || user.role === 'admin') {
        updateData.paymentStatus = paymentStatus;
      } else {
        return NextResponse.json({ error: 'Forbidden: cannot update payment status' }, { status: 403 });
      }
    }

    // Order status update — only admin or supplier can update order status
    if (orderStatus) {
      const validStatuses = ['pending', 'processing', 'shipped', 'completed', 'cancelled'];
      if (!validStatuses.includes(orderStatus)) {
        return NextResponse.json(
          { error: `Invalid order status. Must be one of: ${validStatuses.join(', ')}` },
          { status: 400 }
        );
      }

      if (user.role === 'admin') {
        updateData.status = orderStatus;
      } else if (user.role === 'supplier') {
        // Supplier can only mark orders containing their products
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
        const hasSupplierProduct = existingOrder.items.some(item =>
          supplierIds.includes(item.product.supplierId)
        );

        if (hasSupplierProduct) {
          // Suppliers can: cancel pending orders, mark processing as shipped
          if (
            (orderStatus === 'cancelled' && existingOrder.status === 'pending') ||
            (orderStatus === 'shipped' && existingOrder.status === 'processing') ||
            (orderStatus === 'processing' && existingOrder.status === 'pending')
          ) {
            updateData.status = orderStatus;
          } else {
            return NextResponse.json(
              { error: 'Suppliers can only cancel pending orders, move pending to processing, or mark processing orders as shipped' },
              { status: 403 }
            );
          }
        } else {
          return NextResponse.json({ error: 'Forbidden: order does not contain your products' }, { status: 403 });
        }
      } else if (user.role === 'trader' && existingOrder.userId === user.id) {
        // Traders can cancel their own pending orders
        if (orderStatus === 'cancelled' && existingOrder.status === 'pending') {
          updateData.status = orderStatus;
        } else {
          return NextResponse.json(
            { error: 'Traders can only cancel pending orders' },
            { status: 403 }
          );
        }
      } else {
        return NextResponse.json({ error: 'Forbidden: cannot update order status' }, { status: 403 });
      }
    }

    // Ensure there's something to update
    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: 'No valid fields to update' },
        { status: 400 }
      );
    }

    const order = await db.order.update({
      where: { id },
      data: updateData,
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
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error('Order update error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
