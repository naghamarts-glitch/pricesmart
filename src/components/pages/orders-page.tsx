'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/app-store';
import { t, isRTL } from '@/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  ShoppingCart, Package, Truck, CheckCircle2, Clock, XCircle,
  ChevronDown, ChevronUp, CreditCard, Banknote, Smartphone,
  Building2, MapPin, FileText, AlertTriangle, Eye, User,
  Filter,
} from 'lucide-react';
import { toast } from 'sonner';

const colorMap: Record<string, string> = {
  'أبيض': '#FFFFFF', 'أسود': '#1a1a1a', 'رمادي': '#9CA3AF', 'كحلي': '#1E3A5F',
  'أزرق': '#3B82F6', 'سماوي': '#87CEEB', 'أحمر': '#EF4444', 'بيج': '#D4A574',
  'زيتي': '#556B2F', 'أخضر': '#22C55E', 'بنفسجي': '#8B5CF6', 'وردي': '#EC4899',
  'أصفر': '#EAB308', 'أزرق فاتح': '#93C5FD', 'عنابي': '#7F1D1D',
};

interface OrderItem {
  id: string; productId: string; quantity: number; unitPrice: number; totalPrice: number;
  selectedColor: string | null; selectedSize: string | null;
  product: { id: string; name: string; nameAr: string; image: string; material: string; materialAr: string; supplier: { id: string; name: string; nameAr: string } };
}

interface OrderUser {
  id: string; name: string; email: string; phone: string | null; company: string | null;
}

interface Order {
  id: string; totalPrice: number; status: string; notes: string | null;
  paymentMethod: string; paymentStatus: string; shippingAddress: string | null;
  createdAt: string;
  user?: OrderUser;
  items: OrderItem[];
}

const statusConfig: Record<string, { icon: React.ElementType; color: string; bgColor: string; progress: number; labelAr: string; labelEn: string }> = {
  pending: { icon: Clock, color: 'text-amber-500', bgColor: 'bg-amber-500/10', progress: 25, labelAr: 'قيد الانتظار', labelEn: 'Pending' },
  processing: { icon: Package, color: 'text-blue-500', bgColor: 'bg-blue-500/10', progress: 50, labelAr: 'قيد المعالجة', labelEn: 'Processing' },
  shipped: { icon: Truck, color: 'text-purple-500', bgColor: 'bg-purple-500/10', progress: 75, labelAr: 'تم الشحن', labelEn: 'Shipped' },
  completed: { icon: CheckCircle2, color: 'text-emerald-500', bgColor: 'bg-emerald-500/10', progress: 100, labelAr: 'مكتمل', labelEn: 'Completed' },
  cancelled: { icon: XCircle, color: 'text-red-500', bgColor: 'bg-red-500/10', progress: 0, labelAr: 'ملغي', labelEn: 'Cancelled' },
};

const paymentMethodConfig: Record<string, { icon: React.ElementType; labelAr: string; labelEn: string }> = {
  cash: { icon: Banknote, labelAr: 'كاش عند الاستلام', labelEn: 'Cash on Delivery' },
  visa: { icon: CreditCard, labelAr: 'فيزا / ماستركارد', labelEn: 'Visa / Mastercard' },
  vodafone_cash: { icon: Smartphone, labelAr: 'فودافون كاش', labelEn: 'Vodafone Cash' },
  fawry: { icon: Package, labelAr: 'فوري', labelEn: 'Fawry' },
  bank_transfer: { icon: Building2, labelAr: 'تحويل بنكي', labelEn: 'Bank Transfer' },
};

const paymentStatusConfig: Record<string, { color: string; labelAr: string; labelEn: string }> = {
  pending: { color: 'bg-amber-500 text-white', labelAr: 'في انتظار الدفع', labelEn: 'Payment Pending' },
  paid: { color: 'bg-emerald-500 text-white', labelAr: 'تم الدفع', labelEn: 'Payment Completed' },
  failed: { color: 'bg-red-500 text-white', labelAr: 'فشل الدفع', labelEn: 'Payment Failed' },
  refunded: { color: 'bg-blue-500 text-white', labelAr: 'مسترد', labelEn: 'Refunded' },
};

