import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const material = searchParams.get('material');
    const maxBudget = searchParams.get('maxBudget');

    // Get all products with their costs and suppliers
    const where: Record<string, unknown> = {};
    if (material) where.material = material;
    if (maxBudget) where.price = { lte: parseFloat(maxBudget) };

    const products = await db.product.findMany({
      where,
      include: {
        supplier: true,
        costs: true,
      },
    });

    if (!products.length) {
      return NextResponse.json({
        recommendation: null,
        message: 'No products found matching your criteria',
      });
    }

    // Expert System: Score each product
    const scoredProducts = products.map((product) => {
      const cost = product.costs[0];

      // Cost efficiency score (lower price = higher score)
      const maxPrice = Math.max(...products.map((p) => p.price));
      const priceScore = Math.round(((maxPrice - product.price) / maxPrice) * 100);

      // Quality score (supplier rating)
      const qualityScore = Math.round((product.supplier.rating / 5) * 100);

      // Delivery score
      const deliveryDays = parseInt(product.supplier.deliveryTime) || 10;
      const deliveryScore = Math.round(((15 - Math.min(deliveryDays, 15)) / 15) * 100);

      // Cost transparency score (has detailed cost breakdown)
      const hasCosts = cost ? 100 : 30;

      // Overall weighted score: Cost 35%, Quality 30%, Delivery 20%, Transparency 15%
      const overallScore = Math.round(
        priceScore * 0.35 +
        qualityScore * 0.30 +
        deliveryScore * 0.20 +
        hasCosts * 0.15
      );

      return {
        product,
        overallScore,
        priceScore,
        qualityScore,
        deliveryScore,
        costBreakdown: cost ? {
          materialCost: cost.materialCost,
          productionCost: cost.productionCost,
          transportCost: cost.transportCost,
          profitMargin: cost.profitMargin,
          finalPrice: cost.finalPrice,
        } : null,
      };
    });

    // Sort by overall score
    scoredProducts.sort((a, b) => b.overallScore - a.overallScore);

    const top3 = scoredProducts.slice(0, 3);

    return NextResponse.json({
      recommendation: top3[0],
      alternatives: top3.slice(1),
      totalAnalyzed: products.length,
      formula: 'Final Price = Material Cost + Production Cost + Transport Cost + Profit Margin',
      scoringWeights: {
        cost: '35%',
        quality: '30%',
        delivery: '20%',
        transparency: '15%',
      },
    });
  } catch (error) {
    console.error('Recommendation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
