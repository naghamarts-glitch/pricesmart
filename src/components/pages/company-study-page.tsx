'use client';

import { useAppStore } from '@/store/app-store';
import { t, isRTL, Language } from '@/i18n';
import { getCompanyBySlug } from '@/data/company-study-data';
import { motion } from 'framer-motion';
import {
  MapPin, Calendar, Factory, Clock, Star, Users, Package,
  ArrowLeft, ChevronRight, Shield, CheckCircle, FlaskConical,
  Phone, Hourglass, Mail,
  Truck, Warehouse, Globe, Layers, Scissors, ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

// Social Media SVG Icons
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
  </svg>
);

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true },
};

const staggerItem = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

const iconMap: Record<string, React.ComponentType<{className?: string}>> = {
  Package, Shield, Factory, Layers, FlaskConical, CheckCircle, Truck, Warehouse, Scissors
};

const defaultManufacturingStages = [
  { key: 'receiving', icon: Package, image: '/images/study/stage-receiving.png' },
  { key: 'quality_check', icon: Shield, image: '/images/study/stage-quality-check.png' },
  { key: 'cutting', icon: Layers, image: '/images/study/stage-cutting.png' },
  { key: 'sewing', icon: Factory, image: '/images/study/stage-sewing.png' },
  { key: 'printing', icon: CheckCircle, image: '/images/study/stage-printing.png' },
  { key: 'finishing', icon: FlaskConical, image: '/images/study/stage-finishing.png' },
  { key: 'packaging', icon: Package, image: '/images/study/stage-packaging.png' },
  { key: 'shipping', icon: Truck, image: '/images/study/stage-shipping.png' },
];

const defaultQualityItems = [
  { key: 'quality_control', icon: Shield, image: '/images/study/quality-inspection.png' },
  { key: 'quality_inspection', icon: CheckCircle, image: '/images/study/quality-lab.png' },
  { key: 'quality_testing', icon: FlaskConical, image: '/images/study/quality-lab.png' },
  { key: 'quality_assurance', icon: Shield, image: '/images/study/quality-inspection.png' },
];

const defaultPackagingItems = [
  { key: 'packaging', icon: Package, image: '/images/study/stage-packaging.png' },
  { key: 'storage', icon: Warehouse, image: '/images/study/packaging-warehouse.png' },
  { key: 'shipping_process', icon: Truck, image: '/images/study/stage-shipping.png' },
  { key: 'export', icon: Globe, image: '/images/study/shipping-export.png' },
  { key: 'warehouses', icon: Warehouse, image: '/images/study/packaging-warehouse.png' },
];

