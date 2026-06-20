export type Language = "en" | "ar";

export const translations = {
  en: {
    site: {
      name: "NorthBridge Consulting",
      tagline:
        "A strategic partner for companies seeking sustainable growth and clearer decisions.",
      copyright: "© {year} NorthBridge Consulting. All rights reserved.",
    },
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      successStories: "Success Stories",
      contact: "Contact",
      contactCta: "Contact Us",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchToArabic: "Switch to Arabic",
      switchToEnglish: "Switch to English",
    },
    home: {
      heroBadge: "Strategic Advisory · London",
      heroHeadline:
        "Building strategies that help businesses grow with confidence.",
      heroSubtext:
        "We help businesses achieve sustainable growth through smarter strategic decisions. We partner with leaders to turn complex challenges into measurable opportunities.",
      ctaServices: "Our Services",
      ctaContact: "Contact Us",
      stats: [
        { value: "50+", label: "Projects Delivered" },
        { value: "95%", label: "Client Satisfaction" },
        { value: "12+", label: "Years Experience" },
        { value: "Multiple", label: "Industries Served" },
      ],
      servicesEyebrow: "What We Offer",
      servicesTitle: "Advisory services designed for your stage of growth",
      servicesViewAll: "View All Services",
      servicesPreview: [
        {
          title: "Business Strategy",
          description:
            "We design clear roadmaps that connect your vision to executable goals, prioritizing risks and opportunities before major decisions.",
        },
        {
          title: "Operations Optimization",
          description:
            "We analyze workflows and streamline processes to improve efficiency without compromising delivery quality or team experience.",
        },
        {
          title: "Financial Planning",
          description:
            "We build practical financial models that support investment and expansion decisions with clear growth and risk scenarios.",
        },
      ],
      whyEyebrow: "Why NorthBridge",
      whyHeadline: "Executive consulting expertise, not theoretical presentations.",
      whyDescription:
        "We are a consulting firm dedicated to growing companies and ambitious organizations. We combine deep analysis with hands-on experience to deliver recommendations you can implement from day one — with discretion, clarity, and executive-grade standards.",
      whyPoints: [
        "Methodology grounded in real market and operational data",
        "Consultants who speak the language of leadership and outcomes",
        "Long-term partnership, not isolated projects without follow-through",
      ],
      finalCtaHeadline: "Ready to build your next chapter with confidence?",
      finalCtaSubtext:
        "Book an initial consultation with our team to discuss your business priorities in a focused, practical session.",
      finalCtaButton: "Start the Conversation",
    },
    about: {
      title: "About Us",
      subtitle:
        "A strategic partner for companies pursuing steady, clear growth.",
      storyTitle: "Our Story",
      storyParagraphs: [
        "NorthBridge Consulting was founded in London with a single purpose: to help companies make better decisions during critical growth phases. We began as a focused team of advisors with experience across mid-market and enterprise environments, building practical expertise in retail, professional services, technology, and manufacturing.",
        "Over more than a decade, we refined a methodology that blends precise diagnosis with realistic execution. We believe true consulting does not end with a report — it ends with clearer decisions and measurable results.",
      ],
      missionTitle: "Our Mission",
      missionText:
        "To empower business leaders to build more resilient and profitable organizations through practical, data-informed strategies.",
      visionTitle: "Our Vision",
      visionText:
        "To be the most trusted advisory partner for growing companies across regional and international markets, with quality standards that rival leading global consulting firms.",
      valuesTitle: "Core Values",
      values: [
        {
          title: "Integrity",
          description:
            "We deliver honest analysis even when it is difficult, because sound decisions begin with truth.",
        },
        {
          title: "Excellence",
          description:
            "We uphold the highest quality standards at every stage, from diagnosis to implementation support.",
        },
        {
          title: "Partnership",
          description:
            "We work as an extension of your team, not as an external party delivering disconnected recommendations.",
        },
        {
          title: "Impact",
          description:
            "We measure success by what is achieved in the business: growth, efficiency, and sustainability.",
        },
      ],
    },
    services: {
      title: "Our Services",
      subtitle:
        "Integrated advisory solutions designed for every stage of growth.",
      whatsIncluded: "What's Included",
      serviceLabel: "Service",
      items: [
        {
          title: "Business Strategy",
          description:
            "We help you define growth direction, analyze competition, and build a strategic plan balanced between ambition and operational reality.",
          bullets: [
            "Market and competitive analysis",
            "Strategic priority setting",
            "Phased implementation roadmap",
          ],
        },
        {
          title: "Operations Optimization",
          description:
            "We review current operations, identify bottlenecks, and design practical improvements that increase productivity and reduce unnecessary costs.",
          bullets: [
            "Process mapping",
            "Operational efficiency enhancement",
            "Trackable performance indicators",
          ],
        },
        {
          title: "Financial Planning",
          description:
            "We build clear financial models that support expansion decisions, cash flow management, and intelligent resource allocation.",
          bullets: [
            "Realistic financial forecasting",
            "Profitability and cost analysis",
            "Growth and risk scenarios",
          ],
        },
        {
          title: "Business Development",
          description:
            "We help you open new growth channels, refine value propositions, and build strategic partnerships that support expansion.",
          bullets: [
            "Market entry strategies",
            "Offer and service development",
            "Partnerships and commercial expansion",
          ],
        },
      ],
      processTitle: "Our Process",
      processSubtitle:
        "Four structured phases to ensure clarity and successful execution.",
      processSteps: [
        {
          number: "01",
          title: "Discovery",
          description:
            "We understand your business, goals, and challenges through leadership interviews and core data review.",
        },
        {
          number: "02",
          title: "Analysis",
          description:
            "We analyze the current state and identify gaps and opportunities using precise diagnostic tools.",
        },
        {
          number: "03",
          title: "Strategy",
          description:
            "We design a clear action plan with priorities, responsibilities, and defined success metrics.",
        },
        {
          number: "04",
          title: "Implementation Support",
          description:
            "We support your team during execution to ensure recommendations translate into tangible results.",
        },
      ],
    },
    successStories: {
      title: "Success Stories",
      subtitle:
        "Real outcomes we have delivered with partners across multiple industries.",
      caseStudiesEyebrow: "Case Studies",
      caseStudiesTitle:
        "Measurable outcomes in real business environments",
      challenge: "Challenge",
      approach: "Approach",
      result: "Result",
      testimonialsEyebrow: "Client Testimonials",
      testimonialsTitle: "Trust built on results, not promises",
      caseStudies: [
        {
          client: "Regional Retail Group",
          industry: "Retail",
          challenge:
            "Declining profit margins despite sales growth, with fragmented expansion decisions across multiple branches.",
          approach:
            "We conducted a comprehensive operational cost analysis, developed a phased expansion plan, and unified performance standards across branches.",
          result:
            "Profit margin increased by 18% within 9 months, with operational costs reduced by 12%.",
        },
        {
          client: "Professional Services Firm",
          industry: "Professional Services",
          challenge:
            "Difficulty pricing services and unclear project profitability, affecting hiring and expansion decisions.",
          approach:
            "We built a project financial model, defined a new pricing structure, and established monthly profitability metrics per service line.",
          result:
            "Project profitability improved by 24%, with a 30% increase in financial forecast accuracy.",
        },
        {
          client: "Growth-Stage Tech Company",
          industry: "Technology",
          challenge:
            "Rapid growth created operational chaos and a lack of strategic clarity for the next 18 months.",
          approach:
            "We developed a strategic roadmap, reorganized teams by priority, and implemented a weekly KPI tracking system.",
          result:
            "Project delivery cycle decreased by 35%, with improved internal and client satisfaction.",
        },
      ],
      testimonials: [
        {
          quote:
            "NorthBridge did not give us a theoretical presentation — they delivered a clear action plan that helped us make critical decisions at a pivotal moment.",
          author: "Sarah Al-Mansouri",
          role: "CEO, Afaaq Trading Group",
        },
        {
          quote:
            "The team understands the reality of small and mid-sized businesses. Recommendations were practical and actionable from week one.",
          author: "James Harrison",
          role: "Founder, Harrison Legal Advisory",
        },
        {
          quote:
            "We worked with several consulting firms, but NorthBridge was the most transparent and precise in measuring outcomes.",
          author: "Layla Karam",
          role: "Operations Director, NorthLine Tech",
        },
      ],
    },
    contact: {
      title: "Contact Us",
      subtitle: "We are here to listen and help you define your next step.",
      infoTitle: "Contact Information",
      infoDescription:
        "Reach out directly or send a message through the form. We typically respond within one business day.",
      email: "Email",
      phone: "Phone",
      location: "Location",
      locationValue: "London, United Kingdom",
      formFullName: "Full Name",
      formCompanyName: "Company Name",
      formEmail: "Email",
      formMessage: "Message",
      formSubmit: "Send Message",
      formSubmitting: "Sending...",
      formSuccess: "Thank you for reaching out. We will get back to you shortly.",
      formError: "Something went wrong while sending. Please try again.",
      validationRequired: "Required",
      validationEmail: "Valid email required",
      validationMessageLength: "Minimum 10 characters",
    },
    footer: {
      quickLinks: "Quick Links",
      contact: "Contact",
    },
  },
  ar: {
    site: {
      name: "نورث بريدج للاستشارات",
      tagline:
        "شريك استراتيجي للشركات التي تبحث عن نمو مستدام وقرارات أكثر وضوحاً.",
      copyright: "© {year} نورث بريدج للاستشارات. جميع الحقوق محفوظة.",
    },
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "خدماتنا",
      successStories: "قصص النجاح",
      contact: "تواصل معنا",
      contactCta: "تواصل معنا",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
      switchToArabic: "التبديل إلى العربية",
      switchToEnglish: "التبديل إلى الإنجليزية",
    },
    home: {
      heroBadge: "استشارات استراتيجية · لندن",
      heroHeadline: "نبني استراتيجيات تساعد الشركات على النمو بثقة.",
      heroSubtext:
        "نساعد الشركات على تحقيق نمو مستدام واتخاذ قرارات استراتيجية أكثر ذكاءً. نعمل جنباً إلى جنب مع القادة لتحويل التحديات إلى فرص قابلة للقياس.",
      ctaServices: "خدماتنا",
      ctaContact: "تواصل معنا",
      stats: [
        { value: "50+", label: "مشروعاً منجزاً" },
        { value: "95%", label: "رضا العملاء" },
        { value: "12+", label: "سنوات خبرة" },
        { value: "Multiple", label: "قطاعات متنوعة" },
      ],
      servicesEyebrow: "ما نقدمه",
      servicesTitle: "خدمات استشارية مصممة لمرحلة نموكم",
      servicesViewAll: "استكشف جميع الخدمات",
      servicesPreview: [
        {
          title: "الاستراتيجية التجارية",
          description:
            "نصمم خارطة طريق واضحة تربط رؤيتك بأهداف قابلة للتنفيذ، مع تحديد الأولويات والمخاطر قبل اتخاذ القرارات الكبرى.",
        },
        {
          title: "تحسين العمليات",
          description:
            "نحلل سلاسل العمل ونبسّط الإجراءات لرفع الكفاءة دون المساس بجودة التسليم أو تجربة الفريق.",
        },
        {
          title: "التخطيط المالي",
          description:
            "نبني نماذج مالية واقعية تدعم قرارات الاستثمار والتوسع، مع سيناريوهات واضحة للنمو والمخاطر.",
        },
      ],
      whyEyebrow: "لماذا نورث بريدج",
      whyHeadline: "خبرة استشارية تنفيذية، لا عروض نظرية.",
      whyDescription:
        "نحن شركة استشارات متخصصة في دعم الشركات النامية والمؤسسات الطموحة. نجمع بين التحليل العميق والخبرة الميدانية لنقدّم توصيات قابلة للتطبيق منذ اليوم الأول. فريقنا يعمل بسرية تامة، وبلغة أعمال واضحة، وبمعايير جودة تناسب بيئات القرار التنفيذي.",
      whyPoints: [
        "منهجية مبنية على بيانات واقعية من السوق والعمليات",
        "فريق استشاري يتحدث لغة الإدارة والنتائج",
        "شراكة طويلة الأمد، لا مشاريع منفصلة بلا متابعة",
      ],
      finalCtaHeadline: "جاهزون لبناء الخطوة التالية بثقة؟",
      finalCtaSubtext:
        "احجز استشارة أولية مع فريقنا وناقش أولوياتك التجارية في جلسة مركّزة وعملية.",
      finalCtaButton: "ابدأ المحادثة",
    },
    about: {
      title: "من نحن",
      subtitle: "شريك استراتيجي للشركات التي تسعى للنمو بثبات ووضوح.",
      storyTitle: "قصتنا",
      storyParagraphs: [
        "تأسست نورث بريدج للاستشارات في لندن بهدف واحد: مساعدة الشركات على اتخاذ قرارات أفضل في مراحل النمو الحرجة. بدأنا بفريق صغير من المستشارين الذين عملوا سابقاً مع مؤسسات متوسطة وكبيرة، واكتسبنا خبرة عملية في قطاعات متعددة تشمل التجزئة، والخدمات المهنية، والتقنية، والتصنيع.",
        "على مدار أكثر من عقد، طوّرنا منهجية تجمع بين التشخيص الدقيق والتنفيذ الواقعي. نؤمن أن الاستشارة الحقيقية لا تنتهي بتقرير، بل بقرارات أوضح ونتائج قابلة للقياس.",
      ],
      missionTitle: "رسالتنا",
      missionText:
        "تمكين قادة الأعمال من بناء مؤسسات أكثر مرونة وربحية من خلال استراتيجيات عملية مدعومة بالبيانات والخبرة.",
      visionTitle: "رؤيتنا",
      visionText:
        "أن نكون الشريك الاستشاري الأكثر ثقة للشركات النامية في المنطقة والأسواق الدولية، مع معايير جودة تضاهي كبرى بيوت الاستشارات العالمية.",
      valuesTitle: "قيمنا الأساسية",
      values: [
        {
          title: "النزاهة",
          description:
            "نقدم تحليلاً صادقاً حتى عندما يكون صعباً، لأن القرارات الصحيحة تبدأ من الحقيقة.",
        },
        {
          title: "التميز",
          description:
            "نلتزم بأعلى معايير الجودة في كل مرحلة، من التشخيص إلى دعم التنفيذ.",
        },
        {
          title: "الشراكة",
          description:
            "نعمل كامتداد لفريقكم، لا كجهة خارجية تقدم توصيات بعيدة عن الواقع.",
        },
        {
          title: "الأثر",
          description:
            "نقيس نجاحنا بما يتحقق فعلياً في الأعمال: نمو، كفاءة، واستدامة.",
        },
      ],
    },
    services: {
      title: "خدماتنا",
      subtitle: "حلول استشارية متكاملة مصممة لمراحل النمو المختلفة.",
      whatsIncluded: "ما يشمله هذا الخدمة",
      serviceLabel: "خدمة",
      items: [
        {
          title: "الاستراتيجية التجارية",
          description:
            "نساعدكم على تحديد اتجاه النمو، وتحليل المنافسة، وبناء خطة استراتيجية متوازنة بين الطموح والواقع التشغيلي.",
          bullets: [
            "تحليل السوق والمنافسين",
            "تحديد الأولويات الاستراتيجية",
            "خطة تنفيذ بمراحل واضحة",
          ],
        },
        {
          title: "تحسين العمليات",
          description:
            "نراجع العمليات الحالية ونحدد نقاط الاختناق، ثم نصمم تحسينات عملية ترفع الإنتاجية وتقلل التكاليف غير الضرورية.",
          bullets: [
            "رسم خرائط العمليات",
            "تحسين الكفاءة التشغيلية",
            "مؤشرات أداء قابلة للمتابعة",
          ],
        },
        {
          title: "التخطيط المالي",
          description:
            "نبني نماذج مالية واضحة تدعم قرارات التوسع، وإدارة التدفق النقدي، وتخصيص الموارد بذكاء.",
          bullets: [
            "توقعات مالية واقعية",
            "تحليل الربحية والتكلفة",
            "سيناريوهات للنمو والمخاطر",
          ],
        },
        {
          title: "تطوير الأعمال",
          description:
            "نساعدكم على فتح قنوات نمو جديدة، وتطوير عروض القيمة، وبناء شراكات استراتيجية تدعم التوسع.",
          bullets: [
            "استراتيجيات دخول السوق",
            "تطوير العروض والخدمات",
            "شراكات وتوسع تجاري",
          ],
        },
      ],
      processTitle: "منهجيتنا",
      processSubtitle: "أربع مراحل منظمة لضمان وضوح المسار ونجاح التنفيذ.",
      processSteps: [
        {
          number: "01",
          title: "الاكتشاف",
          description:
            "نفهم نشاطكم، أهدافكم، وتحدياتكم من خلال مقابلات مع أصحاب القرار ومراجعة البيانات الأساسية.",
        },
        {
          number: "02",
          title: "التحليل",
          description:
            "نحلل الوضع الحالي ونحدد الفجوات والفرص باستخدام أدوات تشخيصية دقيقة.",
        },
        {
          number: "03",
          title: "الاستراتيجية",
          description:
            "نصمم خطة عمل واضحة بأولويات، مسؤوليات، ومؤشرات نجاح محددة.",
        },
        {
          number: "04",
          title: "دعم التنفيذ",
          description:
            "نرافق فريقكم أثناء التنفيذ لضمان تحويل التوصيات إلى نتائج ملموسة.",
        },
      ],
    },
    successStories: {
      title: "قصص النجاح",
      subtitle: "نتائج حقيقية حققناها مع شركائنا في قطاعات متعددة.",
      caseStudiesEyebrow: "دراسات حالة",
      caseStudiesTitle: "نتائج قابلة للقياس في بيئات أعمال حقيقية",
      challenge: "التحدي",
      approach: "المنهج",
      result: "النتيجة",
      testimonialsEyebrow: "آراء العملاء",
      testimonialsTitle: "ثقة بنيت على نتائج، لا على وعود",
      caseStudies: [
        {
          client: "مجموعة تجزئة إقليمية",
          industry: "التجزئة",
          challenge:
            "تراجع هامش الربح رغم نمو المبيعات، مع تشتت في قرارات التوسع بين فروع متعددة.",
          approach:
            "أجرينا تحليلاً شاملاً للتكاليف التشغيلية، وأعددنا خطة توسع مرحلية، ووحّدنا معايير الأداء بين الفروع.",
          result:
            "ارتفع هامش الربح بنسبة 18% خلال 9 أشهر، مع تقليل التكاليف التشغيلية بنسبة 12%.",
        },
        {
          client: "شركة خدمات مهنية",
          industry: "الخدمات المهنية",
          challenge:
            "صعوبة في تسعير الخدمات وعدم وضوح ربحية المشاريع، مما أثر على قرارات التوظيف والتوسع.",
          approach:
            "بنينا نموذجاً مالياً للمشاريع، وحدّدنا هيكل تسعير جديداً، ووضعنا مؤشرات ربحية شهرية لكل خط خدمة.",
          result:
            "تحسّنت ربحية المشاريع بنسبة 24%، مع زيادة 30% في دقة التوقعات المالية.",
        },
        {
          client: "شركة تقنية ناشئة",
          industry: "التقنية",
          challenge:
            "تسارع النمو أدى إلى فوضى تشغيلية وغياب وضوح في الأولويات الاستراتيجية للـ 18 شهراً القادمة.",
          approach:
            "أعددنا خارطة طريق استراتيجية، ونظمنا فرق العمل حسب الأولويات، ووضعنا نظام متابعة أسبوعي للمؤشرات الرئيسية.",
          result:
            "انخفضت دورة تنفيذ المشاريع بنسبة 35%، مع تحسّن رضا العملاء الداخليين والخارجيين.",
        },
      ],
      testimonials: [
        {
          quote:
            "نورث بريدج لم تقدم لنا عرضاً نظرياً، بل خطة عمل واضحة ساعدتنا على اتخاذ قرارات حاسمة في وقت حرج.",
          author: "سارة المنصوري",
          role: "المديرة التنفيذية، مجموعة أفق للتجارة",
        },
        {
          quote:
            "الفريق يفهم واقع الأعمال الصغيرة والمتوسطة. التوصيات كانت عملية وقابلة للتطبيق منذ الأسبوع الأول.",
          author: "جيمس هاريسون",
          role: "المؤسس، هاريسون للاستشارات القانونية",
        },
        {
          quote:
            "تعاملنا مع عدة شركات استشارية، لكن نورث بريدج كانت الأكثر شفافية ودقة في قياس النتائج.",
          author: "ليلى كرم",
          role: "مديرة العمليات، نورث لين للتقنية",
        },
      ],
    },
    contact: {
      title: "تواصل معنا",
      subtitle: "نحن هنا للاستماع ومساعدتكم في تحديد الخطوة التالية.",
      infoTitle: "معلومات التواصل",
      infoDescription:
        "تواصلوا معنا مباشرة أو أرسلوا رسالة عبر النموذج. نرد عادة خلال يوم عمل واحد.",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      location: "الموقع",
      locationValue: "لندن، المملكة المتحدة",
      formFullName: "الاسم الكامل",
      formCompanyName: "اسم الشركة",
      formEmail: "البريد الإلكتروني",
      formMessage: "الرسالة",
      formSubmit: "إرسال الرسالة",
      formSubmitting: "جاري الإرسال...",
      formSuccess: "شكراً لتواصلكم. سنعود إليكم في أقرب وقت.",
      formError: "حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.",
      validationRequired: "مطلوب",
      validationEmail: "بريد إلكتروني صحيح",
      validationMessageLength: "10 أحرف على الأقل",
    },
    footer: {
      quickLinks: "روابط سريعة",
      contact: "تواصل",
    },
  },
} as const;

export type Translations =
  (typeof translations)["en"] | (typeof translations)["ar"];

export const siteConfig = {
  email: "hello@northbridgeconsulting.com",
  phone: "+44 20 1234 5678",
};

export const navigation = [
  { href: "/", labelKey: "home" as const },
  { href: "/about", labelKey: "about" as const },
  { href: "/services", labelKey: "services" as const },
  { href: "/success-stories", labelKey: "successStories" as const },
  { href: "/contact", labelKey: "contact" as const },
];

export const LANGUAGE_STORAGE_KEY = "northbridge-language";
