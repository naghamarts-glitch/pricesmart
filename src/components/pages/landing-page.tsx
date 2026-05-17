'use client';

import { useAppStore } from '@/store/app-store';
import { t } from '@/i18n';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  BarChart3, Brain, ShoppingCart,
  ArrowRight, ArrowLeft, Sparkles, TrendingUp, Shield, Zap,
  GraduationCap, Calculator, Package, Users, Target, Award, ChevronDown,
  Building2, ExternalLink
} from 'lucide-react';

const studyCompanies = [
  {
    slug: 'ace-apparel',
    name: 'ACE Apparel Egypt',
    nameAr: 'ACE Apparel Egypt',
    logo: '/images/study/logos/ace-apparel-real.png',
  },
  {
    slug: 'alpha-omega',
    name: 'Alpha Omega Egypt',
    nameAr: 'Alpha Omega Egypt',
    logo: '/images/study/logos/alpha-omega-real.png',
  },
  {
    slug: 'jade-textile',
    name: 'Jade Textile Ismailia',
    nameAr: 'Jade Textile Ismailia',
    logo: '/images/study/logos/jade-textile-real.jpg',
  },
  {
    slug: 'garment-eg',
    name: 'GARMENT EG',
    nameAr: 'GARMENT EG',
    logo: '/images/study/logos/garment-eg-real.png',
  },
  {
    slug: 'rubyred',
    name: 'Rubyred Garment Manufacturing',
    nameAr: 'Rubyred Garment Manufacturing',
    logo: '/images/study/logos/rubyred-real.jpg',
  },
  {
    slug: 'misr-spinning',
    name: 'Misr Spinning & Weaving',
    nameAr: 'شركة مصر للغزل والنسيج',
    logo: '/images/study/logos/misr-spinning-real.jpg',
  },
];

const features = [
  { icon: BarChart3, titleKey: 'landing_feature1_title', descKey: 'landing_feature1_desc', color: 'from-emerald-500 to-emerald-600' },
  { icon: Calculator, titleKey: 'landing_feature2_title', descKey: 'landing_feature2_desc', color: 'from-gold to-gold-light' },
  { icon: Brain, titleKey: 'landing_feature3_title', descKey: 'landing_feature3_desc', color: 'from-amber-500 to-amber-600' },
  { icon: ShoppingCart, titleKey: 'landing_feature4_title', descKey: 'landing_feature4_desc', color: 'from-purple-500 to-purple-600' },
];

const stats = [
  { value: '5+', labelAr: 'شركة مصنعة', labelEn: 'Manufacturing Companies' },
  { value: '100+', labelAr: 'منتج متاح', labelEn: 'Available Products' },
  { value: '50+', labelAr: 'تاجر نشط', labelEn: 'Active Traders' },
  { value: 'EGP', labelAr: 'عملة المنصة', labelEn: 'Platform Currency' },
];

