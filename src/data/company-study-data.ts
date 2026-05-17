export interface CompanyStudyData {
  slug: string;
  name: string;
  nameAr: string;
  shortDescription: string;
  shortDescriptionAr: string;
  logo: string;
  heroImage: string;
  factoryImage: string;
  location: string;
  locationAr: string;
  foundedYear: string;
  industry: string;
  industryAr: string;
  supplyDuration: string;
  supplyDurationAr: string;
  rating: number;
  employeeCount: string;
  productionCapacity: string;
  productionCapacityAr: string;
  isExport: boolean;
  phone?: string;
  email?: string;
  workingHours?: string;
  workingHoursAr?: string;
  about: {
    history: string;
    historyAr: string;
    specialization: string;
    specializationAr: string;
    markets: string;
    marketsAr: string;
    productionLines: string;
    productionLinesAr: string;
    profile: string;
    profileAr: string;
  };
  rawMaterials: {
    name: string;
    nameAr: string;
    description: string;
    descriptionAr: string;
    image: string;
  }[];
  machines: {
    nameKey: string;
    descKey: string;
    image: string;
  }[];
  /** Company-specific manufacturing stage images (key → image path). When provided, these override the default stage images. */
  manufacturingStagesImages?: Record<string, string>;
  /** Company-specific quality section images (key → image path). When provided, these override the default quality images. */
  qualityImages?: Record<string, string>;
  /** Company-specific packaging & shipping images (key → image path). When provided, these override the default packaging images. */
  packagingImages?: Record<string, string>;
  /** Custom manufacturing stages for this company. When provided, these replace the default stages entirely. */
  customManufacturingStages?: {
    key: string;
    icon: string;
    image: string;
  }[];
  /** Social media links for the company */
  socialMedia?: {
    website?: string;
    facebook?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export const companiesData: CompanyStudyData[] = [
  {
    slug: 'ace-apparel',
    name: 'ACE Apparel Egypt',
    nameAr: 'ACE Apparel Egypt',
    shortDescription: 'A joint stock company (SAE) built on 9,000 square meters and a member of the Ready Made Garments Export Council in Egypt. Employing over 600 employees and nearly 400 sewing machines, producing 500,000 pieces per month of sportswear and knitted garments for top international brands.',
    shortDescriptionAr: 'شركة مساهمة مصرية (SAE) مبنية على 9,000 متر مربع وعضو في مجلس تصدير الملابس الجاهزة في مصر. توظف أكثر من 600 موظف وما يقرب من 400 ماكينة خياطة، بإنتاج 500,000 قطعة شهريًا من الملابس الرياضية والملابس المحيكة لكبرى العلامات التجارية الدولية.',
    logo: '/images/suppliers/supplier2.png',
    heroImage: '/images/study/ace/ace-hero-factory.webp',
    factoryImage: '/images/study/ace/ace-production-line.webp',
    location: 'Qalyubia, Egypt',
    locationAr: 'القليوبية، مصر',
    foundedYear: '2015',
    industry: 'Garment Manufacturing - Sportswear & Knitted Garments',
    industryAr: 'تصنيع الملابس - ملابس رياضية وملابس محيكة',
    supplyDuration: '4-6 days',
    supplyDurationAr: '4-6 أيام',
    rating: 4.3,
    employeeCount: '600+',
    productionCapacity: '500,000 pieces/month',
    productionCapacityAr: '500,000 قطعة/شهر',
    isExport: true,
    phone: '+20 2 4459 0930 / +20 2 4459 0931',
    email: 'info@aceapparelegypt.com',
    workingHours: 'Sunday - Thursday: 8:00 AM - 5:00 PM | Friday & Saturday: Closed',
    workingHoursAr: 'الأحد - الخميس: 8:00 ص - 5:00 م | الجمعة والسبت: مغلق',
    about: {
      history: 'ACE Apparel Egypt was established as a joint stock company (SAE) specializing in the manufacturing of knitted garments and sportswear. Built on a 9,000 square meter facility, the company is a member of the Ready Made Garments Export Council in Egypt. In 2015, ACE Apparel moved into a larger facility to expand its production capabilities. The company is managed by foreign management to ensure high-class service provided according to international standards, with qualified technicians overseeing operations. With a highly skilled workforce of over 600 employees and nearly 400 sewing machines, ACE Apparel produces an average of 500,000 pieces per month, serving top international brands and retailers across global markets.',
      historyAr: 'تأسست ACE Apparel Egypt كشركة مساهمة (SAE) متخصصة في تصنيع الملابس المحيكة والملابس الرياضية. أُنشئت على مساحة 9,000 متر مربع، والشركة عضو في مجلس تصدير الملابس الجاهزة في مصر. في عام 2015، انتقلت ACE Apparel إلى منشأة أكبر لتوسيع قدراتها الإنتاجية. تُدار الشركة بإدارة أجنبية لضمان تقديم خدمة عالية المستوى وفقًا للمعايير الدولية، مع إشراف فنيين مؤهلين على العمليات. بقوة عمل ماهرة تضم أكثر من 600 موظف وما يقرب من 400 ماكينة خياطة، تنتج ACE Apparel بمعدل 500,000 قطعة شهريًا، تخدم كبرى العلامات التجارية وتجار التجزئة الدوليين عبر الأسواق العالمية.',
      specialization: 'Sportswear, T-Shirts, Shorts, Outerwear, Performance Wear, Knitted Garments, Hoodies, Joggers, Polo Shirts, and Activewear for men\'s, ladies, and kids using all types of fabrics (Cotton, Polyester, Blended, Viscose)',
      specializationAr: 'ملابس رياضية، تيشرتات، شورتات، ملابس خارجية، ملابس أداء، ملابس محيكة، هوديز، جوغرز، بولو شيرتس، وملابس الأنشطة للرجال والنساء والأطفال باستخدام جميع أنواع الأقمشة (قطن، بوليستر، مختلطة، فيزكوز)',
      markets: 'Global exports to Europe and North America with "Duty Free" status. Located 20 KM from Cairo International Airport and 200 KM from the shipping port, with 11 days sailing time to USA. Serving top international brands and retailers.',
      marketsAr: 'صادرات عالمية إلى أوروبا وأمريكا الشمالية بحالة "معفي من الجمارك". تقع على بعد 20 كم من مطار القاهرة الدولي و200 كم من ميناء الشحن، مع 11 يوم وقت إبحار للولايات المتحدة. تخدم كبرى العلامات التجارية وتجار التجزئة الدوليين.',
      productionLines: '18 production lines with nearly 400 sewing machines, producing an average of 500,000 pieces per month. Complete garment solutions from knitting to finished garment, including cutting, sewing, embroidery, screen printing, and finishing departments. Equipped with the latest machinery for bulk order production.',
      productionLinesAr: '18 خط إنتاج مع ما يقرب من 400 ماكينة خياطة، بإنتاج متوسط 500,000 قطعة شهريًا. حلول ملابس كاملة من الحياكة إلى المنتج النهائي، بما في ذلك أقسام القص والخياطة والتطريز والطباعة الشاشية والتشطيب. مجهزة بأحدث الآلات لإنتاج الطلبات الكبيرة.',
      profile: 'ACE Apparel Egypt is a joint stock company (SAE) and a leading garment manufacturer providing complete garment solutions — from knitting to finished garment. The company operates from a 9,000 square meter facility in Qalyubia, Egypt, with over 600 employees and nearly 400 sewing machines producing 500,000 pieces per month. ACE Apparel holds "Duty Free" status for exports to Europe and the USA, and is a member of the Ready Made Garments Export Council in Egypt. The company offers comprehensive in-house capabilities including R&D, embroidery, printing, and finishing services. ACE prioritizes quality, productivity, customer satisfaction, and ethical policies, with foreign management ensuring international standards are met.',
      profileAr: 'ACE Apparel Egypt هي شركة مساهمة (SAE) ومصنّع رائد للملابس يقدم حلول ملابس كاملة — من الحياكة إلى المنتج النهائي. تعمل الشركة من منشأة بمساحة 9,000 متر مربع في القليوبية، مصر، مع أكثر من 600 موظف وما يقرب من 400 ماكينة خياطة بإنتاج 500,000 قطعة شهريًا. تحمل ACE Apparel حالة "معفى من الجمارك" للصادرات إلى أوروبا والولايات المتحدة، وهي عضو في مجلس تصدير الملابس الجاهزة في مصر. تقدم الشركة قدرات داخلية شاملة بما في ذلك البحث والتطوير والتطريز والطباعة وخدمات التشطيب. تعطي ACE الأولوية للجودة والإنتاجية ورضا العملاء والسياسات الأخلاقية، مع إدارة أجنبية تضمن تلبية المعايير الدولية.',
    },
    rawMaterials: [
      { name: 'Cotton', nameAr: 'قطن', description: 'Premium cotton for t-shirts and casual wear, providing exceptional comfort and breathability for everyday garments', descriptionAr: 'قطن فاخر للتيشرتات والملابس الكاجوال، يوفر راحة استثنائية وتنفيس عالي للملابس اليومية', image: '/images/study/material-cotton.png' },
      { name: 'Polyester & Blends', nameAr: 'بوليستر وخامات مختلطة', description: 'High-quality polyester and blended fabrics for sportswear durability, moisture management, and performance wear', descriptionAr: 'أقمشة بوليستر وخامات مختلطة عالية الجودة للمتانة وإدارة الرطوبة في الملابس الرياضية وملابس الأداء', image: '/images/study/material-polyester.png' },
      { name: 'Viscose', nameAr: 'فيزكوز', description: 'Soft viscose fabrics for premium casual wear and lifestyle garments with natural drape and comfort', descriptionAr: 'أقمشة فيزكوز ناعمة لملابس كاجوال فاخرة وملابس الحياة بتدلي طبيعي وراحة', image: '/images/study/material-dryfit.png' },
      { name: 'Linen', nameAr: 'كتان', description: 'Premium linen blends for lightweight summer sportswear and casual wear, offering natural breathability and moisture-wicking properties', descriptionAr: 'خامات كتان فاخرة لملابس رياضية صيفية خفيفة وملابس كاجوال، توفر تنفيس طبيعي وخصائص إزالة الرطوبة', image: '/images/study/material-linen.png' },
      { name: 'Silk', nameAr: 'حرير', description: 'Premium silk blends for luxury athletic and lifestyle garments, combining natural sheen with performance comfort', descriptionAr: 'خامات حرير فاخرة لملابس رياضية فاخرة وملابس الحياة، تجمع بين اللمعان الطبيعي والراحة الأدائية', image: '/images/study/material-silk.png' },
      { name: 'Wool', nameAr: 'صوف', description: 'Merino wool and wool blends for premium winter sportswear and outdoor performance garments with natural temperature regulation', descriptionAr: 'صوف ميرينو وخامات صوف مختلطة لملابس رياضية شتوية فاخرة وملابس الأداء الخارجي بتنظيم حرارة طبيعي', image: '/images/study/material-wool.png' },
    ],
    machines: [
      { nameKey: 'study_machine_sewing', descKey: 'study_machine_sewing_desc', image: '/images/study/ace/ace-sewing-floor.webp' },
      { nameKey: 'study_machine_cutting', descKey: 'study_machine_cutting_desc', image: '/images/study/ace/ace-warehouse.webp' },
      { nameKey: 'study_machine_embroidery', descKey: 'study_machine_embroidery_desc', image: '/images/study/ace/ace-sportswear.jpg' },
      { nameKey: 'study_machine_printing', descKey: 'study_machine_printing_desc', image: '/images/study/ace/ace-production-line.webp' },
      { nameKey: 'study_machine_finishing', descKey: 'study_machine_finishing_desc', image: '/images/study/ace/ace-finishing-line.webp' },
      { nameKey: 'study_machine_packaging', descKey: 'study_machine_packaging_desc', image: '/images/study/ace/ace-workers-sewing.webp' },
    ],
    manufacturingStagesImages: {
      receiving: '/images/study/ace/ace-warehouse.webp',
      quality_check: '/images/study/ace/ace-quality-inspection.jpg',
      cutting: '/images/study/ace/ace-warehouse.webp',
      sewing: '/images/study/ace/ace-sewing-floor.webp',
      printing: '/images/study/ace/ace-sportswear.jpg',
      finishing: '/images/study/ace/ace-finishing-line.webp',
      packaging: '/images/study/ace/ace-workers-sewing.webp',
      shipping: '/images/study/ace/ace-hero-factory.webp',
    },
    qualityImages: {
      quality_control: '/images/study/ace/ace-quality-inspection.jpg',
      quality_inspection: '/images/study/ace/ace-finishing-line.webp',
      quality_testing: '/images/study/ace/ace-machine-closeup.jpg',
      quality_assurance: '/images/study/ace/ace-sewing-machines.jpg',
    },
    packagingImages: {
      packaging: '/images/study/ace/ace-workers-sewing.webp',
      storage: '/images/study/ace/ace-warehouse.webp',
      shipping_process: '/images/study/ace/ace-hero-factory.webp',
      export: '/images/study/ace/ace-production-line.webp',
      warehouses: '/images/study/ace/ace-warehouse.webp',
    },
    socialMedia: {
      website: 'http://aceapparelegypt.com/',
      linkedin: 'https://eg.linkedin.com/company/ace-apparel-egypt',
      facebook: 'https://www.facebook.com/p/Ace-Apparel-Egypt-100054439662299/?locale=ar_AR',
    },
  },
  {
    slug: 'alpha-omega',
    name: 'Alpha Omega Egypt',
    nameAr: 'Alpha Omega Egypt',
    shortDescription: 'Established in 2014 as an expansion of ISSA GROUP Syria with 45+ years of men\'s garment heritage. Specializing in classic men\'s jackets & trousers, casual wear, and ladies\' wear for premium international fashion brands across Europe, North America, and Gulf markets.',
    shortDescriptionAr: 'تأسست في 2014 كتوسع لمجموعة عيسى بسوريا بإرث 45+ عامًا في الملابس الرجالية. متخصصة في الجاكيتات والبنطلونات الكلاسيكية والملابس الكاجوال والنسائية للعلامات التجارية الدولية في أوروبا وأمريكا الشمالية والخليج.',
    logo: '/images/suppliers/supplier3.png',
    heroImage: '/images/study/alpha/alpha-unnamed-large.webp',
    factoryImage: '/images/study/alpha/alpha-wix-12-large.webp',
    location: '1st Industrial Zone, St. 90, Plot 80, 6th of October, Giza 12566, Egypt',
    locationAr: 'المنطقة الصناعية الأولى – قطعة 80 – شارع 90، مدينة 6 أكتوبر، الجيزة 12566، مصر',
    foundedYear: '2014',
    industry: 'Garment Manufacturing - Menswear & Womenswear',
    industryAr: 'تصنيع الملابس - ملابس رجالية ونسائية',
    supplyDuration: '14-21 days',
    supplyDurationAr: '14-21 يوم',
    rating: 4.6,
    employeeCount: '450+',
    productionCapacity: '300,000 pieces/month',
    productionCapacityAr: '300,000 قطعة/شهر',
    isExport: true,
    phone: '02 38200140',
    workingHours: 'Sunday - Thursday: 7:00 AM - 5:00 PM | Friday & Saturday: Closed',
    workingHoursAr: 'الأحد - الخميس: 7:00 ص - 5:00 م | الجمعة والسبت: مغلق',
    about: {
      history: 'Alpha Omega Egypt was established in 2014 as an expansion of ISSA GROUP Syria, which had a long and prestigious history of manufacturing men\'s garments for more than 45 years. The parent company, ISSA GROUP, built a strong reputation providing high-quality tailored jackets and trousers for European, American, and Gulf markets. Alpha Omega was founded in Giza\'s 1st Industrial Zone to produce classic men\'s jackets and trousers, and as per market demand and needs, the product range was expanded to include casual wear, washed garments, and ladies\' wear. Today, the factory operates with over 450 skilled employees and continues to grow as a trusted manufacturing partner for international fashion brands.',
      historyAr: 'تأسست شركة ألفا أوميغا مصر في عام 2014 كتوسع لمجموعة عيسى في سوريا، التي تمتلك تاريخًا طويلًا ومتميزًا في تصنيع الملابس الرجالية لأكثر من 45 عامًا. الشركة الأم، مجموعة عيسى، بنت سمعة قوية في توفير الجاكيتات والبنطلونات المفصلة عالية الجودة للأسواق الأوروبية والأمريكية والخليجية. تأسست ألفا أوميغا في المنطقة الصناعية الأولى بالجيزة لإنتاج الجاكيتات والبنطلونات الرجالية الكلاسيكية، ومع تزايد الطلب واحتياجات السوق، تم توسيع نطاق المنتجات ليشمل الملابس الكاجوال والملابس المغسولة والملابس النسائية. اليوم، يعمل المصنع بأكثر من 450 موظفًا ماهرًا ويستمر في النمو كشريك تصنيع موثوق للعلامات التجارية الدولية للأزياء.',
      specialization: 'Classic Men\'s Jackets & Trousers, Casual & Washed Garments, Ladies\' Wear, Formal Business Wear, Shirts & Blouses, Coats & Blazers, Tailored Garments, and Embroidered Products for international fashion brands',
      specializationAr: 'جاكيتات وبنطلونات رجالية كلاسيكية، ملابس كاجوال ومغسولة، ملابس نسائية، ملابس أعمال رسمية، قمصان وبلوزات، معاطف وجاكيتات، ملابس مفصلة، ومنتجات مطرزة للعلامات التجارية الدولية للأزياء',
      markets: 'Europe (Germany, Italy, Spain, Netherlands, France), North America (USA, Canada), and Gulf Markets (UAE, Saudi Arabia, Kuwait). Strong partnerships with premium international fashion houses and retail chains.',
      marketsAr: 'أوروبا (ألمانيا، إيطاليا، إسبانيا، هولندا، فرنسا)، أمريكا الشمالية (الولايات المتحدة، كندا)، وأسواق الخليج (الإمارات، السعودية، الكويت). شراكات قوية مع بيوت الأزياء الدولية المتميزة وسلاسل التجزئة.',
      productionLines: '12 production lines including specialized lines for jackets, trousers, shirts, dresses, and tailored garments. Equipped with advanced pattern-making, sampling, cutting, sewing, embroidery, printing, and finishing capabilities. The factory maintains rigorous quality control at every production stage to meet international standards.',
      productionLinesAr: '12 خط إنتاج تشمل خطوط متخصصة للجاكيتات والبنطلونات والقمصان والفساتين والملابس المفصلة. مجهزة بقدرات متقدمة في عمل الباترونات والعينات والقص والخياطة والتطريز والطباعة والتشطيب. يحافظ المصنع على رقابة صارمة على الجودة في كل مرحلة إنتاج لتلبية المعايير الدولية.',
      profile: 'Alpha Omega Egypt is a premium garment manufacturer established in 2014 as an expansion of the ISSA GROUP Syria, bringing over 45 years of men\'s garment manufacturing heritage. Located in Giza\'s 1st Industrial Zone, the factory specializes in classic men\'s jackets and trousers, casual and washed garments, and ladies\' wear for international fashion brands. AOE\'s comprehensive in-house capabilities span the entire production chain: from fabric sourcing and precision cutting to professional sewing, embroidery, printing, and final finishing. The company exports to Europe, North America, and Gulf markets, and is committed to maintaining the highest quality standards that its global clients expect.',
      profileAr: 'ألفا أوميغا مصر هي شركة تصنيع ملابس فاخرة تأسست في عام 2014 كتوسع لمجموعة عيسى في سوريا، حاملةً إرثًا يمتد لأكثر من 45 عامًا في تصنيع الملابس الرجالية. تقع في المنطقة الصناعية الأولى بالجيزة، ويتخصص المصنع في الجاكيتات والبنطلونات الرجالية الكلاسيكية والملابس الكاجوال والمغسولة والملابس النسائية للعلامات التجارية الدولية للأزياء. تمتلك AOE قدرات داخلية شاملة تمتد عبر سلسلة الإنتاج الكاملة: من توريد الأقمشة والقص الدقيق إلى الخياطة الاحترافية والتطريز والطباعة والتشطيب النهائي. تصدر الشركة إلى أوروبا وأمريكا الشمالية وأسواق الخليج، وتلتزم بالحفاظ على أعلى معايير الجودة التي يتوقعها عملاؤها العالميون.',
    },
    rawMaterials: [
      { name: 'Egyptian Cotton', nameAr: 'قطن مصري', description: 'Premium long-staple Egyptian cotton for formal shirts and casual wear, offering exceptional softness, breathability, and durability', descriptionAr: 'قطن مصري طويل التيلة فاخر للقمصان الرسمية والملابس الكاجوال، يوفر نعومة استثنائية وتنفيسًا ومتانة', image: '/images/study/material-cotton.png' },
      { name: 'Linen', nameAr: 'كتان', description: 'High-quality European and Egyptian linen for premium summer wear, dresses, and fashion garments with natural elegance', descriptionAr: 'كتان أوروبي ومصري عالي الجودة لملابس الصيف الفاخرة والفساتين وأزياء الأناقة الطبيعية', image: '/images/study/material-linen.png' },
      { name: 'Wool & Blends', nameAr: 'صوف وخامات مختلطة', description: 'Premium wool and blended fabrics for coats, blazers, and structured formal garments with superior drape and finish', descriptionAr: 'أقمشة صوف وخامات مختلطة فاخرة للمعاطف والجاكيتات والملابس الرسمية الهيكلية بتدلي وتشطيب فائق', image: '/images/study/material-polyester.png' },
      { name: 'Silk', nameAr: 'حرير', description: 'Luxurious pure and blended silk for premium dresses, blouses, and evening wear with exceptional drape and natural luster', descriptionAr: 'حرير نقي ومختلط فاخر للفساتين والبلوزات وملابس السهرات بتدلي استثنائي ولمعان طبيعي', image: '/images/study/material-silk.png' },
      { name: 'Wool', nameAr: 'صوف', description: 'Fine Italian and Egyptian wool for tailored suits, coats, and structured formal garments with superior warmth and finish', descriptionAr: 'صوف إيطالي ومصري رفيع للبدلات والمعاطف والملابس الرسمية الهيكلية بدفء وتشطيب فائق', image: '/images/study/material-wool.png' },
    ],
    machines: [
      { nameKey: 'study_machine_sewing', descKey: 'study_machine_sewing_desc', image: '/images/study/alpha/alpha-wix-7.webp' },
      { nameKey: 'study_machine_cutting', descKey: 'study_machine_cutting_desc', image: '/images/study/alpha/alpha-asasa.webp' },
      { nameKey: 'study_machine_embroidery', descKey: 'study_machine_embroidery_desc', image: '/images/study/alpha/alpha-wix-1.webp' },
      { nameKey: 'study_machine_printing', descKey: 'study_machine_printing_desc', image: '/images/study/alpha/alpha-wix-10.webp' },
      { nameKey: 'study_machine_finishing', descKey: 'study_machine_finishing_desc', image: '/images/study/alpha/alpha-wix-8-large.webp' },
      { nameKey: 'study_machine_packaging', descKey: 'study_machine_packaging_desc', image: '/images/study/alpha/alpha-download.jpg' },
    ],
    manufacturingStagesImages: {
      receiving: '/images/study/alpha/alpha-images.jpg',
      quality_check: '/images/study/alpha/alpha-wix-9-large.webp',
      cutting: '/images/study/alpha/alpha-asasa.webp',
      sewing: '/images/study/alpha/alpha-wix-4-large.webp',
      printing: '/images/study/alpha/alpha-wix-1.webp',
      finishing: '/images/study/alpha/alpha-wix-8-large.webp',
      packaging: '/images/study/alpha/alpha-download.jpg',
      shipping: '/images/study/alpha/alpha-homeslider.jpg',
    },
    qualityImages: {
      quality_control: '/images/study/alpha/alpha-wix-9-large.webp',
      quality_inspection: '/images/study/alpha/alpha-wix-10.webp',
      quality_testing: '/images/study/alpha/alpha-wix-4-large.webp',
      quality_assurance: '/images/study/alpha/alpha-homeslider.jpg',
    },
    packagingImages: {
      packaging: '/images/study/alpha/alpha-download.jpg',
      storage: '/images/study/alpha/alpha-wix-8-large.webp',
      shipping_process: '/images/study/alpha/alpha-homeslider.jpg',
      export: '/images/study/alpha/alpha-hero-cover.jpg',
      warehouses: '/images/study/alpha/alpha-wix-1.webp',
    },
    socialMedia: {
      linkedin: 'https://eg.linkedin.com/company/alpha-omega-egypt',
      facebook: 'https://www.facebook.com/alphaomegaegypt/?locale=ar_AR',
    },
  },
  {
    slug: 'jade-textile',
    name: 'Jade Textile Ismailia',
    nameAr: 'Jade Textile Ismailia',
    shortDescription: 'Egypt\'s No.1 ready-made garment exporter for four consecutive years. Part of the Yeşim Group, operating 3 state-of-the-art facilities across Ismailia, Alexandria, and Cairo with 13,000+ employees and $220M+ annual exports.',
    shortDescriptionAr: 'المصدّر رقم 1 للملابس الجاهزة في مصر لأربع سنوات متتالية. جزء من مجموعة يشيم، تعمل بـ 3 مرافق متطورة في الإسماعيلية والإسكندرية والقاهرة مع أكثر من 13,000 موظف وصادرات تتجاوز 220 مليون دولار سنويًا.',
    logo: '/images/suppliers/supplier4.png',
    heroImage: '/images/study/jade/jade-hero-aerial.jpg',
    factoryImage: '/images/study/jade/jade-workers-production.jpg',
    location: 'Public Free Zone, El-Mostakbal Industrial Area, Ismailia, Egypt',
    locationAr: 'المنطقة الحرة العامة، المنطقة الصناعية المستقبل، الإسماعيلية، مصر',
    foundedYear: '2008',
    industry: 'Garment Manufacturing - Vertically Integrated Export',
    industryAr: 'تصنيع الملابس - تصدير متكامل رأسيًا',
    supplyDuration: '10-18 days',
    supplyDurationAr: '10-18 يوم',
    rating: 4.6,
    workingHours: 'Sunday - Thursday: 7:30 AM - 5:30 PM | Friday & Saturday: Closed',
    workingHoursAr: 'الأحد - الخميس: 7:30 ص - 5:30 م | الجمعة والسبت: مغلق',
    employeeCount: '13,000+',
    productionCapacity: '92 million units/year',
    productionCapacityAr: '92 مليون وحدة/سنة',
    isExport: true,
    phone: '+20 64 3488408',
    about: {
      history: 'Jade Textile was established in 2008 as part of the Yeşim Group, one of the largest garment manufacturers in the region founded by Şükrü Şankaya. Starting with a single facility in the Ismailia Public Free Zone on 200 acres, the company expanded rapidly by adding factories in Borg El Arab (Alexandria) and the 10th of Ramadan City (Cairo). By 2019, Jade Textile became Egypt\'s largest ready-to-wear apparel exporter — a position it has maintained for four consecutive years. Today, the company employs over 13,000 people across three locations and continues to grow through strategic partnerships with leading global brands.',
      historyAr: 'تأسست Jade Textile في عام 2008 كجزء من مجموعة يشيم، واحدة من أكبر مصنعي الملابس في المنطقة التي أسسها شكري شانكايا. بدأت بمنشأة واحدة في المنطقة الحرة العامة بالإسماعيلية على مساحة 200 فدان، وتوسعت الشركة بسرعة بإضافة مصانع في برج العرب (الإسكندرية) ومدينة العاشر من رمضان (القاهرة). بحلول عام 2019، أصبحت Jade Textile أكبر مصدر للملابس الجاهزة في مصر — وهو موقع حافظت عليه لأربع سنوات متتالية. اليوم، توظف الشركة أكثر من 13,000 شخص عبر ثلاث مواقع وتستمر في النمو من خلال شراكات استراتيجية مع العلامات التجارية العالمية الرائدة.',
      specialization: 'Vertically integrated garment manufacturing: Knitting (420K units/day), Dyeing (420K yards/day), All-over Printing (368K units/day), Embroidery, Cutting, Sewing, and Ready-Made Garment Production for international fashion and sportswear brands',
      specializationAr: 'تصنيع ملابس متكامل رأسيًا: حياكة (420 ألف وحدة/يوم)، صباغة (420 ألف ياردة/يوم)، طباعة شاملة (368 ألف وحدة/يوم)، تطريز، قص، خياطة، وإنتاج ملابس جاهزة للعلامات التجارية الدولية للأزياء والملابس الرياضية',
      markets: 'Global exports to Europe, North America, and Asia — $220M+ annual exports. Major clients include top international fashion and sportswear brands. Part of the Yeşim Group global network spanning Turkey and Egypt.',
      marketsAr: 'صادرات عالمية إلى أوروبا وأمريكا الشمالية وآسيا — أكثر من 220 مليون دولار صادرات سنوية. يشمل العملاء كبرى العلامات التجارية الدولية للأزياء والملابس الرياضية. جزء من شبكة مجموعة يشيم العالمية الممتدة في تركيا ومصر.',
      productionLines: '3 production facilities across Egypt with a total investment of $350M. The Ismailia factory operates on 200 acres with dozens of production lines featuring advanced automation. Capabilities include 420K units/day knitting, 420K yards/day dyeing, 368K units/day all-over printing, and 92M units/year ready-made garment production.',
      productionLinesAr: '3 منشآت إنتاج في مصر باستثمار إجمالي قدره 350 مليون دولار. يعمل مصنع الإسماعيلية على 200 فدان بعشرات خطوط الإنتاج مع أتمتة متقدمة. تشمل القدرات: حياكة 420 ألف وحدة/يوم، صباغة 420 ألف ياردة/يوم، طباعة شاملة 368 ألف وحدة/يوم، وإنتاج 92 مليون وحدة ملابس جاهزة/سنة.',
      profile: 'Jade Textile is a vertically integrated garment manufacturing powerhouse and Egypt\'s No.1 ready-made garment exporter. Guided by the "People First" philosophy established by founder Şükrü Şankaya, the company combines cutting-edge technology with a deep commitment to sustainability and worker welfare. Jade Textile operates the complete production chain — from knitting and dyeing to printing, embroidery, and ready-made garment production — serving the world\'s leading fashion and sportswear brands. The company invests in renewable energy (solar panels), water efficiency, and carbon footprint reduction at every production stage, while pioneering women\'s empowerment programs and earning the 2025 Gender Equality Seal.',
      profileAr: 'Jade Textile هي قوة تصنيع ملابس متكاملة رأسيًا والمصدّر رقم 1 للملابس الجاهزة في مصر. مسترشدة بفلسفة "الأولوية للإنسان" التي أسسها المؤسس شكري شانكايا، تجمع الشركة بين التكنولوجيا المتطورة والالتزام العميق بالاستدامة ورفاهية العمال. تعمل Jade Textile بسلسلة الإنتاج الكاملة — من الحياكة والصباغة إلى الطباعة والتطريز وإنتاج الملابس الجاهزة — لخدمة أبرز العلامات التجارية العالمية للأزياء والملابس الرياضية. تستثمر الشركة في الطاقة المتجددة (ألواح شمسية)، كفاءة المياه، وتقليل البصمة الكربونية في كل مرحلة إنتاج، مع ريادة برامج تمكين المرأة والحصول على ختم المساواة بين الجنسين 2025.',
    },
    rawMaterials: [
      { name: 'Cotton', nameAr: 'قطن', description: 'Premium organic and conventional cotton for knitwear and t-shirts, including GOTS-certified options for international brands', descriptionAr: 'قطن عضوي وتقليدي فاخر للتريكو والتيشرتات، بما في ذلك خيارات معتمدة من GOTS للعلامات التجارية الدولية', image: '/images/study/material-cotton.png' },
      { name: 'Polyester', nameAr: 'بوليستر', description: 'Technical polyester fabrics for sportswear and performance wear with advanced moisture management and quick-dry properties', descriptionAr: 'أقمشة بوليستر تقنية للملابس الرياضية وملابس الأداء مع خصائص متقدمة لإدارة الرطوبة والتجفيف السريع', image: '/images/study/material-polyester.png' },
      { name: 'Viscose & Blends', nameAr: 'فيزكوز وخامات مختلطة', description: 'Sustainable viscose and blended fabrics for premium fashion garments, supporting eco-friendly production practices', descriptionAr: 'أقمشة فيزكوز مستدامة ومختلطة لملابس الأزياء الفاخرة، تدعم ممارسات الإنتاج الصديقة للبيئة', image: '/images/study/material-linen.png' },
      { name: 'Linen', nameAr: 'كتان', description: 'Sustainable linen fabrics for eco-friendly fashion garments and premium summer collections with natural texture and breathability', descriptionAr: 'أقمشة كتان مستدامة لملابس الأزياء الصديقة للبيئة ومجموعات الصيف الفاخرة بقوام طبيعي وتنفيس', image: '/images/study/material-linen.png' },
      { name: 'Silk', nameAr: 'حرير', description: 'Premium silk and silk-blend fabrics for luxury fashion brands, offering exceptional drape, sheen, and comfort', descriptionAr: 'أقمشة حرير وخامات حرير مختلطة فاخرة للعلامات التجارية للأزياء الفاخرة، بتدلي ولمعان وراحة استثنائية', image: '/images/study/material-silk.png' },
      { name: 'Wool', nameAr: 'صوف', description: 'High-quality wool fabrics for winter fashion collections and premium outerwear with natural insulation and elegance', descriptionAr: 'أقمشة صوف عالية الجودة لمجموعات أزياء الشتاء والملابس الخارجية الفاخرة بعزل طبيعي وأناقة', image: '/images/study/material-wool.png' },
    ],
    machines: [
      { nameKey: 'study_machine_sewing', descKey: 'study_machine_sewing_desc', image: '/images/study/jade/jade-sewing.jpg' },
      { nameKey: 'study_machine_cutting', descKey: 'study_machine_cutting_desc', image: '/images/study/jade/jade-cutting.jpg' },
      { nameKey: 'study_machine_embroidery', descKey: 'study_machine_embroidery_desc', image: '/images/study/jade/jade-embroidery.jpg' },
      { nameKey: 'study_machine_printing', descKey: 'study_machine_printing_desc', image: '/images/study/jade/jade-printing.jpg' },
      { nameKey: 'study_machine_finishing', descKey: 'study_machine_finishing_desc', image: '/images/study/jade/jade-finishing.jpg' },
      { nameKey: 'study_machine_packaging', descKey: 'study_machine_packaging_desc', image: '/images/study/jade/jade-factory-exterior.jpg' },
    ],
    manufacturingStagesImages: {
      receiving: '/images/study/jade/jade-hero-aerial.jpg',
      quality_check: '/images/study/jade/jade-quality-inspection.jpg',
      cutting: '/images/study/jade/jade-cutting.jpg',
      sewing: '/images/study/jade/jade-workers-production.jpg',
      printing: '/images/study/jade/jade-printing.jpg',
      finishing: '/images/study/jade/jade-finishing.jpg',
      packaging: '/images/study/jade/jade-factory-exterior.jpg',
      shipping: '/images/study/jade/jade-hero-aerial.jpg',
    },
    qualityImages: {
      quality_control: '/images/study/jade/jade-quality-inspection.jpg',
      quality_inspection: '/images/study/jade/jade-quality-inspection.jpg',
      quality_testing: '/images/study/jade/jade-workers-production.jpg',
      quality_assurance: '/images/study/jade/jade-event-medical.jpg',
    },
    packagingImages: {
      packaging: '/images/study/jade/jade-finishing.jpg',
      storage: '/images/study/jade/jade-factory-exterior.jpg',
      shipping_process: '/images/study/jade/jade-hero-aerial.jpg',
      export: '/images/study/jade/jade-hero-aerial.jpg',
      warehouses: '/images/study/jade/jade-factory-exterior.jpg',
    },
    socialMedia: {
      website: 'https://jade-textile.com/',
      linkedin: 'https://eg.linkedin.com/company/jade-textile',
      facebook: 'https://www.facebook.com/JadetextileEG/',
    },
  },
  {
    slug: 'garment-eg',
    name: 'GARMENT EG',
    nameAr: 'GARMENT EG',
    shortDescription: 'We lead the jeans industry in Egypt. A full-scale denim production factory with 30+ years of expertise, manufacturing all kinds of ready-made garments for export — proudly made in Egypt with transparency, tailored craftsmanship, and reliability.',
    shortDescriptionAr: 'نقود صناعة الجينز في مصر. مصنع إنتاج جينز متكامل بخبرة تتجاوز 30 عامًا، نصنّع جميع أنواع الملابس الجاهزة للتصدير — صنعت بفخر في مصر بالشفافية والحرفية المصممة والموثوقية.',
    logo: '/images/suppliers/supplier5.png',
    heroImage: '/images/study/garment/garment-hero-factory.jpg',
    factoryImage: '/images/study/garment/garment-production-line.jpg',
    location: 'XIIID - A1, 10th of Ramadan City, Sharqia 44629, Egypt',
    locationAr: 'XIIID - A1، أول العاشر من رمضان، محافظة الشرقية 44629، مصر',
    foundedYear: '1993',
    industry: 'Denim Manufacturing - Jeans & Ready-Made Garments',
    industryAr: 'تصنيع الجينز - جينز وملابس جاهزة',
    supplyDuration: '18-25 days',
    supplyDurationAr: '18-25 يوم',
    rating: 4.8,
    employeeCount: '350+',
    productionCapacity: '200,000 pieces/month',
    productionCapacityAr: '200,000 قطعة/شهر',
    isExport: true,
    phone: '011 43801444',
    workingHours: 'Saturday - Thursday: 8:00 AM - 5:00 PM | Friday: Closed',
    workingHoursAr: 'السبت - الخميس: 8:00 ص - 5:00 م | الجمعة: مغلق',
    about: {
      history: 'GARMENT EG\'s story begins with a vision to create garments that stand out in terms of craftsmanship, design, and innovation. The company embarked on this journey more than 30 years ago, driven by a deep-rooted love for jeans and an unwavering commitment to customer satisfaction. Over the years, GARMENT EG has evolved into a trusted factory that is synonymous with quality, reliability, and trendsetting fashion. Located in the 10th of Ramadan City industrial zone, the factory manufactures all kinds of ready-made garments and exports them worldwide.',
      historyAr: 'تبدأ قصة GARMENT EG برؤية لإنشاء ملابس تتميز من حيث الحرفية والتصميم والابتكار. انطلقت الشركة في هذه الرحلة منذ أكثر من 30 عامًا، بدافع حب عميق للجينز والتزام راسخ برضا العملاء. على مر السنين، تطورت GARMENT EG إلى مصنع موثوق يرادف الجودة والموثوقية والأزياء الرائدة. يقع المصنع في المنطقة الصناعية بمدينة العاشر من رمضان، ويصنّع جميع أنواع الملابس الجاهزة ويصدّرها عالميًا.',
      specialization: 'Denim Manufacturing, Custom Jeans Production, Denim Washing & Finishing, Pocket & Zipper Installation, Quality Inspection, and All Kinds of Ready-Made Garments for Export',
      specializationAr: 'تصنيع الجينز، إنتاج جينز مخصص، غسيل وتشطيب الجينز، تركيب الجيوب والسوست، الفحص والجودة، وجميع أنواع الملابس الجاهزة للتصدير',
      markets: 'Global exports to European Union, North America, and regional Middle East markets. Seamless shipping worldwide with trusted logistics partners',
      marketsAr: 'صادرات عالمية إلى الاتحاد الأوروبي وأمريكا الشمالية وأسواق الشرق الأوسط الإقليمية. شحن سلس عالميًا مع شركاء لوجستيين موثوقين',
      productionLines: 'Specialized denim production lines covering the complete manufacturing process: fabric receiving & inspection, precision cutting, industrial sewing, pocket & zipper installation, denim washing & distressing, finishing & pressing, final quality inspection, and packaging & shipping',
      productionLinesAr: 'خطوط إنتاج جينز متخصصة تغطي عملية التصنيع الكاملة: استقبال وفحص الأقمشة، القص الدقيق، الخياطة الصناعية، تركيب الجيوب والسوست، غسيل وتشطيب الجينز، الكي والتشطيب، فحص الجودة النهائي، والتغليف والشحن',
      profile: 'GARMENT EG leads the jeans industry in Egypt with a commitment to quality craftsmanship. Each pair of jeans that leaves the factory is a testament to the company\'s unwavering dedication — every stitch, seam, and detail is meticulously crafted to perfection by skilled artisans and designers. The company carefully selects denim that offers both comfort and durability, providing full-scale denim production solutions that empower brands with transparency, tailored craftsmanship, and reliability. With efficient logistics and trusted shipping partners, GARMENT EG delivers premium jeans products worldwide.',
      profileAr: 'تقود GARMENT EG صناعة الجينز في مصر بالتزام بحرفية الجودة. كل قطعة جينز تغادر المصنع هي شهادة على تفاني الشركة — كل غرزة وخياطة وتفصيل مصنوع بدقة متناهية بواسطة حرفيين ومصممين مهرة. تختار الشركة بعناية أقمشة الجينز التي توفر الراحة والمتانة، وتقدم حلول إنتاج جينز متكاملة تمكّن العلامات التجارية بالشفافية والحرفية والموثوقية. مع لوجستيات فعالة وشركاء شحن موثوقين، تورد GARMENT EG منتجات جينز متميزة حول العالم.',
    },
    rawMaterials: [
      { name: 'Denim', nameAr: 'دينم', description: 'Premium selvedge and standard denim fabrics carefully selected for comfort and durability, in various weights and washes from leading mills', descriptionAr: 'أقمشة دينم سيلفيدج ومعيارية مختارة بعناية للراحة والمتانة، بأوزان وغسلات متنوعة من مصانع رائدة', image: '/images/study/material-denim.png' },
      { name: 'Cotton', nameAr: 'قطن', description: 'High-quality cotton for casual wear, t-shirts, and uniform manufacturing alongside denim production', descriptionAr: 'قطن عالي الجودة للملابس الكاجوال والتيشرتات وتصنيع اليونيفورم إلى جانب إنتاج الجينز', image: '/images/study/material-cotton.png' },
      { name: 'Polyester Blends', nameAr: 'خامات بوليستر مختلطة', description: 'Polyester and cotton-poly blends for structured denim garments, stretch denim, and performance wear', descriptionAr: 'بوليستر وخامات قطن-بوليستر مختلطة لملابس الجينز الهيكلية والجينز المطاطي وملابس الأداء', image: '/images/study/material-polyester.png' },
      { name: 'Linen', nameAr: 'كتان', description: 'Premium linen and linen-cotton blends for lightweight summer garments and casual shirts alongside denim production lines', descriptionAr: 'كتان فاخر وخامات كتان-قطن مختلطة لملابس صيفية خفيفة وقمصان كاجوال إلى جانب خطوط إنتاج الجينز', image: '/images/study/material-linen.png' },
      { name: 'Silk', nameAr: 'حرير', description: 'Silk-blend fabrics for premium fashion denim and luxury casual wear with enhanced softness and subtle sheen', descriptionAr: 'أقمشة حرير مختلطة لجينز أزياء فاخر وملابس كاجوال فاخرة بنعومة محسنة ولمعان خفيف', image: '/images/study/material-silk.png' },
      { name: 'Wool', nameAr: 'صوف', description: 'Wool and wool-denim blends for winter denim collections and structured outerwear with warmth and durability', descriptionAr: 'صوف وخامات صوف-دينم مختلطة لمجموعات جينز الشتاء والملابس الخارجية الهيكلية بالدفء والمتانة', image: '/images/study/material-wool.png' },
    ],
    machines: [
      { nameKey: 'study_machine_sewing', descKey: 'study_machine_sewing_desc', image: '/images/study/garment/garment-sewing-floor.jpg' },
      { nameKey: 'study_machine_cutting', descKey: 'study_machine_cutting_desc', image: '/images/study/garment/garment-machines.jpg' },
      { nameKey: 'study_machine_embroidery', descKey: 'study_machine_embroidery_desc', image: '/images/study/garment/garment-denim-quality.jpg' },
      { nameKey: 'study_machine_printing', descKey: 'study_machine_printing_desc', image: '/images/study/garment/garment-production-line.jpg' },
      { nameKey: 'study_machine_finishing', descKey: 'study_machine_finishing_desc', image: '/images/study/garment/garment-quality-inspection.jpg' },
      { nameKey: 'study_machine_packaging', descKey: 'study_machine_packaging_desc', image: '/images/study/garment/garment-packaging.jpg' },
    ],
    manufacturingStagesImages: {
      receiving: '/images/study/garment/garment-factory-exterior.jpg',
      quality_check: '/images/study/garment/garment-quality-inspection.jpg',
      cutting: '/images/study/garment/garment-machines.jpg',
      sewing: '/images/study/garment/garment-sewing-floor.jpg',
      printing: '/images/study/garment/garment-production-line.jpg',
      finishing: '/images/study/garment/garment-denim-quality.jpg',
      packaging: '/images/study/garment/garment-packaging.jpg',
      shipping: '/images/study/garment/garment-factory-exterior.jpg',
    },
    qualityImages: {
      quality_control: '/images/study/garment/garment-quality-inspection.jpg',
      quality_inspection: '/images/study/garment/garment-denim-quality.jpg',
      quality_testing: '/images/study/garment/garment-workers.jpg',
      quality_assurance: '/images/study/garment/garment-jeans-detail.jpg',
    },
    packagingImages: {
      packaging: '/images/study/garment/garment-packaging.jpg',
      storage: '/images/study/garment/garment-factory-exterior.jpg',
      shipping_process: '/images/study/garment/garment-hero-factory.jpg',
      export: '/images/study/garment/garment-hero-factory.jpg',
      warehouses: '/images/study/garment/garment-factory-exterior.jpg',
    },
    socialMedia: {
      website: 'https://garment-eg.com/',
      facebook: 'https://www.facebook.com/garment.premium.eg/',
      linkedin: 'https://eg.linkedin.com/company/the-garments-group',
      instagram: 'https://www.instagram.com/garment_premium/',
    },
  },
  {
    slug: 'rubyred',
    name: 'Rubyred Garment Manufacturing S.A.E',
    nameAr: 'Rubyred Garment Manufacturing S.A.E',
    shortDescription: 'Part of Taha Group, one of the latest state-of-the-art garment manufacturing facilities in Egypt. Specializing in sportswear, jerseywear, and activewear with approximately 30 production lines and over 1,500 workers, manufacturing for international brands across Europe and North America.',
    shortDescriptionAr: 'جزء من مجموعة طه، واحدة من أحدث مرافق تصنيع الملابس المتطورة في مصر. متخصصة في الملابس الرياضية والجيرسي وير وملابس الأنشطة مع حوالي 30 خط إنتاج وأكثر من 1,500 عامل، تصنّع للعلامات التجارية الدولية في أوروبا وأمريكا الشمالية.',
    logo: '/images/suppliers/supplier6.png',
    heroImage: '/images/study/rubyred/rubyred-hero-factory.jpg',
    factoryImage: '/images/study/rubyred/rubyred-production-line.jpg',
    location: '4th Industrial Zone, Block 14, Plots 1,2,13,14, Borg El Arab, Alexandria Governorate, Egypt',
    locationAr: 'المنطقة الصناعية الرابعة، بلوك 14، قطع 1،2،13،14، برج العرب، محافظة الإسكندرية، مصر',
    foundedYear: '2006',
    industry: 'Garment Manufacturing - Sportswear & Jerseywear',
    industryAr: 'تصنيع الملابس - ملابس رياضية وجيرسي وير',
    supplyDuration: '12-20 days',
    supplyDurationAr: '12-20 يوم',
    rating: 4.2,
    employeeCount: '1,500+',
    productionCapacity: '600,000 pieces/month',
    productionCapacityAr: '600,000 قطعة/شهر',
    isExport: true,
    phone: '+2034598591, +2034598592',
    email: 'info@rubyredgarment.com',
    workingHours: 'Sunday - Thursday: 7:00 AM - 5:00 PM | Friday & Saturday: Closed',
    workingHoursAr: 'الأحد - الخميس: 7:00 ص - 5:00 م | الجمعة والسبت: مغلق',
    about: {
      history: 'Rubyred Garment Manufacturing S.A.E was established in 2006 as part of the Taha Group investment in Borg El Arab, Alexandria, Egypt. Taha Group is a major industrial conglomerate with diverse manufacturing operations across the textile and garment sector. Rubyred was built as one of the most advanced garment manufacturing facilities in the country, initially specializing in jerseywear and leisurewear. Over the years, the factory expanded its capabilities to include full sportswear production — from fabric cutting and embroidery to printing, sewing, and finishing — serving prominent international brands across Europe and North America. Today, Rubyred operates approximately 30 production lines with over 1,500 skilled workers, making it one of the largest sportswear manufacturers in Egypt.',
      historyAr: 'تأسست شركة Rubyred Garment Manufacturing S.A.E في عام 2006 كجزء من استثمارات مجموعة طه في برج العرب، الإسكندرية، مصر. مجموعة طه هي تكتل صناعي رئيسي بعمليات تصنيع متنوعة في قطاع المنسوجات والملابس. بُني مصنع Rubyred كواحد من أكثر مرافق تصنيع الملابس تطورًا في البلاد، متخصصًا مبدئيًا في الجيرسي وير وملابس الترفيه. على مر السنين، وسّع المصنع قدراته ليشمل الإنتاج الكامل للملابس الرياضية — من قص الأقمشة والتطريز إلى الطباعة والخياطة والتشطيب — لخدمة علامات تجارية دولية بارزة في أوروبا وأمريكا الشمالية. اليوم، تعمل Rubyred بحوالي 30 خط إنتاج مع أكثر من 1,500 عامل ماهر، مما يجعلها واحدة من أكبر مصنعي الملابس الرياضية في مصر.',
      specialization: 'Sportswear, Jerseywear, Gym Wear, Activewear, Leisurewear, Dry Fit Garments, Technical Athletic Apparel, Track Suits, Compression Wear, and Performance Sportswear for international brands',
      specializationAr: 'ملابس رياضية، جيرسي وير، ملابس جيم، ملابس الأنشطة، ملابس الترفيه، ملابس دراي فیت، ملابس رياضية تقنية، طقم تريك، ملابس ضاغطة، وملابس رياضية عالية الأداء للعلامات التجارية الدولية',
      markets: 'Europe (Germany, UK, France, Netherlands), North America (USA, Canada), and international markets through Taha Group\'s global network. Strong partnerships with leading sportswear and activewear brands worldwide.',
      marketsAr: 'أوروبا (ألمانيا، بريطانيا، فرنسا، هولندا)، أمريكا الشمالية (الولايات المتحدة، كندا)، والأسواق الدولية عبر شبكة مجموعة طه العالمية. شراكات قوية مع كبرى العلامات التجارية للملابس الرياضية وملابس الأنشطة حول العالم.',
      productionLines: 'Approximately 30 production lines across the Borg El Arab facility, including specialized lines for sportswear cutting, industrial sewing, embroidery, screen and digital printing, finishing, and packaging. The factory is equipped with state-of-the-art machinery for dry-fit fabric processing and performance garment manufacturing.',
      productionLinesAr: 'حوالي 30 خط إنتاج عبر منشأة برج العرب، تشمل خطوط متخصصة لقص الملابس الرياضية والخياطة الصناعية والتطريز والطباعة الشاشية والرقمية والتشطيب والتغليف. المصنع مجهز بأحدث الآلات لمعالجة أقمشة الدراي فیت وتصنيع الملابس عالية الأداء.',
      profile: 'Rubyred Garment Manufacturing S.A.E is recognized as one of the most advanced garment manufacturing facilities in Egypt. Part of the Taha Group industrial conglomerate, the company operates from a modern facility in Borg El Arab, Alexandria, specializing in sportswear, jerseywear, and activewear production for international brands. The factory combines cutting-edge automation with skilled craftsmanship, offering comprehensive in-house capabilities spanning fabric cutting, embroidery, screen and digital printing, industrial sewing, finishing, and packaging. With approximately 30 production lines and over 1,500 workers, Rubyred delivers high-quality sportswear and performance garments to markets across Europe and North America, maintaining the rigorous quality standards that global sportswear brands demand.',
      profileAr: 'Rubyred Garment Manufacturing S.A.E معروفة كواحدة من أكثر مرافق تصنيع الملابس تطورًا في مصر. كجزء من التكتل الصناعي مجموعة طه، تعمل الشركة من منشأة حديثة في برج العرب، الإسكندرية، متخصصة في إنتاج الملابس الرياضية والجيرسي وير وملابس الأنشطة للعلامات التجارية الدولية. يجمع المصنع بين الأتمتة المتطورة والحرفية الماهرة، ويقدم قدرات داخلية شاملة تمتد عبر قص الأقمشة والتطريز والطباعة الشاشية والرقمية والخياطة الصناعية والتشطيب والتغليف. مع حوالي 30 خط إنتاج وأكثر من 1,500 عامل، تورد Rubyred ملابس رياضية وعالية الأداء عالية الجودة لأسواق أوروبا وأمريكا الشمالية، مع الحفاظ على معايير الجودة الصارمة التي تتطلبها العلامات التجارية العالمية للملابس الرياضية.',
    },
    rawMaterials: [
      { name: 'Dry Fit', nameAr: 'درای فیت', description: 'Advanced moisture-wicking technical fabrics for sportswear and activewear with quick-dry properties, ideal for high-intensity training and performance garments', descriptionAr: 'أقمشة تقنية متقدمة لإزالة الرطوبة للملابس الرياضية وملابس الأنشطة بخصائص التجفيف السريع، مثالية للتمارين عالية الكثافة وملابس الأداء', image: '/images/study/material-dryfit.png' },
      { name: 'Polyester', nameAr: 'بوليستر', description: 'High-performance polyester fabrics for athletic wear, jerseys, and performance sportswear with superior durability and moisture management', descriptionAr: 'أقمشة بوليستر عالية الأداء للملابس الرياضية والجيرسي والملابس الرياضية عالية الأداء بمتانة فائقة وإدارة رطوبة متفوقة', image: '/images/study/material-polyester.png' },
      { name: 'Cotton', nameAr: 'قطن', description: 'Premium cotton for casual leisurewear and lifestyle garments with comfort focus, used in leisure and casual sportswear lines', descriptionAr: 'قطن فاخر لملابس الترفيه الكاجوال وملابس الحياة بتركيز على الراحة، يُستخدم في خطوط ملابس الترفيه والملابس الرياضية الكاجوال', image: '/images/study/material-cotton.png' },
      { name: 'Linen', nameAr: 'كتان', description: 'Lightweight linen fabrics for summer activewear and leisure garments with natural cooling and moisture management', descriptionAr: 'أقمشة كتان خفيفة لملابس الأنشطة الصيفية وملابس الترفيه بتبريد طبيعي وإدارة الرطوبة', image: '/images/study/material-linen.png' },
      { name: 'Silk', nameAr: 'حرير', description: 'Silk-performance blends for premium athletic wear and luxury sportswear with natural thermoregulation and softness', descriptionAr: 'خامات حرير-أداء مختلطة لملابس رياضية فاخرة وملابس رياضية فاخرة بتنظيم حرارة طبيعي ونعومة', image: '/images/study/material-silk.png' },
      { name: 'Wool', nameAr: 'صوف', description: 'Merino wool fabrics for winter sportswear and base layers with natural odor resistance and temperature regulation', descriptionAr: 'أقمشة صوف ميرينو لملابس رياضية شتوية وطبقات أساسية بمقاومة روائح طبيعية وتنظيم حرارة', image: '/images/study/material-wool.png' },
    ],
    machines: [
      { nameKey: 'study_machine_sewing', descKey: 'study_machine_sewing_desc', image: '/images/study/rubyred/rubyred-sewing-floor.jpg' },
      { nameKey: 'study_machine_cutting', descKey: 'study_machine_cutting_desc', image: '/images/study/rubyred/rubyred-cutting.jpg' },
      { nameKey: 'study_machine_embroidery', descKey: 'study_machine_embroidery_desc', image: '/images/study/rubyred/rubyred-embroidery.jpg' },
      { nameKey: 'study_machine_printing', descKey: 'study_machine_printing_desc', image: '/images/study/rubyred/rubyred-workers-production.webp' },
      { nameKey: 'study_machine_finishing', descKey: 'study_machine_finishing_desc', image: '/images/study/rubyred/rubyred-finishing.jpg' },
      { nameKey: 'study_machine_packaging', descKey: 'study_machine_packaging_desc', image: '/images/study/rubyred/rubyred-packaging.jpg' },
    ],
    manufacturingStagesImages: {
      receiving: '/images/study/rubyred/rubyred-factory-exterior.png',
      quality_check: '/images/study/rubyred/rubyred-quality-inspection.jpg',
      cutting: '/images/study/rubyred/rubyred-cutting.jpg',
      sewing: '/images/study/rubyred/rubyred-sewing-floor.jpg',
      printing: '/images/study/rubyred/rubyred-embroidery.jpg',
      finishing: '/images/study/rubyred/rubyred-finishing.jpg',
      packaging: '/images/study/rubyred/rubyred-packaging.jpg',
      shipping: '/images/study/rubyred/rubyred-factory-exterior.png',
    },
    qualityImages: {
      quality_control: '/images/study/rubyred/rubyred-quality-inspection.jpg',
      quality_inspection: '/images/study/rubyred/rubyred-workers-production.webp',
      quality_testing: '/images/study/rubyred/rubyred-production-line.jpg',
      quality_assurance: '/images/study/rubyred/rubyred-sewing-floor.jpg',
    },
    packagingImages: {
      packaging: '/images/study/rubyred/rubyred-packaging.jpg',
      storage: '/images/study/rubyred/rubyred-factory-exterior.png',
      shipping_process: '/images/study/rubyred/rubyred-hero-factory.jpg',
      export: '/images/study/rubyred/rubyred-production-line.jpg',
      warehouses: '/images/study/rubyred/rubyred-factory-exterior.png',
    },
    socialMedia: {
      website: 'https://www.tahagroup.com/rubyred-garment/',
      facebook: 'https://www.facebook.com/RUBYREDGARMENTSAE/?locale=ar_AR',
      linkedin: 'https://eg.linkedin.com/company/rubyred-garment-manufacturing-s-a-e',
    },
  },
  {
    slug: 'misr-spinning',
    name: 'Misr Spinning & Weaving Company',
    nameAr: 'شركة مصر للغزل والنسيج',
    shortDescription: 'Egypt\'s largest and most historic textile company, founded by Talaat Harb in 1927 in El-Mahalla El-Kubra. Employing over 25,000 workers across 600 feddans, this state-owned enterprise operates the complete textile value chain — from cotton ginning to ready-made garments — and now features the world\'s largest spinning mill with 182,784 spindles.',
    shortDescriptionAr: 'أكبر وأعرق شركة منسوجات في مصر، أسسها طلعت حرب عام 1927 في المحلة الكبرى. توظف أكثر من 25,000 عامل على مساحة 600 فدان، وتعمل بسلسلة القيمة النسيجية الكاملة — من حلج القطن إلى الملابس الجاهزة — وتضم الآن أكبر مغزل في العالم بـ 182,784 مغزل.',
    logo: '/images/suppliers/supplier1.png',
    heroImage: '/images/study/misr/misr-hero-factory.jpg',
    factoryImage: '/images/study/misr/misr-finished-products.jpg',
    location: 'Talat Harb Street, El-Mahalla El-Kubra, Gharbia, Egypt',
    locationAr: 'شارع طلعت حرب، المحلة الكبرى، الغربية، مصر',
    foundedYear: '1927',
    industry: 'Textile Manufacturing - Spinning, Weaving & Ready-Made Garments',
    industryAr: 'تصنيع المنسوجات - غزل ونسيج وملابس جاهزة',
    supplyDuration: '21-30 days',
    supplyDurationAr: '21-30 يوم',
    rating: 4.2,
    employeeCount: '25,000+',
    productionCapacity: '188,000 tons yarn + 198M meters fabric/year',
    productionCapacityAr: '188,000 طن غزل + 198 مليون متر قماش/سنة',
    isExport: true,
    phone: '0402229669',
    email: 'sales@misrmehalla.com',
    workingHours: '3 Shifts: 6:00 AM - 2:00 PM | 2:00 PM - 10:00 PM | 10:00 PM - 6:00 AM',
    workingHoursAr: '3 ورديات: 6:00 ص - 2:00 م | 2:00 م - 10:00 م | 10:00 م - 6:00 ص',
    about: {
      history: 'The Misr Spinning and Weaving Company was founded in May 1927 by the pioneering Egyptian industrialist Talaat Harb as part of Bank Misr\'s industrialization vision, originally named "Misr Helwan Spinning & Weaving Company". Located in El-Mahalla El-Kubra in the Nile Delta, approximately 80 km north of Cairo, the company grew to become the largest textile factory in Egypt and one of the largest in the world. In 1960, it was the first company nationalized by President Gamal Abdel Nasser. The company has a rich labor history — the 1947 strike led to the 8-hour workday in Egypt, and the 2006-2008 strikes sparked the April 6 Youth Movement. In December 2024, Egypt completed Phase 1 of the national textile development project, inaugurating the world\'s largest spinning mill (62,000 m², 182,784 spindles, 30 tons/day). Phase 2, featuring a new weaving complex with 552 looms and a dyeing facility with 125 machines, is nearing completion in 2025. The company is a state-owned enterprise held by the Holding Company for Cotton, Spinning, Weaving and Garments under the Ministry of Public Enterprise Sector.',
      historyAr: 'تأسست شركة مصر للغزل والنسيج في مايو 1927 على يد الصناعي المصري الرائد طلعت حرب كجزء من رؤية بنك مصر للتصنيع، وكان اسمها الأصلي "شركة مصر حلوان للغزل والنسيج". تقع في المحلة الكبرى بدلتا النيل على بعد حوالي 80 كم شمال القاهرة، ونمت الشركة لتصبح أكبر مصنع منسوجات في مصر وواحدًا من أكبر المصانع في العالم. في عام 1960، كانت أول شركة تُؤمم على يد الرئيس جمال عبد الناصر. للشركة تاريخ عمالي حافل — إضراب 1947 أدى إلى تحقيق يوم العمل 8 ساعات في مصر، وإضرابات 2006-2008 أشعلت حركة 6 أبريل. في ديسمبر 2024، أكملت مصر المرحلة الأولى من مشروع تطوير الوطني للنسيج، بافتتاح أكبر مغزل في العالم (62,000 م²، 182,784 مغزل، 30 طن/يوم). المرحلة الثانية، التي تضم مجمع نسيج جديد بـ 552 نول ومرحلة صباغة بـ 125 ماكينة، تقترب من الاكتمال في 2025. الشركة مملوكة للدولة وتابعة للشركة القابضة للقطن والغزل والنسيج والملابس تحت إشراف وزارة قطاع الأعمال العام.',
      specialization: 'Cotton Spinning (compact yarn NE 76, recycled yarn), Weaving (denim, cotton, woolen fabrics), Dyeing & Printing, Ready-Made Garments (since 1975), T-Shirts, Shirts, Home Textiles (bed linen, blankets, duvet covers), Terry Products (towels, bathrobes), and Medical Cotton',
      specializationAr: 'غزل القطن (غزل مضغوط NE 76، غزل معاد تدويره)، النسيج (دينم، قطن، صوف)، الصباغة والطباعة، الملابس الجاهزة (منذ 1975)، تيشرتات، قمصان، منسوجات منزلية (ملاءات، بطانيات، أغطية لحاف)، منتجات تيري (مناشف، روبات)، وقطن طبي',
      markets: 'Domestic Egyptian market (~70% of production) and international exports to Arab countries, EU, and Asia. Current export value ~$20M from spinning mills, targeting $120M after full operations. The national development project targets an additional $2.5 billion/year in textile exports.',
      marketsAr: 'السوق المصري المحلي (~70% من الإنتاج) والصادرات الدولية إلى الدول العربية والاتحاد الأوروبي وآسيا. قيمة الصادرات الحالية ~20 مليون دولار من مغازل الغزل، تستهدف 120 مليون دولار بعد التشغيل الكامل. يستهدف مشروع التطوير القومي 2.5 مليار دولار إضافية/سنة في صادرات المنسوجات.',
      productionLines: 'Vertically integrated production across 600 feddans (335 feddans production, 265 feddans social facilities). Phase 1 features the world\'s largest spinning mill (182,784 spindles, 30 tons/day) plus Spinning Mill 4 (71,808 spindles). Phase 2 adds a 40,000 m² weaving complex (552 looms: 144 Picanol + 48 Toyota airjet, 192+92 Itema rapier, 96 terry), a 36,800 m² dyeing complex (125 machines), and Spinning Mill 6 (52,000 spindles). Consumes ~1 million cantars of cotton annually (25% of Egypt\'s total).',
      productionLinesAr: 'إنتاج متكامل رأسيًا على 600 فدان (335 فدان إنتاج، 265 فدان مرافق اجتماعية). المرحلة الأولى تضم أكبر مغزل في العالم (182,784 مغزل، 30 طن/يوم) بالإضافة لمغزل 4 (71,808 مغزل). المرحلة الثانية تضيف مجمع نسيج 40,000 م² (552 نول: 144 بيكانول + 48 تويوتا، 192+92 إتيما، 96 تيري)، مجمع صباغة 36,800 م² (125 ماكينة)، ومغزل 6 (52,000 مغزل). تستهلك ~مليون قنطار قطن سنويًا (25% من إجمالي مصر).',
      profile: 'Misr Spinning and Weaving Company (غزل المحلة) is Egypt\'s most iconic textile enterprise, representing nearly a century of industrial heritage since 1927. The company operates the complete textile value chain from cotton ginning to finished garments across its massive 600-feddan complex. With the recent inauguration of the world\'s largest spinning mill (December 2024) as part of a 60 billion EGP national textile development project, the company is positioned for a transformative revival. Mill 4 has earned the Usterized Mill certification from Uster Technologies for quality excellence. The new machinery includes Rieter spinning systems, Picanol and Toyota airjet looms, and Itema rapier looms — combining rich legacy with cutting-edge technology to serve both domestic and international markets with a target of 188,000 tons of yarn and 198 million meters of fabric annually.',
      profileAr: 'شركة مصر للغزل والنسيج (غزل المحلة) هي المؤسسة النسيجية الأيقونية في مصر، تمثل ما يقرب من قرن من التراث الصناعي منذ 1927. تعمل الشركة بسلسلة القيمة النسيجية الكاملة من حلج القطن إلى الملابس الجاهزة عبر مجمعها الضخم البالغ 600 فدان. مع افتتاح أكبر مغزل في العالم (ديسمبر 2024) كجزء من مشروع التطوير القومي للنسيج بقيمة 60 مليار جنيه، الشركة مؤهلة لنهضة تحويلية. حصل مغزل 4 على شهادة Usterized Mill من Uster Technologies للتميز في الجودة. تشمل الآلات الجديدة أنظمة غزل Rieter، وأنوال بيكانول وتويوتا، وأنوال إتيما — تجمع بين الإرث الغني والتكنولوجيا المتطورة لخدمة الأسواق المحلية والدولية باستهداف 188,000 طن غزل و198 مليون متر قماش سنويًا.',
    },
    rawMaterials: [
      { name: 'Egyptian Cotton', nameAr: 'قطن مصري', description: 'The finest raw Egyptian cotton in the world — consumed at ~1 million cantars annually (25% of Egypt\'s total), processed from ginning through compact spinning to produce premium NE 76 count yarn for export', descriptionAr: 'أجود قطن مصري خام في العالم — يُستهلك بمليون قنطار سنويًا (25% من إجمالي مصر)، يُعالج من الحلج عبر الغزل المضغوط لإنتاج غزل NE 76 فاخر للتصدير', image: '/images/study/material-cotton.png' },
      { name: 'Linen', nameAr: 'كتان', description: 'Egyptian linen for premium home textiles, bed linen, blankets, and summer fashion garments with natural breathability and elegance', descriptionAr: 'كتان مصري للمنسوجات المنزلية الفاخرة والملاءات والبطانيات وملابس أزياء الصيف بتنفيس طبيعي وأناقة', image: '/images/study/material-linen.png' },
      { name: 'Polyester & Blends', nameAr: 'بوليستر وخامات مختلطة', description: 'Polyester and cotton-polyester blends for durable everyday garments, denim fabrics, uniform production, and recycled yarn from textile waste', descriptionAr: 'بوليستر وخامات قطن-بوليستر مختلطة للملابس اليومية المتينة وأقمشة الدينم وإنتاج اليونيفورم والغزل المعاد تدويره من مخلفات النسيج', image: '/images/study/material-polyester.png' },
      { name: 'Silk', nameAr: 'حرير', description: 'Premium silk and silk-cotton blends for luxury fashion fabrics and high-end home textiles with natural luster and exceptional drape', descriptionAr: 'حرير فاخر وخامات حرير-قطن مختلطة لأقمشة الأزياء الفاخرة والمنسوجات المنزلية الراقية بلمعان طبيعي وتدلي استثنائي', image: '/images/study/material-silk.png' },
      { name: 'Wool', nameAr: 'صوف', description: 'Fine wool for premium weaving, winter fabrics, blankets, and tailored garments with superior warmth and natural resilience', descriptionAr: 'صوف رفيع للنسيج الفاخر وأقمشة الشتاء والبطانيات والملابس المفصلة بدفء فائق ومرونة طبيعية', image: '/images/study/material-wool.png' },
    ],
    machines: [
      { nameKey: 'study_machine_sewing', descKey: 'study_machine_sewing_desc', image: '/images/study/misr/misr-sewing-floor.jpg' },
      { nameKey: 'study_machine_cutting', descKey: 'study_machine_cutting_desc', image: '/images/study/misr/misr-cutting-section.jpg' },
      { nameKey: 'study_machine_embroidery', descKey: 'study_machine_embroidery_desc', image: '/images/study/misr/misr-spinning-floor.jpg' },
      { nameKey: 'study_machine_printing', descKey: 'study_machine_printing_desc', image: '/images/study/misr/misr-weaving-machines.jpg' },
      { nameKey: 'study_machine_finishing', descKey: 'study_machine_finishing_desc', image: '/images/study/misr/misr-quality-garments.jpg' },
      { nameKey: 'study_machine_packaging', descKey: 'study_machine_packaging_desc', image: '/images/study/misr/misr-packaging-shipping.jpg' },
    ],
    manufacturingStagesImages: {
      receiving: '/images/study/misr/misr-spinning-machines.jpg',
      quality_check: '/images/study/misr/misr-production-line.jpg',
      cutting: '/images/study/misr/misr-weaving-workers.jpg',
      sewing: '/images/study/misr/misr-sewing-floor.jpg',
      printing: '/images/study/misr/misr-spinning-floor.jpg',
      finishing: '/images/study/misr/misr-factory-overview.webp',
      packaging: '/images/study/misr/misr-factory-exterior.jpg',
      shipping: '/images/study/misr/misr-hero-factory.jpg',
    },
    qualityImages: {
      quality_control: '/images/study/misr/misr-quality-garments.jpg',
      quality_inspection: '/images/study/misr/misr-finished-products.jpg',
      quality_testing: '/images/study/misr/misr-production-line.jpg',
      quality_assurance: '/images/study/misr/misr-hero-factory.jpg',
    },
    packagingImages: {
      packaging: '/images/study/misr/misr-packaging-shipping.jpg',
      storage: '/images/study/misr/misr-factory-overview.webp',
      shipping_process: '/images/study/misr/misr-factory-exterior.jpg',
      export: '/images/study/misr/misr-finished-products.jpg',
      warehouses: '/images/study/misr/misr-factory-exterior.jpg',
    },
    customManufacturingStages: [
      { key: 'misr_receiving', icon: 'Package', image: '/images/study/misr/misr-spinning-machines.jpg' },
      { key: 'misr_spinning', icon: 'Factory', image: '/images/study/misr/misr-spinning-floor.jpg' },
      { key: 'misr_weaving', icon: 'Layers', image: '/images/study/misr/misr-weaving-floor.jpg' },
      { key: 'misr_dyeing', icon: 'FlaskConical', image: '/images/study/misr/misr-weaving-machines.jpg' },
      { key: 'misr_cutting', icon: 'Scissors', image: '/images/study/misr/misr-cutting-section.jpg' },
      { key: 'misr_sewing', icon: 'Factory', image: '/images/study/misr/misr-sewing-floor.jpg' },
      { key: 'misr_finishing', icon: 'CheckCircle', image: '/images/study/misr/misr-quality-garments.jpg' },
      { key: 'misr_packaging', icon: 'Truck', image: '/images/study/misr/misr-packaging-shipping.jpg' },
    ],
    socialMedia: {
      facebook: 'https://www.facebook.com/sales.misrmehalla/?locale=ar_AR',
      linkedin: 'https://eg.linkedin.com/company/zegel',
      website: 'https://www.expoegypt.gov.eg/co/%D8%B4%D8%B1%D9%83%D8%A9-%D9%85%D8%B5%D8%B1-%D9%84%D9%84%D8%BA%D8%B2%D9%84-%D9%88%D8%A7%D9%84%D9%86%D8%B3%D8%AC',
    },
  },
];

export function getCompanyBySlug(slug: string): CompanyStudyData | undefined {
  return companiesData.find(c => c.slug === slug);
}
