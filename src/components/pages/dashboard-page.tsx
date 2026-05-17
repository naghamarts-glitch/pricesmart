'use client';

import { useEffect, useState } from 'react';
import { useAppStore, CompareItem } from '@/store/app-store';
import { t, isRTL, TranslationKey } from '@/i18n';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import {
  Search, SlidersHorizontal, Star, MapPin, Truck, Package,
  ChevronLeft, ChevronRight, Eye, ArrowUp, ArrowDown,
  ShoppingCart, Ruler, Calendar, Award, GitCompare, Plus, X,
  Phone, Clock, Mail, Building2, ChevronDown, Navigation,
} from 'lucide-react';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

// Material-specific fallback images
const materialFallbacks: Record<string, string[]> = {
  cotton: ['/images/products/cotton-1.png', '/images/products/cotton-2.png', '/images/products/cotton-3.png', '/images/products/cotton-4.png', '/images/products/cotton-5.png'],
  silk: ['/images/products/silk-1.png', '/images/products/silk-2.png', '/images/products/silk-3.png', '/images/products/silk-4.png', '/images/products/silk-5.png'],
  polyester: ['/images/products/polyester-1.png', '/images/products/polyester-2.png', '/images/products/polyester-3.png', '/images/products/polyester-4.png', '/images/products/polyester-5.png'],
  wool: ['/images/products/wool-1.png', '/images/products/wool-2.png', '/images/products/wool-3.png', '/images/products/wool-4.png', '/images/products/wool-5.png'],
  linen: ['/images/products/linen-1.png', '/images/products/linen-2.png', '/images/products/linen-3.png', '/images/products/cotton-1.png', '/images/products/cotton-2.png'],
};

function getMaterialFallback(material: string, productId: string): string {
  const fallbacks = materialFallbacks[material] || materialFallbacks.cotton;
  // Use product ID hash to pick a consistent fallback for this product
  let hash = 0;
  for (let i = 0; i < productId.length; i++) {
    hash = ((hash << 5) - hash) + productId.charCodeAt(i);
    hash |= 0;
  }
  return fallbacks[Math.abs(hash) % fallbacks.length];
}

// Color mapping for Arabic names to hex
const colorMap: Record<string, string> = {
  'أبيض': '#FFFFFF', 'أسود': '#1a1a1a', 'رمادي': '#9CA3AF', 'كحلي': '#1E3A5F',
  'أزرق': '#3B82F6', 'سماوي': '#87CEEB', 'أحمر': '#EF4444', 'بيج': '#D4A574',
  'زيتي': '#556B2F', 'أخضر': '#22C55E', 'بنفسجي': '#8B5CF6', 'وردي': '#EC4899',
  'أصفر': '#EAB308', 'أزرق فاتح': '#93C5FD', 'عنابي': '#7F1D1D',
};

interface Product {
  id: string; name: string; nameAr: string; description: string; descriptionAr: string;
  material: string; materialAr: string; price: number; minOrder: number;
  image: string; category: string; categoryAr: string; weight: string;
  width: string; color: string; colors: string; sizes: string;
  targetGender: string; quality: string; qualityScore: number; priceScore: number; deliveryScore: number;
  inStock: boolean; currency: string;
  supplier: { id: string; name: string; nameAr: string; logo: string; rating: number; deliveryTime: string; location: string; locationAr: string; foundedYear: number | null; field: string | null; fieldAr: string | null; targetAudience: string | null; targetAudienceAr: string | null; phone: string | null; email: string | null; workingHours: string | null; workingHoursAr: string | null };
  costs: { materialCost: number; productionCost: number; transportCost: number; profitMargin: number; finalPrice: number }[];
}

interface Supplier {
  id: string; name: string; nameAr: string; logo: string; description: string; descriptionAr: string;
  rating: number; deliveryTime: string; location: string; locationAr: string;
  foundedYear: number | null; field: string | null; fieldAr: string | null; targetAudience: string | null; targetAudienceAr: string | null;
  phone: string | null; email: string | null; workingHours: string | null; workingHoursAr: string | null;
  products: Product[];
}

