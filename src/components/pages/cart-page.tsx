'use client';

import { useState } from 'react';
import { useAppStore, CartItem } from '@/store/app-store';
import { t, isRTL } from '@/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  ShoppingCart, Trash2, Plus, Minus, CreditCard, Banknote, Smartphone,
  Building2, Truck, Package, CheckCircle2, ArrowRight, ArrowLeft,
  MapPin, FileText, ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';

const colorMap: Record<string, string> = {
  'أبيض': '#FFFFFF', 'أسود': '#1a1a1a', 'رمادي': '#9CA3AF', 'كحلي': '#1E3A5F',
  'أزرق': '#3B82F6', 'سماوي': '#87CEEB', 'أحمر': '#EF4444', 'بيج': '#D4A574',
  'زيتي': '#556B2F', 'أخضر': '#22C55E', 'بنفسجي': '#8B5CF6', 'وردي': '#EC4899',
  'أصفر': '#EAB308', 'أزرق فاتح': '#93C5FD', 'عنابي': '#7F1D1D',
};

const paymentMethods = [
  { id: 'cash', icon: Banknote, labelAr: 'كاش عند الاستلام', labelEn: 'Cash on Delivery', color: 'from-emerald-500 to-emerald-600', descAr: 'ادفع عند استلام الطلب', descEn: 'Pay when you receive' },
  { id: 'visa', icon: CreditCard, labelAr: 'فيزا / ماستركارد', labelEn: 'Visa / Mastercard', color: 'from-blue-500 to-blue-600', descAr: 'بطاقة ائتمان أو خصم', descEn: 'Credit or debit card' },
  { id: 'vodafone_cash', icon: Smartphone, labelAr: 'فودافون كاش', labelEn: 'Vodafone Cash', color: 'from-red-500 to-red-600', descAr: 'محفظة فودافون كاش', descEn: 'Vodafone Cash wallet' },
  { id: 'fawry', icon: Package, labelAr: 'فوري', labelEn: 'Fawry', color: 'from-orange-500 to-orange-600', descAr: 'دفع عبر فوري', descEn: 'Pay via Fawry' },
  { id: 'bank_transfer', icon: Building2, labelAr: 'تحويل بنكي', labelEn: 'Bank Transfer', color: 'from-purple-500 to-purple-600', descAr: 'تحويل مباشر للحساب البنكي', descEn: 'Direct bank transfer' },
];

