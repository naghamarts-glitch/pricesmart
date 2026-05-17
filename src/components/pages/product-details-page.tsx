'use client';

import { useEffect, useState, useCallback } from 'react';
import { useAppStore } from '@/store/app-store';
import { t, isRTL, TranslationKey } from '@/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import {
  ArrowRight, ArrowLeft, Star, Truck, MapPin, Package,
  ShoppingCart, BarChart3, TrendingUp,
  Ruler, Weight, Palette, Info, Award, Calendar, Check,
  Plus, Minus, X, ZoomIn, ChevronLeft, ChevronRight, GitCompare,
} from 'lucide-react';
import { toast } from 'sonner';

// Material-specific fallback images
const materialFallbacks: Record<string, string[]> = {
  cotton: ['/images/products/cotton-1.png', '/images/products/cotton-2.png', '/images/products/cotton-3.png', '/images/products/cotton-4.png', '/images/products/cotton-5.png'],
  silk: ['/images/products/silk-1.png', '/images/products/silk-2.png', '/images/products/silk-3.png', '/images/products/silk-4.png', '/images/products/silk-5.png'],
  polyester: ['/images/products/polyester-1.png', '/images/products/polyester-2.png', '/images/products/polyester-3.png', '/images/products/polyester-4.png', '/images/products/polyester-5.png'],
  wool: ['/images/products/wool-1.png', '/images/products/wool-2.png', '/images/products/wool-3.png', '/images/products/wool-4.png', '/images/products/wool-5.png'],
  linen: ['/images/products/linen-1.png', '/images/products/linen-2.png', '/images/products/linen-3.png', '/images/products/cotton-1.png', '/images/products/cotton-2.png'],
};

function getMaterialFallback(material: string, productId: string, imageIndex: number = 0): string {
  const fallbacks = materialFallbacks[material] || materialFallbacks.cotton;
  let hash = 0;
  for (let i = 0; i < productId.length; i++) {
    hash = ((hash << 5) - hash) + productId.charCodeAt(i);
    hash |= 0;
  }
  return fallbacks[(Math.abs(hash) + imageIndex) % fallbacks.length];
}

const colorMap: Record<string, string> = {
  'أبيض': '#FFFFFF', 'أسود': '#1a1a1a', 'رمادي': '#9CA3AF', 'كحلي': '#1E3A5F',
  'أزرق': '#3B82F6', 'سماوي': '#87CEEB', 'أحمر': '#EF4444', 'بيج': '#D4A574',
  'زيتي': '#556B2F', 'أخضر': '#22C55E', 'بنفسجي': '#8B5CF6', 'وردي': '#EC4899',
  'أصفر': '#EAB308', 'أزرق فاتح': '#93C5FD', 'عنابي': '#7F1D1D',
  'برتقالي': '#F97316',
};

interface ProductDetail {
  id: string; name: string; nameAr: string; description: string; descriptionAr: string;
  material: string; materialAr: string; price: number; minOrder: number;
  image: string; images: string; category: string; categoryAr: string;
  weight: string; width: string; color: string; colors: string; sizes: string;
  targetGender: string; quality: string; qualityScore: number; priceScore: number; deliveryScore: number;
  inStock: boolean; currency: string;
  supplier: { id: string; name: string; nameAr: string; logo: string; rating: number; deliveryTime: string; location: string; locationAr: string; description: string; descriptionAr: string; foundedYear: number | null; field: string | null; fieldAr: string | null; targetAudience: string | null; targetAudienceAr: string | null };
  costs: { materialCost: number; productionCost: number; transportCost: number; profitMargin: number; finalPrice: number }[];
}