export function LandingPage() {
  const { language, navigate, setSelectedCompanySlug } = useAppStore();
  const rtl = language === 'ar';
  const Arrow = rtl ? ArrowLeft : ArrowRight;

  const handleCompanyClick = (slug: string) => {
    setSelectedCompanySlug(slug);
    navigate('company-study');
  };

  return (
    <div className="min-h-[calc(100vh-120px)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy-dark" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-light rounded-full blur-[150px]" />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle, #C89B3C 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Graduation Project Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-gold/30"
            >
              <GraduationCap className="h-4 w-4 text-gold" />
              <span className="text-gold-light text-sm font-bold">
                {t(language, 'landing_graduation')}
              </span>
            </motion.div>

            {/* Project Title */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <h2 className="text-base sm:text-lg md:text-xl text-gold font-bold leading-relaxed max-w-4xl mx-auto mb-2">
                {t(language, 'landing_project_title')}
              </h2>
            </motion.div>

            {/* AI Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8"
            >
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="text-gold-light text-sm font-medium">
                {language === 'ar' ? 'مدعوم بالنظم الخبيرة' : 'Expert System Powered'}
              </span>
            </motion.div>

            {/* Main Hero Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {language === 'ar' ? (
                <>
                  نظام تسعير <span className="text-gold-gradient bg-gradient-to-l from-gold to-gold-light bg-clip-text text-transparent">ذكي</span>
                  <br />
                  للمنتجات
                </>
              ) : (
                <>
                  Smart <span className="text-gold-gradient bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">Pricing</span>
                  <br />
                  System
                </>
              )}
            </h1>

            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t(language, 'landing_hero_subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="btn-gold text-navy font-bold text-lg px-8 py-6 rounded-xl"
                onClick={() => navigate('register')}
              >
                {t(language, 'start_now')}
                <Arrow className="ms-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="group border-gold/30 text-gold-light backdrop-blur-md bg-white/[0.03] rounded-xl px-8 py-6 font-semibold transition-all duration-300 hover:bg-gold/10 hover:border-gold/50 hover:shadow-[0_4px_20px_rgba(200,155,60,0.15)] hover:-translate-y-0.5 active:translate-y-0"
                onClick={() => {
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {t(language, 'learn_more')}
                <ChevronDown className="ms-2 h-5 w-5 transition-transform duration-300 group-hover:translate-y-1" />
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gold">{stat.value}</div>
                <div className="text-white/60 text-sm mt-1">
                  {language === 'ar' ? stat.labelAr : stat.labelEn}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-4">
              {language === 'ar' ? 'مميزات المنصة' : 'Platform Features'}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {language === 'ar'
                ? 'أدوات متقدمة تساعدك على اتخاذ أفضل قرارات التسعير والشراء'
                : 'Advanced tools to help you make the best pricing and purchasing decisions'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="card-hover h-full border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-bold text-lg text-navy dark:text-white mb-2">
                        {t(language, feature.titleKey as keyof typeof import('@/i18n/ar').ar)}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {t(language, feature.descKey as keyof typeof import('@/i18n/ar').ar)}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expert System Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: rtl ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-6">
                {language === 'ar' ? (
                  <>
                    النظام <span className="text-gold">الخبير</span> للتسعير
                  </>
                ) : (
                  <>
                    Expert <span className="text-gold">Pricing</span> System
                  </>
                )}
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                {language === 'ar'
                  ? 'يستخدم النظام الخبير معادلات رياضية متقدمة لتحليل التكاليف وتحديد السعر النهائي للمنتجات بشكل تلقائي ودقيق.'
                  : 'The expert system uses advanced mathematical formulas to analyze costs and determine the final product price automatically and accurately.'}
              </p>

              <div className="space-y-4">
                {[
                  { icon: TrendingUp, label: language === 'ar' ? 'تحليل التكاليف الشامل' : 'Comprehensive Cost Analysis' },
                  { icon: Shield, label: language === 'ar' ? 'تسعير موثوق ومتسق' : 'Reliable & Consistent Pricing' },
                  { icon: Zap, label: language === 'ar' ? 'توصيات فورية بناءً على البيانات' : 'Instant Data-Driven Recommendations' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-gold" />
                      </div>
                      <span className="text-foreground font-medium">{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 p-4 rounded-xl bg-navy text-white">
                <p className="text-gold font-bold text-sm mb-2">{t(language, 'expert_price_formula')}</p>
                <p className="text-white/80 text-sm font-mono">
                  {t(language, 'expert_formula_detail')}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: rtl ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="border-0 shadow-2xl overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-br from-navy to-navy-light p-6 text-white">
                    <h3 className="font-bold text-lg mb-4">
                      {language === 'ar' ? 'مثال على التحليل' : 'Analysis Example'}
                    </h3>
                    <div className="space-y-3">
                      {[
                        { label: language === 'ar' ? 'تكلفة المادة' : 'Material Cost', value: '44.00 EGP', pct: 40 },
                        { label: language === 'ar' ? 'تكلفة الإنتاج' : 'Production Cost', value: '27.50 EGP', pct: 25 },
                        { label: language === 'ar' ? 'تكلفة النقل' : 'Transport Cost', value: '16.50 EGP', pct: 15 },
                        { label: language === 'ar' ? 'هامش الربح' : 'Profit Margin', value: '20%', pct: 20 },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-white/70">{item.label}</span>
                            <span className="text-gold font-bold">{item.value}</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${item.pct}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.3 + i * 0.15, duration: 0.8 }}
                              className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/20 flex justify-between items-center">
                      <span className="text-white/70">{language === 'ar' ? 'السعر النهائي' : 'Final Price'}</span>
                      <span className="text-gold text-2xl font-bold">110.00 EGP</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-4">
              {language === 'ar' ? 'كيف يعمل النظام؟' : 'How Does It Work?'}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {language === 'ar'
                ? 'ثلاث خطوات بسيطة لتحسين تسعير منتجاتك'
                : 'Three simple steps to improve your product pricing'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Package,
                step: '1',
                titleAr: 'تصفح المنتجات',
                titleEn: 'Browse Products',
                descAr: 'استعرض المنتجات من مختلف الشركات المصنعة مع تفاصيل التكاليف والجودة',
                descEn: 'Browse products from various manufacturers with cost and quality details',
              },
              {
                icon: Calculator,
                step: '2',
                titleAr: 'تحليل التسعير',
                titleEn: 'Pricing Analysis',
                descAr: 'يحلل النظام الخبير تكاليف كل منتج ويحسب السعر النهائي تلقائيًا',
                descEn: 'The expert system analyzes each product\'s costs and calculates the final price automatically',
              },
              {
                icon: ShoppingCart,
                step: '3',
                titleAr: 'اطلب بسهولة',
                titleEn: 'Order Easily',
                descAr: 'أضف المنتجات للسلة واختر طريقة الدفع المناسبة وأكد طلبك',
                descEn: 'Add products to cart, choose a payment method, and confirm your order',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="text-center"
                >
                  <div className="relative inline-block mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy to-navy-light flex items-center justify-center mx-auto shadow-lg">
                      <Icon className="h-8 w-8 text-gold" />
                    </div>
                    <div className="absolute -top-2 -end-2 w-7 h-7 rounded-full bg-gold text-navy font-bold text-sm flex items-center justify-center shadow-md">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="font-bold text-xl text-navy dark:text-white mb-3">
                    {language === 'ar' ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {language === 'ar' ? item.descAr : item.descEn}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Applied Study Section - Companies Marquee */}
      <section className="py-20 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy-dark" />
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle, #C89B3C 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-1/4 w-80 h-80 bg-gold rounded-full blur-[150px]" />
          <div className="absolute bottom-10 right-1/4 w-60 h-60 bg-gold-light rounded-full blur-[120px]" />
        </div>

        <div className="relative">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 px-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-gold/15 backdrop-blur-sm rounded-full px-5 py-2.5 mb-6 border border-gold/25"
            >
              <Building2 className="h-4 w-4 text-gold" />
              <span className="text-gold-light text-sm font-bold">
                {language === 'ar' ? 'الدراسة التطبيقية' : 'Applied Study'}
              </span>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {language === 'ar' ? (
                <>
                  الدراسة <span className="text-gold">التطبيقية</span>
                </>
              ) : (
                <>
                  Applied <span className="text-gold">Study</span>
                </>
              )}
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
              {language === 'ar'
                ? 'دراسة تفصيلية لأبرز الشركات المصنعة في مصر — اكتشف عمليات الإنتاج والجودة والتكاليف'
                : 'Detailed study of Egypt\'s leading manufacturers — Discover production processes, quality, and costs'}
            </p>
          </motion.div>

          {/* Single Premium Marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="marquee-fade-edges"
          >
            <div className="marquee-track py-4">
              {/* Triplicate for seamless infinite loop */}
              {[...studyCompanies, ...studyCompanies, ...studyCompanies].map((company, i) => (
                <div
                  key={`marquee-${i}`}
                  className="company-logo-card"
                  onClick={() => handleCompanyClick(company.slug)}
                >
                  <img
                    src={company.logo}
                    alt={language === 'ar' ? company.nameAr : company.name}
                    className="logo-image"
                    loading="lazy"
                  />
                  <div className="company-name">
                    {language === 'ar' ? company.nameAr : company.name}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-10 px-4"
          >
            <p className="text-white/50 text-sm mb-4">
              {language === 'ar'
                ? 'اضغط على أي لوجو للاطلاع على الدراسة التفصيلية للشركة'
                : 'Click on any logo to view the detailed company study'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-navy via-navy-light to-navy-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-60 h-60 bg-gold rounded-full blur-[100px]" />
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-gold-light rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-gold/20 rounded-full px-4 py-2 mb-6">
              <GraduationCap className="h-4 w-4 text-gold" />
              <span className="text-gold text-sm font-bold">{t(language, 'landing_graduation')}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-relaxed">
              {t(language, 'landing_project_title')}
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              {t(language, 'landing_cta_desc')}
            </p>
            <Button
              size="lg"
              className="btn-gold text-navy font-bold text-lg px-10 py-6 rounded-xl"
              onClick={() => navigate('register')}
            >
              {t(language, 'start_now')}
              <Arrow className="ms-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