export function OrdersPage() {
  const { language, token, user, navigate, orderRefreshKey } = useAppStore();
  const rtl = isRTL(language);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const isAdmin = user?.role === 'admin';
  const isSupplier = user?.role === 'supplier';
  const isTrader = user?.role === 'trader';
  const canManageOrders = isAdmin || isSupplier;

  useEffect(() => {
    if (token) loadOrders();
  }, [token, orderRefreshKey]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    setActionLoading(orderId);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || (language === 'ar' ? 'حدث خطأ' : 'An error occurred'));
        return;
      }

      toast.success(language === 'ar' ? 'تم تحديث حالة الطلب' : 'Order status updated');
      loadOrders();
    } catch {
      toast.error(language === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setActionLoading(null);
    }
  };

  const updatePaymentStatus = async (orderId: string, paymentStatus: string) => {
    setActionLoading(orderId);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ paymentStatus }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || (language === 'ar' ? 'حدث خطأ' : 'An error occurred'));
        return;
      }

      toast.success(language === 'ar' ? 'تم تحديث حالة الدفع' : 'Payment status updated');
      loadOrders();
    } catch {
      toast.error(language === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setActionLoading(null);
    }
  };

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(o => o.status === statusFilter);

  const statusFilters = [
    { id: 'all', labelAr: 'الكل', labelEn: 'All' },
    { id: 'pending', labelAr: 'قيد الانتظار', labelEn: 'Pending' },
    { id: 'processing', labelAr: 'قيد المعالجة', labelEn: 'Processing' },
    { id: 'shipped', labelAr: 'تم الشحن', labelEn: 'Shipped' },
    { id: 'completed', labelAr: 'مكتمل', labelEn: 'Completed' },
    { id: 'cancelled', labelAr: 'ملغي', labelEn: 'Cancelled' },
  ];

  if (!token) {
    return (
      <div className="p-6 text-center py-20">
        <ShoppingCart className="h-16 w-16 text-muted-foreground/20 mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">{t(language, 'login')}</h2>
        <Button className="btn-gold text-navy" onClick={() => navigate('login')}>
          {t(language, 'login')}
        </Button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-6 space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-40 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-[1200px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
          <ShoppingCart className="h-6 w-6 text-gold" />
          {canManageOrders
            ? (language === 'ar' ? 'إدارة الطلبات' : 'Order Management')
            : t(language, 'orders_title')
          }
        </h1>
        <div className="flex items-center gap-2">
          {canManageOrders && (
            <Badge className="bg-blue-500/10 text-blue-500 border-0">
              {isAdmin
                ? (language === 'ar' ? 'مدير' : 'Admin')
                : (language === 'ar' ? 'مورد' : 'Supplier')
              }
            </Badge>
          )}
          <Badge className="bg-gold text-navy">{filteredOrders.length}</Badge>
        </div>
      </div>

      {/* Status Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <Filter className="h-4 w-4 text-muted-foreground mt-2 flex-shrink-0" />
        {statusFilters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setStatusFilter(filter.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              statusFilter === filter.id
                ? 'bg-gold text-navy shadow-md'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {language === 'ar' ? filter.labelAr : filter.labelEn}
            {filter.id !== 'all' && (
              <span className="ms-1 opacity-70">
                ({orders.filter(o => o.status === filter.id).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingCart className="h-16 w-16 text-muted-foreground/20 mx-auto mb-4" />
          <h3 className="text-lg font-bold mb-2">{t(language, 'orders_empty')}</h3>
          {!canManageOrders && (
            <Button className="btn-gold text-navy" onClick={() => navigate('dashboard')}>
              {language === 'ar' ? 'تصفح المنتجات' : 'Browse Products'}
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {filteredOrders.map((order, idx) => {
              const status = statusConfig[order.status] || statusConfig.pending;
              const StatusIcon = status.icon;
              const paymentMethod = paymentMethodConfig[order.paymentMethod] || paymentMethodConfig.cash;
              const PaymentIcon = paymentMethod.icon;
              const paymentStatus = paymentStatusConfig[order.paymentStatus] || paymentStatusConfig.pending;
              const isExpanded = expandedOrder === order.id;
              const isActionLoading = actionLoading === order.id;

              // Determine available actions
              const canCancel = (isTrader && order.status === 'pending') ||
                               (isAdmin && ['pending', 'processing'].includes(order.status));
              const canMarkProcessing = (isSupplier || isAdmin) && order.status === 'pending';
              const canMarkShipped = (isSupplier || isAdmin) && order.status === 'processing';
              const canMarkCompleted = isAdmin && order.status === 'shipped';
              const canMarkPaid = isAdmin && order.paymentStatus === 'pending';

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className={`border-0 shadow-md overflow-hidden ${
                    order.status === 'cancelled' ? 'opacity-60' : ''
                  }`}>
                    <CardContent className="p-0">
                      {/* Order Header */}
                      <div
                        className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                        onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg ${status.bgColor} flex items-center justify-center`}>
                              <StatusIcon className={`h-5 w-5 ${status.color}`} />
                            </div>
                            <div>
                              <h3 className="font-bold text-navy dark:text-white text-sm">
                                {language === 'ar' ? 'طلب' : 'Order'} #{order.id.slice(-6).toUpperCase()}
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                {new Date(order.createdAt).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}
                              </p>
                              {/* Show customer name for admin/supplier */}
                              {canManageOrders && order.user && (
                                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                  <User className="h-3 w-3" />
                                  {order.user.name}
                                  {order.user.company && ` - ${order.user.company}`}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="hidden sm:flex items-center gap-2">
                              <Badge className={`${paymentStatus.color} text-xs`}>
                                {language === 'ar' ? paymentStatus.labelAr : paymentStatus.labelEn}
                              </Badge>
                            </div>
                            <div className="text-end hidden sm:block">
                              <p className="text-lg font-bold text-gold">{order.totalPrice.toLocaleString()} {t(language, 'egp')}</p>
                              <p className="text-xs text-muted-foreground">
                                {order.items.length} {language === 'ar' ? 'عناصر' : 'items'}
                              </p>
                            </div>
                            <Badge className={`${status.bgColor} ${status.color} border-0`}>
                              {language === 'ar' ? status.labelAr : status.labelEn}
                            </Badge>
                            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                          </div>
                        </div>

                        {/* Progress Bar - only for non-cancelled orders */}
                        {order.status !== 'cancelled' && (
                          <div className="mt-3">
                            <Progress value={status.progress} className="h-1.5" />
                            <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                              <span>{language === 'ar' ? 'قيد الانتظار' : 'Pending'}</span>
                              <span>{language === 'ar' ? 'معالجة' : 'Processing'}</span>
                              <span>{language === 'ar' ? 'شحن' : 'Shipped'}</span>
                              <span>{language === 'ar' ? 'مكتمل' : 'Completed'}</span>
                            </div>
                          </div>
                        )}

                        {/* Mobile: payment status & total */}
                        <div className="flex sm:hidden items-center justify-between mt-2">
                          <Badge className={`${paymentStatus.color} text-xs`}>
                            {language === 'ar' ? paymentStatus.labelAr : paymentStatus.labelEn}
                          </Badge>
                          <span className="text-sm font-bold text-gold">{order.totalPrice.toLocaleString()} {t(language, 'egp')}</span>
                        </div>
                      </div>

                      {/* Expanded Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-border p-4 bg-muted/30 space-y-4">
                              {/* Customer Info for admin/supplier */}
                              {canManageOrders && order.user && (
                                <div className="grid sm:grid-cols-3 gap-3">
                                  <div className="flex items-center gap-2 p-3 rounded-lg bg-card">
                                    <User className="h-4 w-4 text-gold" />
                                    <div>
                                      <div className="text-xs text-muted-foreground">
                                        {language === 'ar' ? 'العميل' : 'Customer'}
                                      </div>
                                      <div className="text-sm font-medium">{order.user.name}</div>
                                    </div>
                                  </div>
                                  {order.user.phone && (
                                    <div className="flex items-center gap-2 p-3 rounded-lg bg-card">
                                      <Smartphone className="h-4 w-4 text-gold" />
                                      <div>
                                        <div className="text-xs text-muted-foreground">
                                          {language === 'ar' ? 'الهاتف' : 'Phone'}
                                        </div>
                                        <div className="text-sm font-medium">{order.user.phone}</div>
                                      </div>
                                    </div>
                                  )}
                                  {order.user.company && (
                                    <div className="flex items-center gap-2 p-3 rounded-lg bg-card">
                                      <Building2 className="h-4 w-4 text-gold" />
                                      <div>
                                        <div className="text-xs text-muted-foreground">
                                          {language === 'ar' ? 'الشركة' : 'Company'}
                                        </div>
                                        <div className="text-sm font-medium">{order.user.company}</div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Payment & Shipping Info */}
                              <div className="grid sm:grid-cols-2 gap-3">
                                <div className="flex items-center gap-2 p-3 rounded-lg bg-card">
                                  <PaymentIcon className="h-4 w-4 text-gold" />
                                  <div>
                                    <div className="text-xs text-muted-foreground">{t(language, 'order_payment_method')}</div>
                                    <div className="text-sm font-medium">{language === 'ar' ? paymentMethod.labelAr : paymentMethod.labelEn}</div>
                                  </div>
                                </div>
                                {order.shippingAddress && (
                                  <div className="flex items-center gap-2 p-3 rounded-lg bg-card">
                                    <MapPin className="h-4 w-4 text-gold" />
                                    <div>
                                      <div className="text-xs text-muted-foreground">{t(language, 'checkout_shipping_address')}</div>
                                      <div className="text-sm font-medium line-clamp-1">{order.shippingAddress}</div>
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Order Items */}
                              <div className="space-y-2">
                                <h4 className="text-sm font-bold text-navy dark:text-white flex items-center gap-1.5">
                                  <Package className="h-4 w-4 text-gold" />
                                  {language === 'ar' ? 'عناصر الطلب' : 'Order Items'}
                                </h4>
                                {order.items.map((item) => (
                                  <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-card">
                                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center flex-shrink-0 overflow-hidden">
                                      <img src={item.product.image} alt="" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <h4 className="font-medium text-sm text-navy dark:text-white">
                                        {language === 'ar' ? item.product.nameAr : item.product.name}
                                      </h4>
                                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                                        <span>{language === 'ar' ? item.product.supplier.nameAr : item.product.supplier.name}</span>
                                        {item.selectedColor && (
                                          <>
                                            <span>•</span>
                                            <div className="flex items-center gap-1">
                                              <div
                                                className="w-3 h-3 rounded-full border"
                                                style={{ backgroundColor: colorMap[item.selectedColor] || '#ccc', borderColor: item.selectedColor === 'أبيض' ? '#e5e7eb' : 'transparent' }}
                                              />
                                              <span>{item.selectedColor}</span>
                                            </div>
                                          </>
                                        )}
                                        {item.selectedSize && (
                                          <>
                                            <span>•</span>
                                            <span className="px-1 py-0.5 rounded border border-border text-xs">{item.selectedSize}</span>
                                          </>
                                        )}
                                      </div>
                                    </div>
                                    <div className="text-end">
                                      <p className="font-bold text-sm">{item.unitPrice} × {item.quantity}</p>
                                      <p className="text-gold font-bold">{item.totalPrice.toLocaleString()} {t(language, 'egp')}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {order.notes && (
                                <div className="flex items-start gap-2 p-3 rounded-lg bg-card">
                                  <FileText className="h-4 w-4 text-gold mt-0.5" />
                                  <div>
                                    <div className="text-xs text-muted-foreground">
                                      {language === 'ar' ? 'ملاحظات' : 'Notes'}
                                    </div>
                                    <div className="text-sm">{order.notes}</div>
                                  </div>
                                </div>
                              )}

                              <div className="mt-4 pt-3 border-t border-border flex justify-between items-center">
                                <span className="font-bold text-navy dark:text-white">{t(language, 'total')}</span>
                                <span className="text-xl font-bold text-gold">{order.totalPrice.toLocaleString()} {t(language, 'egp')}</span>
                              </div>

                              {/* Action Buttons */}
                              {(canCancel || canMarkProcessing || canMarkShipped || canMarkCompleted || canMarkPaid) && (
                                <div className="pt-3 border-t border-border">
                                  <h4 className="text-sm font-bold text-navy dark:text-white mb-3 flex items-center gap-1.5">
                                    <AlertTriangle className="h-4 w-4 text-gold" />
                                    {language === 'ar' ? 'إجراءات' : 'Actions'}
                                  </h4>
                                  <div className="flex flex-wrap gap-2">
                                    {/* Cancel Order */}
                                    {canCancel && (
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-red-500 border-red-200 hover:bg-red-50 dark:hover:bg-red-950/20"
                                        disabled={isActionLoading}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          updateOrderStatus(order.id, 'cancelled');
                                        }}
                                      >
                                        <XCircle className="h-4 w-4 me-1" />
                                        {language === 'ar' ? 'إلغاء الطلب' : 'Cancel Order'}
                                      </Button>
                                    )}

                                    {/* Mark as Processing */}
                                    {canMarkProcessing && (
                                      <Button
                                        size="sm"
                                        className="bg-blue-500 hover:bg-blue-600 text-white"
                                        disabled={isActionLoading}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          updateOrderStatus(order.id, 'processing');
                                        }}
                                      >
                                        <Package className="h-4 w-4 me-1" />
                                        {language === 'ar' ? 'بدء المعالجة' : 'Start Processing'}
                                      </Button>
                                    )}

                                    {/* Mark as Shipped */}
                                    {canMarkShipped && (
                                      <Button
                                        size="sm"
                                        className="bg-purple-500 hover:bg-purple-600 text-white"
                                        disabled={isActionLoading}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          updateOrderStatus(order.id, 'shipped');
                                        }}
                                      >
                                        <Truck className="h-4 w-4 me-1" />
                                        {language === 'ar' ? 'تم الشحن' : 'Mark Shipped'}
                                      </Button>
                                    )}

                                    {/* Mark as Completed */}
                                    {canMarkCompleted && (
                                      <Button
                                        size="sm"
                                        className="bg-emerald-500 hover:bg-emerald-600 text-white"
                                        disabled={isActionLoading}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          updateOrderStatus(order.id, 'completed');
                                        }}
                                      >
                                        <CheckCircle2 className="h-4 w-4 me-1" />
                                        {language === 'ar' ? 'تم التسليم' : 'Mark Completed'}
                                      </Button>
                                    )}

                                    {/* Mark as Paid (admin only) */}
                                    {canMarkPaid && (
                                      <Button
                                        size="sm"
                                        className="bg-emerald-500 hover:bg-emerald-600 text-white"
                                        disabled={isActionLoading}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          updatePaymentStatus(order.id, 'paid');
                                        }}
                                      >
                                        <CreditCard className="h-4 w-4 me-1" />
                                        {language === 'ar' ? 'تأكيد الدفع' : 'Confirm Payment'}
                                      </Button>
                                    )}
                                  </div>

                                  {isActionLoading && (
                                    <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                                      <div className="h-4 w-4 border-2 border-muted-foreground/30 border-t-muted-foreground rounded-full animate-spin" />
                                      {language === 'ar' ? 'جارٍ التحديث...' : 'Updating...'}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