export function ProductDetailsPage() {
  const { language, selectedProductId, navigate, token, addToCart, addToComparison, isInComparison, comparisonItems } = useAppStore();
  const rtl = isRTL(language);
  const Arrow = rtl ? ArrowRight : ArrowLeft;
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(50);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [addedToCart, setAddedToCart] = useState(false);

  // Gallery state
  const [allImages, setAllImages] = useState<string[]>([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (selectedProductId) {
      loadProduct();
    }
  }, [selectedProductId]);

  const loadProduct = async () => {
    setLoading(true);
    setAddedToCart(false);
    try {
      const res = await fetch(`/api/products/${selectedProductId}`);
      const data = await res.json();
      setProduct(data);
      setQuantity(data.minOrder);

      // Build image gallery
      const images = [data.image];
      if (data.images) {
        const extraImages = data.images.split(',').map((img: string) => img.trim()).filter(Boolean);
        images.push(...extraImages);
      }
      setAllImages(images);
      setActiveImageIndex(0);

      // Set default selections
      const colorList = data.colors ? data.colors.split(',') : [];
      const sizeList = data.sizes ? data.sizes.split(',') : [];
      if (colorList.length > 0) setSelectedColor(colorList[0].trim());
      if (sizeList.length > 0) setSelectedSize(sizeList[0].trim());
    } catch (err) {
      console.error('Failed to load product:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedColor || !selectedSize) {
      toast.error(language === 'ar' ? 'اختر اللون والمقاس أولاً' : 'Please select color and size first');
      return;
    }

    addToCart({
      productId: product.id,
      productName: product.name,
      productNameAr: product.nameAr,
      productImage: product.image,
      price: product.price,
      quantity,
      selectedColor,
      selectedSize,
      supplierId: product.supplier.id,
      supplierName: product.supplier.name,
      supplierNameAr: product.supplier.nameAr,
      minOrder: product.minOrder,
    });

    setAddedToCart(true);
    toast.success(language === 'ar' ? 'تمت الإضافة للسلة!' : 'Added to cart!');

    setTimeout(() => setAddedToCart(false), 3000);
  };

  // Zoom handlers
  const handleImageHover = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomOpen) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  }, [zoomOpen]);

  const handleZoomScroll = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.3 : 0.3;
    setZoomScale(prev => Math.min(Math.max(prev + delta, 1), 4));
  }, []);

  const navigateImage = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setActiveImageIndex(prev => prev > 0 ? prev - 1 : allImages.length - 1);
    } else {
      setActiveImageIndex(prev => prev < allImages.length - 1 ? prev + 1 : 0);
    }
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-8 w-32" />
        <div className="grid lg:grid-cols-2 gap-8">
          <Skeleton className="h-96 rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-20 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-6 text-center py-20">
        <Package className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
        <h3 className="text-lg font-bold mb-2">{t(language, 'no_data')}</h3>
        <Button variant="outline" onClick={() => navigate('dashboard')}>
          {language === 'ar' ? 'العودة للمنتجات' : 'Back to Products'}
        </Button>
      </div>
    );
  }

  const cost = product.costs[0];
  const colorList = product.colors ? product.colors.split(',').map(c => c.trim()) : [];
  const sizeList = product.sizes ? product.sizes.split(',').map(s => s.trim()) : [];
  const isMen = product.targetGender === 'men';
  const qualityBadge = product.quality === 'premium'
    ? { text: language === 'ar' ? 'فاخرة جدًا' : 'Premium', class: 'bg-amber-500 text-white' }
    : product.quality === 'high'
    ? { text: language === 'ar' ? 'عالية' : 'High', class: 'bg-emerald-500 text-white' }
    : { text: language === 'ar' ? 'متوسطة' : 'Medium', class: 'bg-blue-500 text-white' };

  return (
    <div className="p-4 sm:p-6 max-w-[1400px] mx-auto">
      {/* Back button */}
      <Button
        variant="ghost"
        className="mb-4"
        onClick={() => navigate('dashboard')}
      >
        <Arrow className="h-4 w-4 me-2" />
        {t(language, 'back')}
      </Button>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Product Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: rtl ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card className="border-0 shadow-lg overflow-hidden">
            {/* Main Image */}
            <div className="relative h-80 sm:h-[500px] bg-gradient-to-br from-muted to-muted/50 overflow-hidden group cursor-zoom-in"
              onClick={() => setZoomOpen(true)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIndex}
                  src={allImages[activeImageIndex]}
                  alt={language === 'ar' ? product.nameAr : product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onError={(e) => { const target = e.target as HTMLImageElement; const fb = getMaterialFallback(product.material, product.id, activeImageIndex); if (!target.src.includes(fb.split('/').pop() || '___')) { target.src = fb; } }}
                />
              </AnimatePresence>

              {/* Zoom icon */}
              <div className="absolute top-4 end-4 bg-white/80 dark:bg-black/50 backdrop-blur-sm rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-5 w-5 text-foreground" />
              </div>

              {/* Navigation arrows */}
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
                    className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white dark:hover:bg-black/70"
                  >
                    {rtl ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
                    className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white dark:hover:bg-black/70"
                  >
                    {rtl ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 start-4 flex flex-col gap-1.5">
                <Badge className={`${isMen ? 'bg-blue-600' : 'bg-pink-500'} text-white`}>
                  {isMen ? (language === 'ar' ? 'رجالي' : 'Men') : (language === 'ar' ? 'نسائي' : 'Women')}
                </Badge>
                <Badge className={qualityBadge.class}>
                  {qualityBadge.text}
                </Badge>
              </div>
              <div className="absolute top-4 end-14">
                <Badge className={product.inStock ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}>
                  {product.inStock
                    ? (language === 'ar' ? 'متوفر' : 'In Stock')
                    : (language === 'ar' ? 'غير متوفر' : 'Out of Stock')}
                </Badge>
              </div>

              {/* Image counter */}
              {allImages.length > 1 && (
                <div className="absolute bottom-3 end-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">
                  {activeImageIndex + 1} / {allImages.length}
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {allImages.length > 1 && (
              <div className="p-3 flex gap-2 overflow-x-auto">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-gold shadow-md scale-105'
                        : 'border-transparent hover:border-gold/30 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" onError={(e) => { const target = e.target as HTMLImageElement; const fb = getMaterialFallback(product.material, product.id, idx); if (!target.src.includes(fb.split('/').pop() || '___')) { target.src = fb; } }} />
                  </button>
                ))}
              </div>
            )}
          </Card>
        </motion.div>

        {/* Zoom Modal */}
        <AnimatePresence>
          {zoomOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
              onClick={() => { setZoomOpen(false); setZoomScale(1); }}
            >
              <button
                onClick={() => { setZoomOpen(false); setZoomScale(1); }}
                className="absolute top-4 end-4 z-10 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Zoom controls */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Button size="sm" variant="ghost" className="text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); setZoomScale(prev => Math.max(1, prev - 0.5)); }}>-</Button>
                <span className="text-white text-sm min-w-[40px] text-center">{Math.round(zoomScale * 100)}%</span>
                <Button size="sm" variant="ghost" className="text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); setZoomScale(prev => Math.min(4, prev + 0.5)); }}>+</Button>
                <Button size="sm" variant="ghost" className="text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); setZoomScale(1); }}>
                  {language === 'ar' ? 'إعادة' : 'Reset'}
                </Button>
              </div>

              {/* Navigation in zoom */}
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
                    className="absolute start-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30"
                  >
                    {rtl ? <ChevronRight className="h-6 w-6" /> : <ChevronLeft className="h-6 w-6" />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
                    className="absolute end-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30"
                  >
                    {rtl ? <ChevronLeft className="h-6 w-6" /> : <ChevronRight className="h-6 w-6" />}
                  </button>
                </>
              )}

              {/* Zoomable image */}
              <div
                className="relative w-full h-full overflow-hidden cursor-zoom-out"
                onClick={(e) => e.stopPropagation()}
                onMouseMove={handleImageHover}
                onWheel={handleZoomScroll}
              >
                <motion.img
                  key={activeImageIndex}
                  src={allImages[activeImageIndex]}
                  alt={language === 'ar' ? product.nameAr : product.name}
                  className="max-w-full max-h-full object-contain mx-auto"
                  style={{
                    transform: `scale(${zoomScale})`,
                    transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                    transition: 'transform 0.1s ease-out',
                  }}
                  drag={zoomScale > 1}
                  dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
                  dragElastic={0.1}
                  onError={(e) => { const target = e.target as HTMLImageElement; const fb = getMaterialFallback(product.material, product.id, activeImageIndex); if (!target.src.includes(fb.split('/').pop() || '___')) { target.src = fb; } }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: rtl ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-5"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy dark:text-white mb-2">
              {language === 'ar' ? product.nameAr : product.name}
            </h1>
            <div className="flex items-center gap-3 mb-3">
              <Badge variant="outline" className="text-gold border-gold">
                {language === 'ar' ? product.materialAr : product.material}
              </Badge>
              <span className="text-muted-foreground text-sm">
                {language === 'ar' ? product.categoryAr : product.category}
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar' ? product.descriptionAr : product.description}
            </p>
          </div>

          {/* Scores */}
          <div className="flex items-center gap-4">
            {[
              { label: language === 'ar' ? 'جودة' : 'Quality', value: product.qualityScore, color: 'text-emerald-500' },
              { label: language === 'ar' ? 'سعر' : 'Price', value: product.priceScore, color: 'text-blue-500' },
              { label: language === 'ar' ? 'تسليم' : 'Delivery', value: product.deliveryScore, color: 'text-amber-500' },
            ].map((score, i) => (
              <div key={i} className="text-center">
                <div className={`text-lg font-bold ${score.color}`}>{score.value}/10</div>
                <div className="text-xs text-muted-foreground">{score.label}</div>
              </div>
            ))}
          </div>

          <Separator />

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm text-muted-foreground">{t(language, 'price')} / {language === 'ar' ? 'قطعة' : 'piece'}</span>
              <div className="text-3xl font-bold text-gold">{product.price} {t(language, 'egp')}</div>
            </div>
            <div className="text-end">
              <span className="text-sm text-muted-foreground">{t(language, 'products_min_order')}</span>
              <div className="text-lg font-bold text-navy dark:text-white">{product.minOrder} {language === 'ar' ? 'قطعة' : 'pcs'}</div>
            </div>
          </div>

          {/* Color Selection */}
          {colorList.length > 0 && (
            <div>
              <h3 className="font-bold text-navy dark:text-white mb-2">{t(language, 'colors')}</h3>
              <div className="flex flex-wrap gap-2">
                {colorList.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all ${
                      selectedColor === c
                        ? 'border-gold bg-gold/10 shadow-md'
                        : 'border-border hover:border-gold/50'
                    }`}
                  >
                    <div
                      className="w-5 h-5 rounded-full border shadow-sm"
                      style={{ backgroundColor: colorMap[c] || '#ccc', borderColor: c === 'أبيض' ? '#e5e7eb' : 'transparent' }}
                    />
                    <span className="text-sm font-medium">{c}</span>
                    {selectedColor === c && <Check className="h-3 w-3 text-gold" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {sizeList.length > 0 && (
            <div>
              <h3 className="font-bold text-navy dark:text-white mb-2">{t(language, 'sizes')}</h3>
              <div className="flex flex-wrap gap-2">
                {sizeList.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`w-12 h-10 rounded-lg border-2 font-bold text-sm transition-all ${
                      selectedSize === s
                        ? 'border-gold bg-gold text-navy shadow-md'
                        : 'border-border hover:border-gold/50 text-foreground'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <h3 className="font-bold text-navy dark:text-white mb-2">{t(language, 'quantity')}</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center border-2 rounded-lg overflow-hidden border-gold/30">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(product.minOrder, quantity - 10))}
                  className="rounded-none hover:bg-gold/10"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-6 py-2 font-bold min-w-[80px] text-center text-lg">{quantity}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(quantity + 10)}
                  className="rounded-none hover:bg-gold/10"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="text-xl font-bold text-gold">
                {(product.price * quantity).toLocaleString()} {t(language, 'egp')}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              className={`flex-1 text-navy font-bold ${addedToCart ? 'bg-emerald-500 text-white' : 'btn-gold'}`}
              onClick={handleAddToCart}
              disabled={!product.inStock || !selectedColor || !selectedSize}
            >
              <ShoppingCart className="h-4 w-4 me-2" />
              {addedToCart ? t(language, 'details_added_to_cart') : t(language, 'details_add_to_cart')}
            </Button>
            <Button
              variant="outline"
              className={`border-gold/30 font-semibold ${
                isInComparison(product.id)
                  ? 'bg-gold/10 text-gold border-gold'
                  : 'text-gold hover:bg-gold hover:text-navy'
              }`}
              onClick={() => {
                if (isInComparison(product.id)) {
                  // Already in comparison - navigate to comparison page
                  navigate('comparison');
                } else if (comparisonItems.length >= 4) {
                  toast.error(language === 'ar' ? 'الحد الأقصى 4 منتجات للمقارنة' : 'Maximum 4 products for comparison');
                } else {
                  addToComparison({
                    productId: product.id,
                    productName: product.name,
                    productNameAr: product.nameAr,
                    productImage: product.image,
                    price: product.price,
                    material: product.material,
                    materialAr: product.materialAr,
                    quality: product.quality,
                    qualityScore: product.qualityScore,
                    priceScore: product.priceScore,
                    deliveryScore: product.deliveryScore,
                    minOrder: product.minOrder,
                    supplierId: product.supplier.id,
                    supplierName: product.supplier.name,
                    supplierNameAr: product.supplier.nameAr,
                    supplierRating: product.supplier.rating,
                    supplierDeliveryTime: product.supplier.deliveryTime,
                    targetGender: product.targetGender,
                  });
                  toast.success(language === 'ar' ? 'تمت الإضافة للمقارنة' : 'Added to comparison');
                }
              }}
            >
              <GitCompare className="h-4 w-4 me-1" />
              {isInComparison(product.id)
                ? (language === 'ar' ? 'عرض المقارنة' : 'View Comparison')
                : (language === 'ar' ? 'إضافة للمقارنة' : 'Compare')}
            </Button>
          </div>

          {addedToCart && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 border-gold text-gold hover:bg-gold hover:text-navy"
                onClick={() => navigate('cart')}
              >
                {t(language, 'details_go_to_cart')}
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => navigate('dashboard')}
              >
                {t(language, 'details_continue_shopping')}
              </Button>
            </div>
          )}

          <Separator />

          {/* Supplier Info */}
          <Card className="border border-border">
            <CardContent className="p-4">
              <h3 className="font-bold text-navy dark:text-white mb-3">{t(language, 'details_supplier')}</h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-white p-1">
                  <img src={product.supplier.logo} alt={language === 'ar' ? product.supplier.nameAr : product.supplier.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">{language === 'ar' ? product.supplier.nameAr : product.supplier.name}</h4>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-1">
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-gold fill-current" />
                      {product.supplier.rating}
                    </span>
                    <span className="flex items-center gap-1">
                      <Truck className="h-3 w-3" />
                      {product.supplier.deliveryTime} {language === 'ar' ? 'أيام' : 'days'}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {language === 'ar' ? product.supplier.locationAr : product.supplier.location}
                    </span>
                    {product.supplier.foundedYear && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {language === 'ar' ? 'تأسست' : 'Est.'} {product.supplier.foundedYear}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Cost Breakdown (Expert System) */}
      {cost && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card className="border-0 shadow-lg overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-navy to-navy-light text-white">
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gold" />
                {t(language, 'details_cost_breakdown')}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Cost breakdown bars */}
                <div className="space-y-4">
                  {[
                    { label: t(language, 'details_material_cost'), value: cost.materialCost, color: 'bg-blue-500', pct: (cost.materialCost / cost.finalPrice) * 100 },
                    { label: t(language, 'details_production_cost'), value: cost.productionCost, color: 'bg-emerald-500', pct: (cost.productionCost / cost.finalPrice) * 100 },
                    { label: t(language, 'details_transport_cost'), value: cost.transportCost, color: 'bg-amber-500', pct: (cost.transportCost / cost.finalPrice) * 100 },
                    { label: t(language, 'details_profit_margin'), value: (cost.materialCost + cost.productionCost + cost.transportCost) * cost.profitMargin, color: 'bg-gold', pct: cost.profitMargin * 100 },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-bold">{item.value.toFixed(2)} {t(language, 'egp')}</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.pct}%` }}
                          transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
                          className={`h-full ${item.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}

                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-navy dark:text-white">{t(language, 'details_final_price')}</span>
                    <span className="text-2xl font-bold text-gold">{cost.finalPrice.toFixed(2)} {t(language, 'egp')}</span>
                  </div>
                </div>

                {/* Formula */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-navy text-white">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="h-5 w-5 text-gold" />
                      <span className="font-bold">{t(language, 'expert_price_formula')}</span>
                    </div>
                    <p className="text-white/70 text-sm mb-2">{t(language, 'expert_formula_detail')}</p>
                    <div className="p-3 rounded-lg bg-white/5 font-mono text-sm text-gold-light">
                      {cost.materialCost.toFixed(2)} + {cost.productionCost.toFixed(2)} + {cost.transportCost.toFixed(2)} + ({(cost.materialCost + cost.productionCost + cost.transportCost).toFixed(2)} × {(cost.profitMargin * 100).toFixed(0)}%) = {cost.finalPrice.toFixed(2)} {t(language, 'egp')}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-gold/10 border border-gold/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Info className="h-4 w-4 text-gold" />
                      <span className="font-bold text-sm text-gold">
                        {language === 'ar' ? 'تحليل النظام الخبير' : 'Expert System Analysis'}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {language === 'ar'
                        ? `هامش الربح ${(cost.profitMargin * 100).toFixed(0)}% يعتبر ${cost.profitMargin <= 0.2 ? 'معقولًا' : cost.profitMargin <= 0.3 ? 'مرتفعًا' : 'مرتفعًا جدًا'} مقارنة بالسوق. تكلفة النقل تمثل ${((cost.transportCost / cost.finalPrice) * 100).toFixed(1)}% من السعر النهائي.`
                        : `Profit margin of ${(cost.profitMargin * 100).toFixed(0)}% is considered ${cost.profitMargin <= 0.2 ? 'reasonable' : cost.profitMargin <= 0.3 ? 'high' : 'very high'} compared to the market. Transport cost represents ${((cost.transportCost / cost.finalPrice) * 100).toFixed(1)}% of the final price.`}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
