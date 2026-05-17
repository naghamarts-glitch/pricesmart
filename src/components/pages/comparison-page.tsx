'use client';

import { useAppStore, CompareItem } from '@/store/app-store';
import { t, isRTL, Language } from '@/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  GitCompare, X, Trash2, Package, ArrowLeft,
  Star, Truck, Shield, TrendingUp, Users
} from 'lucide-react';

export function ComparisonPage() {
  const { language, comparisonItems, removeFromComparison, clearComparison, navigate, setSelectedProductId } = useAppStore();
  const rtl = isRTL(language);
  const lang = language as Language;

  const getName = (item: CompareItem) => lang === 'ar' ? item.productNameAr : item.productName;
  const getMaterial = (item: CompareItem) => lang === 'ar' ? item.materialAr : item.material;
  const getSupplier = (item: CompareItem) => lang === 'ar' ? item.supplierNameAr : item.supplierName;

  // Find the best values for highlighting
  const bestPrice = comparisonItems.length > 0 ? Math.min(...comparisonItems.map(i => i.price)) : 0;
  const bestQuality = comparisonItems.length > 0 ? Math.max(...comparisonItems.map(i => i.qualityScore)) : 0;
  const bestDelivery = comparisonItems.length > 0 ? Math.max(...comparisonItems.map(i => i.deliveryScore)) : 0;
  const bestPriceScore = comparisonItems.length > 0 ? Math.max(...comparisonItems.map(i => i.priceScore)) : 0;

  const handleViewProduct = (productId: string) => {
    setSelectedProductId(productId);
    navigate('product-details');
  };

  // Empty state
  if (comparisonItems.length === 0) {
    return (
      <div className={`min-h-[60vh] flex flex-col items-center justify-center gap-6 p-8 ${rtl ? 'font-cairo' : 'font-inter'}`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-24 h-24 rounded-full bg-muted flex items-center justify-center"
        >
          <GitCompare className="h-10 w-10 text-muted-foreground" />
        </motion.div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground mb-2">{t(lang, 'comparison_empty')}</h2>
          <p className="text-muted-foreground">{t(lang, 'comparison_empty_desc')}</p>
        </div>
        <Button
          className="btn-gold text-navy font-semibold px-6"
          onClick={() => navigate('dashboard')}
        >
          <Package className="h-4 w-4 me-2" />
          {t(lang, 'comparison_add_from_products')}
        </Button>
      </div>
    );
  }

  const comparisonRows: { labelKey: string; icon: React.ElementType; render: (item: CompareItem) => React.ReactNode; getBest?: (item: CompareItem) => boolean }[] = [
    {
      labelKey: 'comparison_supplier',
      icon: Users,
      render: (item) => (
        <span className="text-sm font-medium">{getSupplier(item)}</span>
      ),
    },
    {
      labelKey: 'comparison_price',
      icon: TrendingUp,
      render: (item) => (
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gold">{item.price}</span>
          <span className="text-xs text-muted-foreground">{t(lang, 'egp')}/{t(lang, 'comparison_piece')}</span>
        </div>
      ),
      getBest: (item) => item.price === bestPrice,
    },
    {
      labelKey: 'comparison_material',
      icon: Package,
      render: (item) => (
        <Badge variant="outline" className="border-gold/30 text-gold">{getMaterial(item)}</Badge>
      ),
    },
    {
      labelKey: 'comparison_quality',
      icon: Shield,
      render: (item) => (
        <Badge variant="outline" className="border-gold/30">
          {item.quality === 'premium' ? (lang === 'ar' ? 'فاخرة' : 'Premium') :
           item.quality === 'high' ? (lang === 'ar' ? 'عالية' : 'High') :
           (lang === 'ar' ? 'متوسطة' : 'Medium')}
        </Badge>
      ),
    },
    {
      labelKey: 'comparison_quality_score',
      icon: Shield,
      render: (item) => (
        <div className="flex items-center gap-1.5">
          <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all"
              style={{ width: `${item.qualityScore * 10}%` }}
            />
          </div>
          <span className="text-sm font-bold text-emerald-500">{item.qualityScore}/10</span>
        </div>
      ),
      getBest: (item) => item.qualityScore === bestQuality,
    },
    {
      labelKey: 'comparison_price_score',
      icon: TrendingUp,
      render: (item) => (
        <div className="flex items-center gap-1.5">
          <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all"
              style={{ width: `${item.priceScore * 10}%` }}
            />
          </div>
          <span className="text-sm font-bold text-blue-500">{item.priceScore}/10</span>
        </div>
      ),
      getBest: (item) => item.priceScore === bestPriceScore,
    },
    {
      labelKey: 'comparison_delivery_score',
      icon: Truck,
      render: (item) => (
        <div className="flex items-center gap-1.5">
          <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all"
              style={{ width: `${item.deliveryScore * 10}%` }}
            />
          </div>
          <span className="text-sm font-bold text-amber-500">{item.deliveryScore}/10</span>
        </div>
      ),
      getBest: (item) => item.deliveryScore === bestDelivery,
    },
    {
      labelKey: 'comparison_min_order',
      icon: Package,
      render: (item) => (
        <span className="text-sm font-medium">{item.minOrder} {lang === 'ar' ? 'قطعة' : 'pcs'}</span>
      ),
    },
    {
      labelKey: 'comparison_delivery_time',
      icon: Truck,
      render: (item) => (
        <span className="text-sm font-medium">{item.supplierDeliveryTime} {t(lang, 'comparison_days')}</span>
      ),
    },
    {
      labelKey: 'comparison_rating',
      icon: Star,
      render: (item) => (
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 text-gold fill-gold" />
          <span className="text-sm font-bold">{item.supplierRating}</span>
        </div>
      ),
    },
    {
      labelKey: 'comparison_gender',
      icon: Users,
      render: (item) => (
        <Badge className={item.targetGender === 'men' ? 'bg-blue-600 text-white' : 'bg-pink-500 text-white'}>
          {item.targetGender === 'men' ? t(lang, 'comparison_men') : t(lang, 'comparison_women')}
        </Badge>
      ),
    },
  ];

  return (
    <div className={`min-h-screen p-4 sm:p-6 max-w-[1400px] mx-auto ${rtl ? 'font-cairo' : 'font-inter'}`}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
      >
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate('dashboard')}>
            <ArrowLeft className={`h-5 w-5 ${rtl ? 'rotate-180' : ''}`} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <GitCompare className="h-6 w-6 text-gold" />
              {t(lang, 'comparison_title')}
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              {t(lang, 'comparison_vs')} {comparisonItems.length} {t(lang, 'comparison_products')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="text-destructive border-destructive/30 hover:bg-destructive/10"
            onClick={clearComparison}
          >
            <Trash2 className="h-4 w-4 me-1" />
            {t(lang, 'comparison_clear_all')}
          </Button>
          <Button
            size="sm"
            className="btn-gold text-navy font-semibold"
            onClick={() => navigate('dashboard')}
          >
            <Package className="h-4 w-4 me-1" />
            {t(lang, 'comparison_go_products')}
          </Button>
        </div>
      </motion.div>

      {/* Comparison Cards View */}
      <div className="space-y-8">
        {/* Product Headers */}
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${comparisonItems.length}, minmax(0, 1fr))` }}>
          <AnimatePresence>
            {comparisonItems.map((item, i) => (
              <motion.div
                key={item.productId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-0 shadow-lg overflow-hidden">
                  <div className="relative h-48 bg-muted overflow-hidden">
                    <img
                      src={item.productImage}
                      alt={getName(item)}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        const materialFallbacks: Record<string, string> = {
                          cotton: '/images/products/cotton-1.png',
                          silk: '/images/products/silk-1.png',
                          polyester: '/images/products/polyester-1.png',
                          wool: '/images/products/wool-1.png',
                          linen: '/images/products/linen-1.png',
                        };
                        const fallback = materialFallbacks[item.material] || '/images/products/cotton-1.png';
                        if (!target.src.includes(fallback.split('/').pop() || '___')) {
                          target.src = fallback;
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <button
                      onClick={() => removeFromComparison(item.productId)}
                      className="absolute top-2 end-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-red-500 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-foreground text-base mb-1 line-clamp-2">
                      {getName(item)}
                    </h3>
                    <p className="text-sm text-muted-foreground">{getSupplier(item)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-lg font-bold text-gold">{item.price} {t(lang, 'egp')}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-3 border-gold/30 text-gold hover:bg-gold hover:text-navy"
                      onClick={() => handleViewProduct(item.productId)}
                    >
                      {t(lang, 'view_details')}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Comparison Table */}
        <Card className="border-0 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-navy to-navy/90 px-6 py-3">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <GitCompare className="h-5 w-5 text-gold" />
              {t(lang, 'comparison_table')}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-start px-4 py-3 text-sm font-semibold text-muted-foreground w-40">
                    {lang === 'ar' ? 'المعيار' : 'Criteria'}
                  </th>
                  {comparisonItems.map((item) => (
                    <th key={item.productId} className="text-start px-4 py-3">
                      <span className="text-sm font-semibold text-foreground">{getName(item)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, idx) => {
                  const RowIcon = row.icon;
                  return (
                    <tr key={row.labelKey} className={idx % 2 === 0 ? 'bg-muted/30' : ''}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <RowIcon className="h-4 w-4 text-gold shrink-0" />
                          <span className="text-sm font-medium text-foreground">{t(lang, row.labelKey)}</span>
                        </div>
                      </td>
                      {comparisonItems.map((item) => {
                        const isBest = row.getBest?.(item) && comparisonItems.length > 1;
                        return (
                          <td key={item.productId} className={`px-4 py-3 ${isBest ? 'bg-emerald-500/5' : ''}`}>
                            <div className="relative">
                              {row.render(item)}
                              {isBest && (
                                <Badge className="absolute -top-1 end-0 text-[9px] bg-emerald-500 text-white px-1 py-0">
                                  {t(lang, 'comparison_best')}
                                </Badge>
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Add more products */}
        {comparisonItems.length < 4 && (
          <div className="text-center py-6">
            <p className="text-muted-foreground text-sm mb-3">
              {lang === 'ar'
                ? `يمكنك إضافة ${4 - comparisonItems.length} منتجات أخرى للمقارنة`
                : `You can add ${4 - comparisonItems.length} more products to compare`}
            </p>
            <Button
              variant="outline"
              className="border-gold/30 text-gold hover:bg-gold hover:text-navy"
              onClick={() => navigate('dashboard')}
            >
              <Package className="h-4 w-4 me-2" />
              {t(lang, 'comparison_add_from_products')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