export function CompanyStudyPage() {
  const { language, selectedCompanySlug, navigate } = useAppStore();
  const rtl = isRTL(language);
  const lang = language as Language;
  const company = getCompanyBySlug(selectedCompanySlug || '');

  if (!company) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-8">
        <p className="text-muted-foreground text-lg">{t(lang, 'no_data')}</p>
        <Button variant="outline" onClick={() => navigate('landing')}>
          {t(lang, 'back')}
        </Button>
      </div>
    );
  }

  // Resolve company-specific images for sections that normally use default images
  const manufacturingStages = company.customManufacturingStages
    ? company.customManufacturingStages.map((stage, i) => ({
        key: stage.key,
        icon: iconMap[stage.icon] || Factory,
        image: stage.image,
      }))
    : defaultManufacturingStages.map(stage => ({
        ...stage,
        image: company.manufacturingStagesImages?.[stage.key] || stage.image,
      }));
  const qualityItems = defaultQualityItems.map(item => ({
    ...item,
    image: company.qualityImages?.[item.key] || item.image,
  }));
  const packagingItems = defaultPackagingItems.map(item => ({
    ...item,
    image: company.packagingImages?.[item.key] || item.image,
  }));

  const getName = () => lang === 'ar' ? company.nameAr : company.name;
  const getDesc = () => lang === 'ar' ? company.shortDescriptionAr : company.shortDescription;
  const getLocation = () => lang === 'ar' ? company.locationAr : company.location;
  const getIndustry = () => lang === 'ar' ? company.industryAr : company.industry;
  const getSupplyDuration = () => lang === 'ar' ? company.supplyDurationAr : company.supplyDuration;
  const getProductionCapacity = () => lang === 'ar' ? company.productionCapacityAr : company.productionCapacity;

  return (
    <div className={`min-h-screen ${rtl ? 'font-cairo' : 'font-inter'}`}>
      {/* Back Navigation */}
      <div className="bg-background border-b px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('landing')}
            className="text-muted-foreground hover:text-foreground gap-1"
          >
            <ArrowLeft className={`h-4 w-4 ${rtl ? 'rotate-180' : ''}`} />
            {t(lang, 'back')}
          </Button>
          <ChevronRight className={`h-4 w-4 text-muted-foreground ${rtl ? 'rotate-180' : ''}`} />
          <span className="text-sm text-muted-foreground">{t(lang, 'study_nav')}</span>
          <ChevronRight className={`h-4 w-4 text-muted-foreground ${rtl ? 'rotate-180' : ''}`} />
          <span className="text-sm font-medium text-foreground">{getName()}</span>
        </div>
      </div>

      {/* 1️⃣ Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={company.heroImage}
            alt={getName()}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row items-start gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-xl bg-white p-2 shadow-xl overflow-hidden">
                  <Image
                    src={company.logo}
                    alt={getName()}
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-white">{getName()}</h1>
                  <p className="text-gold text-sm mt-1">{t(lang, 'study_hero_title')}</p>
                </div>
              </div>
              <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-2xl mb-8">
                {getDesc()}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { icon: MapPin, label: t(lang, 'study_location'), value: getLocation() },
                  { icon: Calendar, label: t(lang, 'study_founded'), value: company.foundedYear },
                  { icon: Factory, label: t(lang, 'study_industry'), value: getIndustry() },
                  { icon: Clock, label: t(lang, 'study_supply_duration'), value: getSupplyDuration() },
                  { icon: Star, label: t(lang, 'study_rating'), value: `${company.rating}/5` },
                  { icon: Users, label: t(lang, 'study_employee_count'), value: company.employeeCount },
                  ...(company.phone ? [{ icon: Phone, label: t(lang, 'study_phone'), value: company.phone }] : []),
                  ...(company.email ? [{ icon: Mail, label: t(lang, 'study_email'), value: company.email }] : []),
                  ...(company.workingHours ? [{ icon: Hourglass, label: t(lang, 'study_working_hours'), value: lang === 'ar' ? (company.workingHoursAr || company.workingHours) : company.workingHours }] : []),
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/10"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <item.icon className="h-4 w-4 text-gold" />
                      <span className="text-white/60 text-xs">{item.label}</span>
                    </div>
                    <p className="text-white text-sm font-medium">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block w-96 h-64 rounded-xl overflow-hidden shadow-2xl border border-white/20">
              <Image
                src={company.factoryImage}
                alt={getName()}
                width={384}
                height={256}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2️⃣ About Section */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-gradient-to-b from-gold to-gold-light rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t(lang, 'study_about')}</h2>
            </div>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fadeInUp} className="space-y-6">
              <div className="bg-card rounded-xl p-6 border shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-gold" />
                  {t(lang, 'study_about_history')}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {lang === 'ar' ? company.about.historyAr : company.about.history}
                </p>
              </div>
              <div className="bg-card rounded-xl p-6 border shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Factory className="h-5 w-5 text-gold" />
                  {t(lang, 'study_about_specialization')}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {lang === 'ar' ? company.about.specializationAr : company.about.specialization}
                </p>
              </div>
            </motion.div>
            <motion.div {...fadeInUp} className="space-y-6">
              <div className="bg-card rounded-xl p-6 border shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-gold" />
                  {t(lang, 'study_about_markets')}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {lang === 'ar' ? company.about.marketsAr : company.about.markets}
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <Badge variant="outline" className="border-gold/30 text-gold">
                    {company.isExport
                      ? (lang === 'ar' ? 'تصدير' : 'Export')
                      : (lang === 'ar' ? 'محلي' : 'Local')}
                  </Badge>
                  <Badge variant="outline" className="border-gold/30 text-gold">
                    {lang === 'ar' ? 'محلي' : 'Local'}
                  </Badge>
                </div>
              </div>
              <div className="bg-card rounded-xl p-6 border shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-gold" />
                  {t(lang, 'study_about_production_lines')}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {lang === 'ar' ? company.about.productionLinesAr : company.about.productionLines}
                </p>
                <div className="flex items-center gap-4 mt-3 text-sm">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-gold" />
                    <span className="text-muted-foreground">{company.employeeCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Package className="h-4 w-4 text-gold" />
                    <span className="text-muted-foreground">{getProductionCapacity()}</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-navy to-navy/90 rounded-xl p-6 border border-gold/20">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-gold" />
                  {t(lang, 'study_about_profile')}
                </h3>
                <p className="text-white/80 leading-relaxed">
                  {lang === 'ar' ? company.about.profileAr : company.about.profile}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3️⃣ Raw Materials Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-1.5 h-8 bg-gradient-to-b from-gold to-gold-light rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t(lang, 'study_raw_materials')}</h2>
            </div>
            <p className="text-muted-foreground mb-8 max-w-2xl">{t(lang, 'study_raw_materials_desc')}</p>
          </motion.div>
          <motion.div {...staggerContainer} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {company.rawMaterials.map((material, i) => (
              <motion.div
                key={i}
                {...staggerItem}
                className="bg-card rounded-xl overflow-hidden border shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={material.image}
                    alt={lang === 'ar' ? material.nameAr : material.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {/* Company Logo Watermark */}
                  <div className="absolute top-2 end-2 w-10 h-10 rounded-lg bg-white/90 backdrop-blur-sm p-1.5 shadow-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                    <Image
                      src={company.logo}
                      alt={getName()}
                      width={28}
                      height={28}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="absolute bottom-3 start-3">
                    <Badge className="bg-gold text-navy font-semibold">
                      {lang === 'ar' ? material.nameAr : material.name}
                    </Badge>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-foreground mb-2">{lang === 'ar' ? material.nameAr : material.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {lang === 'ar' ? material.descriptionAr : material.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4️⃣ Manufacturing Stages - Timeline */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-1.5 h-8 bg-gradient-to-b from-gold to-gold-light rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t(lang, 'study_manufacturing_stages')}</h2>
            </div>
            <p className="text-muted-foreground mb-12 max-w-2xl">{t(lang, 'study_manufacturing_desc')}</p>
          </motion.div>
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute start-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold via-gold-light to-gold/30 -translate-x-1/2" />
            <div className="space-y-8 md:space-y-0">
              {manufacturingStages.map((stage, i) => {
                const StageIcon = stage.icon;
                const isEven = i % 2 === 0;
                return (
                  <motion.div
                    key={stage.key}
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className={`relative md:flex items-center md:gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Content Card */}
                    <div className={`flex-1 ${isEven ? 'md:text-end' : 'md:text-start'}`}>
                      <div className="bg-card rounded-xl overflow-hidden border shadow-sm hover:shadow-md transition-shadow">
                        <div className="relative h-40 overflow-hidden">
                          <Image
                            src={stage.image}
                            alt={t(lang, `study_stage_${stage.key}`)}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-foreground text-lg mb-1">
                            {t(lang, `study_stage_${stage.key}`)}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {t(lang, `study_stage_${stage.key}_desc`)}
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* Timeline Node */}
                    <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-light text-navy z-10 shadow-lg shrink-0">
                      <span className="font-bold text-sm">{i + 1}</span>
                    </div>
                    {/* Spacer */}
                    <div className="flex-1 hidden md:block" />
                    {/* Mobile number */}
                    <div className="md:hidden flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-light text-navy flex items-center justify-center">
                        <span className="font-bold text-xs">{i + 1}</span>
                      </div>
                      <h3 className="font-semibold text-foreground">
                        {t(lang, `study_stage_${stage.key}`)}
                      </h3>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Machines Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-1.5 h-8 bg-gradient-to-b from-gold to-gold-light rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t(lang, 'study_machines')}</h2>
            </div>
            <p className="text-muted-foreground mb-8 max-w-2xl">{t(lang, 'study_machines_desc')}</p>
          </motion.div>
          <motion.div {...staggerContainer} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {company.machines.map((machine, i) => (
              <motion.div
                key={i}
                {...staggerItem}
                className="bg-card rounded-xl overflow-hidden border shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={machine.image}
                    alt={t(lang, machine.nameKey)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 start-3 end-3">
                    <h3 className="text-white font-semibold text-base">{t(lang, machine.nameKey)}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {t(lang, machine.descKey)}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6️⃣ Quality Section */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-1.5 h-8 bg-gradient-to-b from-gold to-gold-light rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t(lang, 'study_quality')}</h2>
            </div>
            <p className="text-muted-foreground mb-8 max-w-2xl">{t(lang, 'study_quality_desc')}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {qualityItems.map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-card rounded-xl overflow-hidden border shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="relative w-full sm:w-48 h-40 sm:h-auto shrink-0 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={t(lang, item.key)}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <ItemIcon className="h-5 w-5 text-gold" />
                        <h3 className="font-semibold text-foreground">{t(lang, item.key)}</h3>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {t(lang, `${item.key}_desc`)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7️⃣ Packaging & Shipping Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-1.5 h-8 bg-gradient-to-b from-gold to-gold-light rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t(lang, 'study_packaging_shipping')}</h2>
            </div>
            <p className="text-muted-foreground mb-8 max-w-2xl">{t(lang, 'study_packaging_shipping_desc')}</p>
          </motion.div>
          <motion.div {...staggerContainer} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {packagingItems.map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={item.key}
                  {...staggerItem}
                  className="bg-card rounded-xl overflow-hidden border shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={t(lang, item.key)}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-3 start-3 flex items-center gap-2">
                      <ItemIcon className="h-5 w-5 text-gold" />
                      <h3 className="text-white font-semibold">{t(lang, item.key)}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {t(lang, `${item.key}_desc`)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 8️⃣ Social Media Section */}
      {company.socialMedia && (
        <section className="py-16 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeInUp}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-1.5 h-8 bg-gradient-to-b from-gold to-gold-light rounded-full" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  {lang === 'ar' ? 'وسائل التواصل الاجتماعي' : 'Social Media'}
                </h2>
              </div>
              <p className="text-muted-foreground mb-8 max-w-2xl">
                {lang === 'ar'
                  ? `تواصل مع ${getName()} وتابع أحدث الأخبار والتحديثات عبر منصات التواصل الاجتماعي`
                  : `Connect with ${getName()} and follow the latest news and updates on social media platforms`}
              </p>
            </motion.div>
            <motion.div
              {...staggerContainer}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6"
            >
              {company.socialMedia.website && (
                <motion.div {...staggerItem}>
                  <a
                    href={company.socialMedia.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-3 bg-card rounded-xl p-6 border shadow-sm hover:shadow-md hover:border-gold/30 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold/20 to-gold-light/20 flex items-center justify-center group-hover:from-gold/30 group-hover:to-gold-light/30 transition-all duration-300">
                      <Globe className="h-7 w-7 text-gold group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="text-center">
                      <span className="font-semibold text-foreground text-sm block">
                        {lang === 'ar' ? 'الموقع الإلكتروني' : 'Website'}
                      </span>
                      <span className="text-muted-foreground text-xs flex items-center justify-center gap-1 mt-1">
                        <ExternalLink className="h-3 w-3" />
                        {lang === 'ar' ? 'زيارة' : 'Visit'}
                      </span>
                    </div>
                  </a>
                </motion.div>
              )}
              {company.socialMedia.facebook && (
                <motion.div {...staggerItem}>
                  <a
                    href={company.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-3 bg-card rounded-xl p-6 border shadow-sm hover:shadow-md hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-blue-600/30 transition-all duration-300">
                      <FacebookIcon className="h-7 w-7 text-blue-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="text-center">
                      <span className="font-semibold text-foreground text-sm block">Facebook</span>
                      <span className="text-muted-foreground text-xs flex items-center justify-center gap-1 mt-1">
                        <ExternalLink className="h-3 w-3" />
                        {lang === 'ar' ? 'متابعة' : 'Follow'}
                      </span>
                    </div>
                  </a>
                </motion.div>
              )}
              {company.socialMedia.linkedin && (
                <motion.div {...staggerItem}>
                  <a
                    href={company.socialMedia.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-3 bg-card rounded-xl p-6 border shadow-sm hover:shadow-md hover:border-sky-500/30 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-500/20 to-sky-600/20 flex items-center justify-center group-hover:from-sky-500/30 group-hover:to-sky-600/30 transition-all duration-300">
                      <LinkedInIcon className="h-7 w-7 text-sky-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="text-center">
                      <span className="font-semibold text-foreground text-sm block">LinkedIn</span>
                      <span className="text-muted-foreground text-xs flex items-center justify-center gap-1 mt-1">
                        <ExternalLink className="h-3 w-3" />
                        {lang === 'ar' ? 'تواصل' : 'Connect'}
                      </span>
                    </div>
                  </a>
                </motion.div>
              )}
              {company.socialMedia.instagram && (
                <motion.div {...staggerItem}>
                  <a
                    href={company.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-3 bg-card rounded-xl p-6 border shadow-sm hover:shadow-md hover:border-pink-500/30 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center group-hover:from-pink-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                      <InstagramIcon className="h-7 w-7 text-pink-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="text-center">
                      <span className="font-semibold text-foreground text-sm block">Instagram</span>
                      <span className="text-muted-foreground text-xs flex items-center justify-center gap-1 mt-1">
                        <ExternalLink className="h-3 w-3" />
                        {lang === 'ar' ? 'متابعة' : 'Follow'}
                      </span>
                    </div>
                  </a>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="py-12 px-4 bg-navy">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h3 className="text-2xl font-bold text-white mb-3">{getName()}</h3>
            <p className="text-white/60 mb-6">
              {lang === 'ar'
                ? `${getProductionCapacity()} • ${company.employeeCount} ${lang === 'ar' ? 'عامل' : 'workers'}`
                : `${getProductionCapacity()} • ${company.employeeCount} workers`}
            </p>
            <Button
              onClick={() => navigate('landing')}
              className="btn-gold text-navy font-semibold px-8"
            >
              {t(lang, 'back')}
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
