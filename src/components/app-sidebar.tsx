'use client';

import { useAppStore, Page } from '@/store/app-store';
import { t, isRTL } from '@/i18n';
import { cn } from '@/lib/utils';
import {
  Home, Package, ShoppingCart, User, BarChart3, ClipboardList, Truck, FileText, GitCompare
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AppSidebarProps {
  open: boolean;
  onClose: () => void;
}

interface MenuItem {
  icon: React.ElementType;
  page: Page;
  labelKey: string;
  roles?: string[]; // if undefined, available to all roles
}

const menuItems: MenuItem[] = [
  { icon: Home, page: 'dashboard', labelKey: 'nav_dashboard', roles: ['trader', 'admin'] },
  { icon: Package, page: 'dashboard', labelKey: 'nav_products', roles: ['trader', 'admin'] },
  { icon: ShoppingCart, page: 'cart', labelKey: 'nav_cart', roles: ['trader', 'admin'] },
  { icon: ClipboardList, page: 'orders', labelKey: 'nav_orders', roles: ['trader'] },
  { icon: ClipboardList, page: 'orders', labelKey: 'nav_manage_orders', roles: ['supplier', 'admin'] },
  { icon: Package, page: 'dashboard', labelKey: 'nav_my_products', roles: ['supplier'] },
  { icon: GitCompare, page: 'comparison', labelKey: 'nav_comparison', roles: ['trader', 'admin'] },
  { icon: FileText, page: 'company-study', labelKey: 'study_nav' },
  { icon: User, page: 'profile', labelKey: 'nav_profile' },
];

export function AppSidebar({ open, onClose }: AppSidebarProps) {
  const { language, currentPage, navigate, cartCount, user, setSelectedCompanySlug } = useAppStore();
  const rtl = isRTL(language);
  const itemCount = cartCount();

  const filteredMenuItems = menuItems.filter((item) => {
    if (!item.roles) return true;
    return user && item.roles.includes(user.role);
  });

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-[57px] bottom-0 z-40 w-64 bg-card border-e border-border transition-transform duration-300 overflow-y-auto',
          rtl ? 'right-0' : 'left-0',
          open ? 'translate-x-0' : (rtl ? 'translate-x-full' : '-translate-x-full'),
          'lg:translate-x-0 lg:static lg:top-0'
        )}
      >
        <div className="flex flex-col h-full pt-4 pb-6">
          {/* Expert System Card */}
          <div className="px-4 mb-6">
            <div className="rounded-xl bg-gradient-to-br from-navy to-navy-light p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-5 w-5 text-gold" />
                <span className="font-bold text-sm">{t(language, 'expert_title')}</span>
              </div>
              <p className="text-white/70 text-xs mb-3">
                {t(language, 'expert_formula_detail')}
              </p>
              <p className="text-white/50 text-xs italic">
                {t(language, 'expert_price_formula')}
              </p>
            </div>
          </div>

          {/* User Role Badge */}
          {user && (
            <div className="px-4 mb-3">
              <div className={cn(
                "px-3 py-2 rounded-lg text-xs font-bold text-center",
                user.role === 'supplier' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300' :
                user.role === 'admin' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' :
                'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
              )}>
                {user.role === 'supplier' && <Truck className="h-3 w-3 inline me-1" />}
                {user.role === 'admin' && <BarChart3 className="h-3 w-3 inline me-1" />}
                {user.role === 'trader' && <ShoppingCart className="h-3 w-3 inline me-1" />}
                {t(language, `role_${user.role}` as keyof typeof import('@/i18n/ar').ar)}
              </div>
            </div>
          )}

          {/* Navigation Menu */}
          <nav className="flex-1 px-3">
            <ul className="space-y-1">
              {filteredMenuItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = item.page === 'dashboard'
                  ? currentPage === 'dashboard'
                  : currentPage === item.page;

                return (
                  <li key={item.labelKey + index}>
                    <button
                      onClick={() => {
                        if (item.page === 'company-study' && !useAppStore.getState().selectedCompanySlug) {
                          setSelectedCompanySlug('ace-apparel');
                        }
                        navigate(item.page);
                        onClose();
                      }}
                      className={cn(
                        'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                        isActive
                          ? 'bg-navy text-white shadow-md'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      )}
                    >
                      <Icon className={cn(
                        'h-5 w-5',
                        isActive ? 'text-gold' : ''
                      )} />
                      <span>{t(language, item.labelKey as keyof typeof import('@/i18n/ar').ar)}</span>
                      {item.page === 'cart' && itemCount > 0 && (
                        <Badge className="ms-auto bg-gold text-navy text-xs h-5 min-w-5 flex items-center justify-center">
                          {itemCount}
                        </Badge>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom section */}
          <div className="px-4 mt-auto pt-4 border-t border-border">
            <div className="text-xs text-muted-foreground text-center">
              {language === 'ar' ? 'نظم معلومات الخبيرة في التسعير v3.0' : 'Expert Pricing Systems v3.0'}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
