'use client';

import { useAppStore } from '@/store/app-store';
import { t, isRTL, Language } from '@/i18n';
import { useTheme } from 'next-themes';
import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import {
  Sun, Moon, Globe, Menu, LogOut, ShoppingCart, User,
  BarChart3, FileText, ChevronDown, Factory, Star, GitCompare
} from 'lucide-react';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { companiesData } from '@/data/company-study-data';
import Image from 'next/image';

interface AppNavbarProps {
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

function StudyDropdownContent({
  language,
  rtl,
  onCompanyClick,
  style,
  isMobile,
  dropdownRef,
}: {
  language: Language;
  rtl: boolean;
  onCompanyClick: (slug: string) => void;
  style: React.CSSProperties;
  isMobile: boolean;
  dropdownRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={dropdownRef}
      style={style}
      className={`fixed bg-white dark:bg-card rounded-xl shadow-2xl border border-border overflow-hidden z-[99999] ${isMobile ? 'w-72' : 'w-80'}`}
    >
      <div className="bg-gradient-to-r from-navy to-navy/90 px-4 py-3">
        <h3 className="text-white font-semibold text-sm flex items-center gap-2">
          <Factory className="h-4 w-4 text-gold" />
          {language === 'ar' ? (isMobile ? 'الدراسة التطبيقية' : 'الدراسة التطبيقية للشركات') : (isMobile ? 'Applied Study' : 'Applied Study - Companies')}
        </h3>
        {!isMobile && (
          <p className="text-white/60 text-xs mt-0.5">
            {language === 'ar' ? 'دراسة حالة صناعية لكل شركة' : 'Industrial case study for each company'}
          </p>
        )}
      </div>
      <div className={`py-1 ${isMobile ? 'max-h-72' : 'max-h-80'} overflow-y-auto`}>
        {companiesData.map((company) => (
          <button
            key={company.slug}
            onClick={() => onCompanyClick(company.slug)}
            className={`w-full flex items-center gap-3 ${isMobile ? 'px-3 py-2' : 'px-4 py-2.5'} hover:bg-muted/50 transition-colors text-start`}
          >
            <div className={`${isMobile ? 'w-8 h-8 p-0.5' : 'w-10 h-10 p-1'} rounded-lg bg-muted shrink-0 overflow-hidden`}>
              <Image
                src={company.logo}
                alt={language === 'ar' ? company.nameAr : company.name}
                width={isMobile ? 24 : 32}
                height={isMobile ? 24 : 32}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-foreground text-sm font-medium truncate">
                {language === 'ar' ? company.nameAr : company.name}
              </p>
              {!isMobile && (
                <p className="text-muted-foreground text-xs truncate">
                  {language === 'ar' ? company.industryAr : company.industry}
                </p>
              )}
            </div>
            {!isMobile && (
              <div className="flex items-center gap-0.5 shrink-0">
                <Star className="h-3 w-3 text-gold fill-gold" />
                <span className="text-xs text-muted-foreground">{company.rating}</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function AppNavbar({ onToggleSidebar }: AppNavbarProps) {
  const { language, setLanguage, user, logout, navigate, currentPage, theme, setTheme, cartCount, setSelectedCompanySlug, comparisonItems } = useAppStore();
  const { setTheme: setNextTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [studyOpen, setStudyOpen] = useState(false);
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({});
  const [isMobileDropdown, setIsMobileDropdown] = useState(false);
  const desktopToggleRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const rtl = isRTL(language);

  useEffect(() => {
    const timeout = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timeout);
  }, []);

  // Update dropdown position when it opens
  useEffect(() => {
    if (studyOpen) {
      const toggleEl = isMobileDropdown ? mobileToggleRef.current : desktopToggleRef.current;
      if (toggleEl) {
        const rect = toggleEl.getBoundingClientRect();
        if (isMobileDropdown) {
          setDropdownStyle({
            top: rect.bottom + 4,
            right: 8,
          });
        } else {
          setDropdownStyle({
            top: rect.bottom + 8,
            ...(rtl ? { right: window.innerWidth - rect.right } : { left: rect.left }),
          });
        }
      }
    }
  }, [studyOpen, isMobileDropdown, rtl]);

  // Close dropdown on outside click
  useEffect(() => {
    if (!studyOpen) return;

    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const insideDesktopToggle = desktopToggleRef.current?.contains(target);
      const insideMobileToggle = mobileToggleRef.current?.contains(target);
      const insideDropdown = dropdownRef.current?.contains(target);

      if (!insideDesktopToggle && !insideMobileToggle && !insideDropdown) {
        setStudyOpen(false);
      }
    }

    // Use mousedown but with a small delay to allow the toggle click to process first
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [studyOpen]);

  // Close dropdown on Escape key
  useEffect(() => {
    if (!studyOpen) return;
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setStudyOpen(false);
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [studyOpen]);

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    setNextTheme(newTheme);
  };

  const handleLanguageToggle = () => {
    const newLang: Language = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
  };

  const handleCompanyClick = useCallback((slug: string) => {
    setSelectedCompanySlug(slug);
    if (useAppStore.getState().currentPage !== 'company-study') {
      navigate('company-study');
    }
    setStudyOpen(false);
  }, [setSelectedCompanySlug, navigate]);

  const openDesktopStudy = useCallback(() => {
    setIsMobileDropdown(false);
    setStudyOpen(prev => !prev);
  }, []);

  const openMobileStudy = useCallback(() => {
    setIsMobileDropdown(true);
    setStudyOpen(prev => !prev);
  }, []);

  const showSidebarToggle = user && !['landing', 'login', 'register', 'company-study', 'comparison'].includes(currentPage);
  const itemCount = cartCount();
  const comparisonCount = comparisonItems.length;

  const dropdownPortal = mounted && studyOpen
    ? createPortal(
        <StudyDropdownContent
          language={language as Language}
          rtl={rtl}
          onCompanyClick={handleCompanyClick}
          style={dropdownStyle}
          isMobile={isMobileDropdown}
          dropdownRef={dropdownRef}
        />,
        document.body
      )
    : null;

  return (
    <header className="sticky top-0 z-50 bg-navy text-white shadow-lg">
      <div className="flex items-center justify-between px-4 py-3 max-w-[1920px] mx-auto">
        {/* Left side */}
        <div className="flex items-center gap-3">
          {showSidebarToggle && (
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={onToggleSidebar}
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <button
            onClick={() => navigate('landing')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-navy" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-sm leading-tight block">
                {language === 'ar' ? 'نظم معلومات الخبيرة' : 'Expert Info Systems'}
              </span>
              <span className="text-gold text-[10px] leading-tight block">
                {language === 'ar' ? 'في عملية التسعير' : 'For Pricing'}
              </span>
            </div>
          </button>
        </div>

        {/* Center - Navigation (visible for ALL users) */}
        <nav className="hidden md:flex items-center gap-1">
          {/* الرئيسية */}
          <button
            onClick={() => navigate('landing')}
            className={`text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
              currentPage === 'landing'
                ? 'text-white bg-white/15'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            {t(language, 'nav_home')}
          </button>

          {/* المنتجات */}
          <button
            onClick={() => {
              if (user) navigate('dashboard');
              else navigate('login');
            }}
            className={`text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
              currentPage === 'dashboard' || currentPage === 'product-details'
                ? 'text-white bg-white/15'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            {t(language, 'nav_products')}
          </button>

          {/* المقارنة */}
          <button
            onClick={() => navigate('comparison')}
            className={`text-sm font-medium px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${
              currentPage === 'comparison'
                ? 'text-white bg-white/15'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <GitCompare className="h-4 w-4" />
            <span>{t(language, 'nav_comparison')}</span>
            {comparisonCount > 0 && (
              <Badge className="h-4 min-w-4 p-0 flex items-center justify-center bg-gold text-navy text-[10px] font-bold">
                {comparisonCount}
              </Badge>
            )}
          </button>

          {/* الدراسة التطبيقية Dropdown */}
          <button
            ref={desktopToggleRef}
            onClick={openDesktopStudy}
            className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
              currentPage === 'company-study'
                ? 'text-white bg-white/15'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>{t(language, 'study_nav')}</span>
            <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${studyOpen ? 'rotate-180' : ''}`} />
          </button>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Mobile nav buttons */}
          <div className="md:hidden flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10 relative"
              onClick={() => navigate('comparison')}
            >
              <GitCompare className="h-4 w-4" />
              {comparisonCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 min-w-4 p-0 flex items-center justify-center bg-gold text-navy text-[10px] font-bold">
                  {comparisonCount}
                </Badge>
              )}
            </Button>
            <Button
              ref={mobileToggleRef}
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={openMobileStudy}
            >
              <FileText className="h-4 w-4" />
            </Button>
          </div>

          {/* Theme Toggle */}
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={handleThemeToggle}
              title={t(language, 'theme_toggle')}
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          )}

          {/* Language Toggle */}
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10 gap-1"
            onClick={handleLanguageToggle}
          >
            <Globe className="h-4 w-4" />
            <span className="text-xs font-medium">{language === 'ar' ? 'EN' : 'عربي'}</span>
          </Button>

          {/* Cart Button */}
          {user && user.role !== 'supplier' && (
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10 relative"
              onClick={() => navigate('cart')}
            >
              <ShoppingCart className="h-4 w-4" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-gold text-navy text-xs">
                  {itemCount}
                </Badge>
              )}
            </Button>
          )}

          {/* User Menu */}
          {user ? (
            <DropdownMenu dir={rtl ? 'rtl' : 'ltr'}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white hover:bg-white/10 gap-2">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="bg-gold text-navy text-xs font-bold">
                      {user.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:block text-sm">{user.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={rtl ? 'start' : 'end'} className="w-48">
                <DropdownMenuItem onClick={() => navigate('profile')}>
                  <User className="h-4 w-4 me-2" />
                  {t(language, 'nav_profile')}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('orders')}>
                  <ShoppingCart className="h-4 w-4 me-2" />
                  {t(language, 'nav_orders')}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="h-4 w-4 me-2" />
                  {t(language, 'logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10"
                onClick={() => navigate('login')}
              >
                {t(language, 'login')}
              </Button>
              <Button
                size="sm"
                className="btn-gold text-navy font-semibold"
                onClick={() => navigate('register')}
              >
                {t(language, 'register')}
              </Button>
            </div>
          )}
        </div>
      </div>
      {dropdownPortal}
    </header>
  );
}