export function CartPage() {
  const { language, navigate, cart, removeFromCart, updateCartQuantity, clearCart, cartTotal, token, orderRefreshKey, refreshOrders } = useAppStore();
  const rtl = isRTL(language);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [shippingAddress, setShippingAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const total = cartTotal();
  const shipping = 0; // Free shipping
  const grandTotal = total + shipping;

  const handlePlaceOrder = async () => {
    if (!token) {
      navigate('login');
      return;
    }

    if (cart.length === 0) {
      toast.error(language === 'ar' ? 'السلة فارغة' : 'Cart is empty');
      return;
    }

    if (!shippingAddress.trim()) {
      toast.error(language === 'ar' ? 'أدخل عنوان الشحن' : 'Enter shipping address');
      return;
    }

    setIsProcessing(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            selectedColor: item.selectedColor,
            selectedSize: item.selectedSize,
          })),
          paymentMethod,
          shippingAddress,
          notes,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || t(language, 'error'));
        return;
      }

      setOrderId(data.id);
      setOrderSuccess(true);
      clearCart();
      refreshOrders();
      toast.success(t(language, 'checkout_success'));

      // Simulate payment for non-cash methods
      if (paymentMethod !== 'cash') {
        setTimeout(async () => {
          try {
            await fetch(`/api/orders/${data.id}`, {
              method: 'PATCH',
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ paymentStatus: 'paid' }),
            });
          } catch {}
        }, 2000);
      }
    } catch {
      toast.error(t(language, 'error'));
    } finally {
      setIsProcessing(false);
    }
  };

  // Order Success Screen
  if (orderSuccess) {
    return (
      <div className="p-4 sm:p-6 max-w-lg mx-auto text-center py-20">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-emerald-500" />
          </div>
        </motion.div>
        <h2 className="text-2xl font-bold text-navy dark:text-white mb-2">
          {t(language, 'checkout_order_placed')}
        </h2>
        <p className="text-muted-foreground mb-2">
          {language === 'ar' ? 'رقم الطلب' : 'Order ID'}: #{orderId.slice(-6).toUpperCase()}
        </p>
        <p className="text-muted-foreground mb-6">
          {language === 'ar'
            ? 'سيتم التواصل معك لتأكيد الطلب وتحديد موعد التسليم'
            : 'We will contact you to confirm the order and delivery schedule'}
        </p>

        <div className="p-4 rounded-xl bg-gold/10 border border-gold/20 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="h-5 w-5 text-gold" />
            <span className="font-bold text-gold">
              {t(language, 'checkout_payment_pending')}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {paymentMethod === 'cash'
              ? (language === 'ar' ? 'الدفع عند الاستلام' : 'Cash on Delivery')
              : (language === 'ar' ? 'سيتم تأكيد الدفع خلال دقائق' : 'Payment will be confirmed within minutes')}
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            className="btn-gold flex-1 text-navy font-bold"
            onClick={() => navigate('orders')}
          >
            {t(language, 'nav_orders')}
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => navigate('dashboard')}
          >
            {t(language, 'details_continue_shopping')}
          </Button>
        </div>
      </div>
    );
  }

  // Empty cart
  if (cart.length === 0) {
    return (
      <div className="p-4 sm:p-6 text-center py-20">
        <ShoppingCart className="h-20 w-20 text-muted-foreground/20 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-navy dark:text-white mb-2">
          {t(language, 'cart_empty')}
        </h2>
        <p className="text-muted-foreground mb-6">
          {language === 'ar' ? 'تصفح المنتجات وأضف ما يناسبك للسلة' : 'Browse products and add what you need to the cart'}
        </p>
        <Button className="btn-gold text-navy font-bold" onClick={() => navigate('dashboard')}>
          {t(language, 'cart_continue_shopping')}
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-[1200px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
          <ShoppingCart className="h-6 w-6 text-gold" />
          {t(language, 'cart_title')}
        </h1>
        <Badge className="bg-gold text-navy text-sm">{cart.length} {language === 'ar' ? 'منتج' : 'items'}</Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {cart.map((item, idx) => (
              <motion.div
                key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`}
                initial={{ opacity: 0, x: rtl ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: rtl ? -20 : 20 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="border-0 shadow-md overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {/* Image */}
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-gradient-to-br from-muted to-muted/50 overflow-hidden flex-shrink-0">
                        <img
                          src={item.productImage}
                          alt={language === 'ar' ? item.productNameAr : item.productName}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-navy dark:text-white text-sm line-clamp-1">
                              {language === 'ar' ? item.productNameAr : item.productName}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {language === 'ar' ? item.supplierNameAr : item.supplierName}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:bg-destructive/10 flex-shrink-0"
                            onClick={() => removeFromCart(item.productId, item.selectedColor, item.selectedSize)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Color & Size */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center gap-1.5">
                            <div
                              className="w-4 h-4 rounded-full border"
                              style={{ backgroundColor: colorMap[item.selectedColor] || '#ccc', borderColor: item.selectedColor === 'أبيض' ? '#e5e7eb' : 'transparent' }}
                            />
                            <span className="text-xs">{item.selectedColor}</span>
                          </div>
                          <span className="text-xs px-2 py-0.5 rounded border border-border bg-muted/50 font-medium">
                            {item.selectedSize}
                          </span>
                        </div>

                        {/* Price & Quantity */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border rounded-lg overflow-hidden">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 rounded-none"
                              onClick={() => updateCartQuantity(item.productId, item.selectedColor, item.selectedSize, Math.max(item.minOrder, item.quantity - 10))}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="px-3 font-bold text-sm min-w-[40px] text-center">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 rounded-none"
                              onClick={() => updateCartQuantity(item.productId, item.selectedColor, item.selectedSize, item.quantity + 10)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <div className="text-end">
                            <div className="text-sm text-muted-foreground">
                              {item.price} × {item.quantity}
                            </div>
                            <div className="text-gold font-bold">
                              {(item.price * item.quantity).toLocaleString()} {t(language, 'egp')}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          <Button
            variant="ghost"
            className="text-muted-foreground"
            onClick={() => navigate('dashboard')}
          >
            <ArrowRight className={`h-4 w-4 ${rtl ? 'ms-2 rotate-180' : 'me-2'}`} />
            {t(language, 'cart_continue_shopping')}
          </Button>
        </div>

        {/* Order Summary & Payment */}
        <div className="space-y-4">
          {/* Order Summary */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-navy dark:text-white text-lg">
                {t(language, 'checkout_order_summary')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t(language, 'cart_subtotal')}</span>
                <span className="font-medium">{total.toLocaleString()} {t(language, 'egp')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t(language, 'cart_shipping')}</span>
                <span className="font-medium text-emerald-500">{t(language, 'cart_free_shipping')}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-bold text-navy dark:text-white">{t(language, 'cart_total')}</span>
                <span className="text-xl font-bold text-gold">{grandTotal.toLocaleString()} {t(language, 'egp')}</span>
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-navy dark:text-white text-lg flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-gold" />
                {t(language, 'checkout_payment_method')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-start ${
                      isSelected
                        ? 'border-gold bg-gold/5 shadow-md'
                        : 'border-border hover:border-gold/30'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${method.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm text-navy dark:text-white">
                        {language === 'ar' ? method.labelAr : method.labelEn}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {language === 'ar' ? method.descAr : method.descEn}
                      </div>
                    </div>
                    {isSelected && <CheckCircle2 className="h-5 w-5 text-gold flex-shrink-0" />}
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-navy dark:text-white text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5 text-gold" />
                {t(language, 'checkout_shipping_address')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Input
                placeholder={language === 'ar' ? 'أدخل عنوان الشحن بالتفصيل...' : 'Enter shipping address in detail...'}
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="mb-3"
              />
              <Input
                placeholder={language === 'ar' ? 'ملاحظات إضافية (اختياري)' : 'Additional notes (optional)'}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </CardContent>
          </Card>

          {/* Place Order Button */}
          <Button
            className="w-full btn-gold text-navy font-bold text-lg py-6"
            onClick={handlePlaceOrder}
            disabled={isProcessing || cart.length === 0 || !shippingAddress.trim()}
          >
            {isProcessing ? (
              <>
                <div className="h-5 w-5 border-2 border-navy/30 border-t-navy rounded-full animate-spin me-2" />
                {t(language, 'checkout_processing')}
              </>
            ) : (
              <>
                <Truck className="h-5 w-5 me-2" />
                {t(language, 'checkout_place_order')} - {grandTotal.toLocaleString()} {t(language, 'egp')}
              </>
            )}
          </Button>

          {!token && (
            <p className="text-center text-sm text-muted-foreground">
              {language === 'ar' ? 'يجب تسجيل الدخول أولاً' : 'Please login first'}
              <Button variant="link" className="text-gold p-0 ms-1" onClick={() => navigate('login')}>
                {t(language, 'login')}
              </Button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
