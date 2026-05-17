'use client';

import { useEffect, useState } from 'react';
import { useAppStore, Page } from '@/store/app-store';
import { Language } from '@/i18n';
import { t, isRTL } from '@/i18n';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';

// Pages
import { LandingPage } from '@/components/pages/landing-page';
import { LoginPage } from '@/components/pages/login-page';
import { DashboardPage } from '@/components/pages/dashboard-page';
import { ProductDetailsPage } from '@/components/pages/product-details-page';
import { OrdersPage } from '@/components/pages/orders-page';
import { ProfilePage } from '@/components/pages/profile-page';
import { CartPage } from '@/components/pages/cart-page';
import { CompanyStudyPage } from '@/components/pages/company-study-page';
import { ComparisonPage } from '@/components/pages/comparison-page';

// Shared Components
import { AppNavbar } from '@/components/app-navbar';
import { AppSidebar } from '@/components/app-sidebar';
import { ScrollToTop } from '@/components/scroll-to-top';

function AppContent() {
  const { currentPage, language, user } = useAppStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const rtl = isRTL(language);

  useEffect(() => {
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, rtl]);

  const showSidebar = user && !['landing', 'login', 'register', 'company-study', 'comparison'].includes(currentPage);

  const renderPage = () => {
    switch (currentPage) {
      case 'landing': return <LandingPage />;
      case 'login': return <LoginPage />;
      case 'register': return <LoginPage isRegister />;
      case 'dashboard': return <DashboardPage />;
      case 'product-details': return <ProductDetailsPage />;
      case 'orders': return <OrdersPage />;
      case 'profile': return <ProfilePage />;
      case 'cart': return <CartPage />;
      case 'checkout': return <CartPage />;
      case 'company-study': return <CompanyStudyPage />;
      case 'comparison': return <ComparisonPage />;
      default: return <LandingPage />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${rtl ? 'font-cairo' : 'font-inter'}`}>
      <AppNavbar
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />
      <div className="flex flex-1">
        {showSidebar && (
          <AppSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        )}
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
      <footer className="bg-navy text-white py-4 px-6 text-center text-sm mt-auto">
        <p>© {language === 'ar' ? 'مشروع تخرج بعنوان نظم معلومات الخبيرة في عملية التسعير - نظام خبير لتسعير المنتجات 2026' : 'Graduation Project: Expert Information Systems for Pricing - Expert Product Pricing System 2026'}</p>
      </footer>
      <ScrollToTop />
    </div>
  );
}

export default function HomePage() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AppContent />
      <Toaster richColors position="top-center" />
    </ThemeProvider>
  );
}