export function DashboardPage() {
  const { language, navigate, setSelectedProductId, addToCart, cart, addToComparison, isInComparison, comparisonItems } = useAppStore();
  const rtl = isRTL(language);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [materialFilter, setMaterialFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');
  const [priceSort, setPriceSort] = useState<'none' | 'asc' | 'desc'>('none');
  const [viewMode, setViewMode] = useState<'suppliers' | 'grid'>('suppliers');

  // Helper: find the nearest scrollable parent of an element
  const getScrollParent = (el: HTMLElement): HTMLElement | Window => {
    let parent = el.parentElement;
    while (parent) {
      const { overflowY } = getComputedStyle(parent);
      const isScrollable = (overflowY === 'auto' || overflowY === 'scroll') &&
        parent.scrollHeight > parent.clientHeight;
      if (isScrollable) return parent;
      parent = parent.parentElement;
    }
    return window;
  };

  const scrollToSupplier = (supplierId: string) => {
    // Use longer delay to ensure dropdown animation completes and DOM stabilizes
    setTimeout(() => {
      const element = document.getElementById(`supplier-section-${supplierId}`);
      if (!element) return;

      const scrollContainer = getScrollParent(element);

      if (scrollContainer instanceof HTMLElement) {
        // Scrollable parent element
        const containerRect = scrollContainer.getBoundingClientRect();
        const elementRect = element.getBoundingClientRect();
        const currentScroll = scrollContainer.scrollTop;
        const offset = elementRect.top - containerRect.top + currentScroll - 20;
        scrollContainer.scrollTo({ top: offset, behavior: 'smooth' });
      } else {
        // Window is the scroll container
        const elementRect = element.getBoundingClientRect();
        const offset = elementRect.top + window.scrollY - 80;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    }, 300);
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [suppliersRes, productsRes] = await Promise.all([
        fetch('/api/suppliers'),
        fetch('/api/products'),
      ]);
      const suppliersData = await suppliersRes.json();
      const productsData = await productsRes.json();
      // Products from /api/suppliers don't include the supplier field,
      // so we need to add it manually for each product in each supplier
      const enrichedSuppliers = suppliersData.map((supplier: Supplier) => ({
        ...supplier,
        products: supplier.products.map((product: Product) => ({
          ...product,
          supplier: {
            id: supplier.id,
            name: supplier.name,
            nameAr: supplier.nameAr,
            logo: supplier.logo,
            rating: supplier.rating,
            deliveryTime: supplier.deliveryTime,
            location: supplier.location,
            locationAr: supplier.locationAr,
            foundedYear: supplier.foundedYear,
            field: supplier.field,
            fieldAr: supplier.fieldAr,
            targetAudience: supplier.targetAudience,
            targetAudienceAr: supplier.targetAudienceAr,
            phone: supplier.phone,
            email: supplier.email,
            workingHours: supplier.workingHours,
            workingHoursAr: supplier.workingHoursAr,
          },
        })),
      }));
      setSuppliers(enrichedSuppliers);
      setAllProducts(productsData);
    } catch (err) {
      console.error('Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  };

  const materialOptions = [
    { value: 'all', labelKey: 'material_all' as TranslationKey },
    { value: 'cotton', labelKey: 'material_cotton' as TranslationKey },
    { value: 'linen', labelKey: 'material_linen' as TranslationKey },
    { value: 'silk', labelKey: 'material_silk' as TranslationKey },
    { value: 'polyester', labelKey: 'material_polyester' as TranslationKey },
    { value: 'wool', labelKey: 'material_wool' as TranslationKey },
  ];

  const genderOptions = [
    { value: 'all', labelKey: 'products_all_gender' as TranslationKey },
    { value: 'men', labelKey: 'products_men' as TranslationKey },
    { value: 'women', labelKey: 'products_women' as TranslationKey },
  ];

  const filterProducts = (products: Product[]) => {
    let filtered = [...products];

    if (search) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.nameAr.includes(search) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.descriptionAr.includes(search)
      );
    }

    if (materialFilter !== 'all') {
      filtered = filtered.filter((p) => p.material === materialFilter);
    }

    if (genderFilter !== 'all') {
      filtered = filtered.filter((p) => p.targetGender === genderFilter);
    }

    if (priceSort === 'asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  };

  const getQualityBadge = (quality: string) => {
    switch (quality) {
      case 'premium': return { text: language === 'ar' ? 'فاخرة جدًا' : 'Premium', class: 'bg-amber-500 text-white' };
      case 'high': return { text: language === 'ar' ? 'عالية' : 'High', class: 'bg-emerald-500 text-white' };
      case 'medium': return { text: language === 'ar' ? 'متوسطة' : 'Medium', class: 'bg-blue-500 text-white' };
      default: return { text: quality, class: 'bg-gray-500 text-white' };
    }
  };

  const ProductCard = ({ product }: { product: Product }) => {
    const qualityBadge = getQualityBadge(product.quality);
    const colorList = product.colors ? product.colors.split(',') : [];
    const sizeList = product.sizes ? product.sizes.split(',') : [];
    const isMen = product.targetGender === 'men';

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="card-hover h-full border-0 shadow-md overflow-hidden group">
          <div className="relative h-52 bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
            <img
              src={product.image}
              alt={language === 'ar' ? product.nameAr : product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                const fallback = getMaterialFallback(product.material, product.id);
                if (!target.src.includes(fallback.split('/').pop() || '___')) {
                  target.src = fallback;
                }
              }}
            />
            <div className="absolute top-3 start-3 flex flex-col gap-1.5">
              <Badge className={`${isMen ? 'bg-blue-600' : 'bg-pink-500'} text-white text-xs`}>
                {isMen ? (language === 'ar' ? 'رجالي' : 'Men') : (language === 'ar' ? 'نسائي' : 'Women')}
              </Badge>
              <Badge className={`${qualityBadge.class} text-xs`}>
                {qualityBadge.text}
              </Badge>
            </div>
            {product.inStock && (
              <div className="absolute top-3 end-3">
                <Badge className="bg-emerald-500 text-white text-xs">
                  {t(language, 'products_in_stock')}
                </Badge>
              </div>
            )}
            {/* Comparison button - always visible */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (isInComparison(product.id)) {
                  useAppStore.getState().removeFromComparison(product.id);
                  toast.info(language === 'ar' ? 'تمت إزالة المنتج من المقارنة' : 'Removed from comparison');
                } else if (comparisonItems.length >= 4) {
                  toast.error(language === 'ar' ? 'الحد الأقصى 4 منتجات للمقارنة' : 'Maximum 4 products for comparison');
                } else {
                  useAppStore.getState().addToComparison({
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
                  toast.success(language === 'ar' ? '✅ تمت الإضافة للمقارنة' : '✅ Added to comparison');
                }
              }}
              className={`absolute bottom-3 end-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                isInComparison(product.id)
                  ? 'bg-gold text-navy shadow-lg scale-110'
                  : 'bg-black/50 text-white hover:bg-gold hover:text-navy'
              }`}
              title={isInComparison(product.id)
                ? (language === 'ar' ? 'إزالة من المقارنة' : 'Remove from Comparison')
                : (language === 'ar' ? 'إضافة للمقارنة' : 'Add to Comparison')}
            >
              {isInComparison(product.id) ? <GitCompare className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </button>
            {/* Quick view overlay - pointer-events-none to avoid blocking compare button clicks */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
              <Button
                size="sm"
                className="btn-gold text-navy text-xs pointer-events-auto"
                onClick={() => {
                  setSelectedProductId(product.id);
                  navigate('product-details');
                }}
              >
                <Eye className="h-3 w-3 me-1" />
                {t(language, 'view_details')}
              </Button>
            </div>
          </div>
          <CardContent className="p-4">
            <h3 className="font-bold text-navy dark:text-white text-sm mb-1 line-clamp-1">
              {language === 'ar' ? product.nameAr : product.name}
            </h3>
            <p className="text-muted-foreground text-xs mb-3 line-clamp-2">
              {language === 'ar' ? product.descriptionAr : product.description}
            </p>

            {/* Price */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-gold font-bold text-xl">{product.price} {t(language, 'egp')}</span>
              <span className="text-xs text-muted-foreground">
                {t(language, 'products_min_order')}: {product.minOrder}
              </span>
            </div>

            {/* Colors */}
            {colorList.length > 0 && (
              <div className="flex items-center gap-1.5 mb-2">
                {colorList.slice(0, 6).map((c, i) => (
                  <div
                    key={i}
                    className="w-5 h-5 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: colorMap[c.trim()] || '#ccc' }}
                    title={c.trim()}
                  />
                ))}
                {colorList.length > 6 && (
                  <span className="text-xs text-muted-foreground">+{colorList.length - 6}</span>
                )}
              </div>
            )}

            {/* Sizes */}
            {sizeList.length > 0 && (
              <div className="flex items-center gap-1 mb-3">
                {sizeList.map((s, i) => (
                  <span key={i} className="text-xs px-1.5 py-0.5 rounded border border-border bg-muted/50 font-medium">
                    {s.trim()}
                  </span>
                ))}
              </div>
            )}

            {/* Scores */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
              <span className="flex items-center gap-0.5">
                <Award className="h-3 w-3 text-gold" />
                {product.qualityScore}/10
              </span>
              <span>•</span>
              <span>{product.priceScore}/10 {language === 'ar' ? 'سعر' : 'price'}</span>
              <span>•</span>
              <span>{product.deliveryScore}/10 {language === 'ar' ? 'تسليم' : 'del.'}</span>
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                className="btn-gold flex-[3] text-navy text-xs"
                onClick={() => {
                  setSelectedProductId(product.id);
                  navigate('product-details');
                }}
              >
                <Eye className="h-3 w-3 me-1" />
                {t(language, 'view_details')}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className={`flex-[2] text-xs transition-all duration-200 ${
                  isInComparison(product.id)
                    ? 'bg-gold/15 text-gold border-gold shadow-sm'
                    : 'border-gold/30 text-gold hover:bg-gold hover:text-navy'
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (isInComparison(product.id)) {
                    useAppStore.getState().removeFromComparison(product.id);
                    toast.info(language === 'ar' ? 'تمت إزالة المنتج من المقارنة' : 'Removed from comparison');
                  } else if (comparisonItems.length >= 4) {
                    toast.error(language === 'ar' ? 'الحد الأقصى 4 منتجات للمقارنة' : 'Maximum 4 products for comparison');
                  } else {
                    useAppStore.getState().addToComparison({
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
                    toast.success(language === 'ar' ? '✅ تمت الإضافة للمقارنة' : '✅ Added to comparison');
                  }
                }}
              >
                {isInComparison(product.id)
                  ? (<><X className="h-3 w-3 me-1" />{language === 'ar' ? 'إزالة' : 'Remove'}</>)
                  : (<><GitCompare className="h-3 w-3 me-1" />{language === 'ar' ? 'إضافة للمقارنة' : '+ Compare'}</>)}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="p-6 space-y-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="h-8 w-48" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((j) => (
                <Skeleton key={j} className="h-80 rounded-xl" />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-[1920px] mx-auto">
      {/* Header & Filters */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy dark:text-white mb-4">
          {t(language, 'products_title')}
        </h1>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Company Quick Navigation */}
          {viewMode === 'suppliers' && suppliers.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold gap-2 shrink-0"
                >
                  <Navigation className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {language === 'ar' ? 'التنقل بين الشركات' : 'Quick Navigate'}
                  </span>
                  <span className="sm:hidden">
                    {language === 'ar' ? 'الشركات' : 'Companies'}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align={rtl ? 'end' : 'start'}
                className="w-72 p-2 bg-card border-border/50 shadow-xl"
              >
                <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 pb-2">
                  {language === 'ar' ? 'التنقل السريع للشركات' : 'Quick Company Navigation'}
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                {suppliers.map((supplier) => {
                  const productCount = filterProducts(supplier.products).length;
                  return (
                    <DropdownMenuItem
                      key={supplier.id}
                      onSelect={() => scrollToSupplier(supplier.id)}
                      className="flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded-lg my-0.5 focus:bg-gold/10 focus:text-gold transition-colors duration-200"
                    >
                      <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0 bg-white/90 p-1 border border-border/30 shadow-sm">
                        <img
                          src={supplier.logo}
                          alt={language === 'ar' ? supplier.nameAr : supplier.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {language === 'ar' ? supplier.nameAr : supplier.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {productCount} {language === 'ar' ? 'منتج' : 'products'}
                        </p>
                      </div>
                      <Building2 className="h-4 w-4 text-muted-foreground/50 shrink-0" />
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <div className="relative flex-1">
            <Search className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={language === 'ar' ? 'ابحث عن منتج...' : 'Search products...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ps-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Select value={genderFilter} onValueChange={setGenderFilter}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {genderOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {t(language, opt.labelKey)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={materialFilter} onValueChange={setMaterialFilter}>
              <SelectTrigger className="w-36">
                <SlidersHorizontal className="h-4 w-4 me-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {materialOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {t(language, opt.labelKey)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                if (priceSort === 'none') setPriceSort('asc');
                else if (priceSort === 'asc') setPriceSort('desc');
                else setPriceSort('none');
              }}
              className={priceSort !== 'none' ? 'border-gold text-gold' : ''}
            >
              {priceSort === 'desc' ? <ArrowDown className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
            </Button>

            <div className="flex rounded-lg border overflow-hidden">
              <Button
                size="sm"
                variant={viewMode === 'suppliers' ? 'default' : 'ghost'}
                className={viewMode === 'suppliers' ? 'bg-navy text-white' : ''}
                onClick={() => setViewMode('suppliers')}
              >
                {language === 'ar' ? 'الشركات' : 'Companies'}
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                className={viewMode === 'grid' ? 'bg-navy text-white' : ''}
                onClick={() => setViewMode('grid')}
              >
                {language === 'ar' ? 'شبكة' : 'Grid'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Supplier View */}
      {viewMode === 'suppliers' ? (
        <div className="space-y-10">
          {suppliers.map((supplier, idx) => {
            const filteredProducts = filterProducts(supplier.products);
            if (filteredProducts.length === 0) return null;

            return (
              <motion.div
                key={supplier.id}
                id={`supplier-section-${supplier.id}`}
                className="scroll-mt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                {/* Supplier Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4 p-4 rounded-xl bg-card border border-border shadow-sm">
                  <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-white p-1">
                    <img src={supplier.logo} alt={language === 'ar' ? supplier.nameAr : supplier.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-bold text-navy dark:text-white text-lg">
                      {language === 'ar' ? supplier.nameAr : supplier.name}
                    </h2>
                    <p className="text-muted-foreground text-sm line-clamp-1">
                      {language === 'ar' ? supplier.descriptionAr : supplier.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-sm mt-2">
                      <div className="flex items-center gap-1 text-gold">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="font-bold">{supplier.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Truck className="h-4 w-4" />
                        <span>{supplier.deliveryTime} {language === 'ar' ? 'أيام' : 'days'}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{language === 'ar' ? supplier.locationAr : supplier.location}</span>
                      </div>
                      {supplier.foundedYear && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{language === 'ar' ? 'تأسست' : 'Est.'} {supplier.foundedYear}</span>
                        </div>
                      )}
                      {supplier.fieldAr && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Award className="h-4 w-4" />
                          <span>{language === 'ar' ? supplier.fieldAr : supplier.field}</span>
                        </div>
                      )}
                      {supplier.phone && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <span>{supplier.phone}</span>
                        </div>
                      )}
                      {supplier.email && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          <span>{supplier.email}</span>
                        </div>
                      )}
                      {supplier.workingHours && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{language === 'ar' ? (supplier.workingHoursAr || supplier.workingHours) : supplier.workingHours}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <Badge className="bg-gold text-navy text-sm">
                    {filteredProducts.length} {language === 'ar' ? 'منتج' : 'products'}
                  </Badge>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filterProducts(allProducts).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && filterProducts(allProducts).length === 0 && (
        <div className="text-center py-20">
          <Package className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-foreground mb-2">{t(language, 'no_data')}</h3>
          <p className="text-muted-foreground text-sm">
            {language === 'ar' ? 'جرب تغيير معايير البحث أو الفلترة' : 'Try changing your search or filter criteria'}
          </p>
        </div>
      )}
    </div>
  );
}
