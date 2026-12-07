/**
 * Abdullah Khabar — Personal Portfolio
 * Vanilla JS: Theme Toggle (Light/Dark), Language Switcher (AR/EN), Navigation & Clipboard
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const htmlEl = document.documentElement;
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  const profileHeroImg = document.getElementById('profileHeroImg');
  const profileFallback = document.getElementById('profileFallback');

  const themeToggle = document.getElementById('themeToggle');
  const mobileThemeToggle = document.getElementById('mobileThemeToggle');
  const langToggle = document.getElementById('langToggle');
  const mobileLangToggle = document.getElementById('mobileLangToggle');
  const langText = document.getElementById('langText');
  const mobileLangText = document.getElementById('mobileLangText');
  const pageTitle = document.getElementById('pageTitle');
  const pageDescription = document.getElementById('pageDescription');

  const translations = {
    ar: {
      pageTitle: "عبدالله خبر | مطوّر واجهات أمامية ومحلل بيانات",
      pageDesc: "الموقع الشخصي لعبدالله خبر — مطور واجهات أمامية ومحلل بيانات متخصص في بناء مواقع ويب سريعة ثنائية اللغة (RTL/LTR) ولوحات تحليلات تفاعلية.",
      logoName: "عبدالله خبر",
      navHome: "الرئيسية",
      navAbout: "عني",
      navSkills: "المهارات",
      navProjects: "الأعمال",
      navContact: "التواصل",
      headerContactBtn: "تواصل معي",
      heroKicker: "تطوير واجهات الويب  ·  تحليل البيانات",
      heroNameAr: "عبدالله خبر",
      heroIntro: "مطوّر واجهات أمامية ومحلل بيانات. أبني مواقع وتطبيقات ويب سريعة ومتجاوبة، وأحوّل البيانات إلى تقارير ولوحات متابعة واضحة تساعد على اتخاذ القرار.",
      heroProjectsBtn: "استعراض الأعمال",
      heroContactBtn: "تواصل معي",
      heroMetaFocusLabel: "التخصص",
      heroMetaFocusVal: "Frontend & Data Analysis",
      heroMetaAvailLabel: "الحالة",
      heroStatus: "متاح للمشاريع والتعاون",
      captionName: "عبدالله خبر",
      aboutTitle: "نبذة عني",
      aboutSubtitle: "الجمع بين وضوح واجهة المستخدم ودقة قراءة البيانات.",
      aboutDesc1: "أنا عبدالله خبر، أهتم بتطوير واجهات الويب وتحليل البيانات. في عملي على الويب أركز على بناء صفحات نظيفة، سريعة الاستجابة، ومريحة في الاستخدام سواء باللغة العربية أو الإنجليزية.",
      aboutDesc2: "وفي مجال البيانات أتعامل مع البيانات الخام لتحويلها إلى أرقام مفهومة ورسوم بيانية تخدم أصحاب المشاريع والمتاجر الإلكترونية، بحيث يظهر المنتج النهائي بشكل عملي وبسيط بعيداً عن التعقيد.",
      aboutDesc3: "أهتم بكتابة كود منظم وقابل للتطوير مع مراعاة سرعة التحميل وتجربة المستخدم على الهواتف والشاشات المختلفة، وأحرص على اختبار الواجهات بدقة باللغتين العربية والإنجليزية.",
      aboutDesc4: "أسعى دائماً لدمج التفكير البرمجي مع قراءة البيانات لتقديم حلول رقمية حقيقية تساعد الأعمال على النمو، سواء عبر متجر إلكتروني متكامل أو لوحة تقارير تفاعلية.",
      aboutCvBtn: "تحميل السيرة الذاتية (CV)",
      interest1Title: "تطوير الواجهات الأمامية",
      interest1Desc: "بناء واجهات متوافقة مع مختلف الشاشات مع عناية بتفاصيل الخطوط والألوان وتجربة الاستخدام.",
      interest2Title: "تحليل البيانات والتقارير",
      interest2Desc: "تنظيف البيانات واستخراج المؤشرات وبناء لوحات متابعة تفاعلية تساعد على فهم الأداء.",
      interest3Title: "العمل على مشاريع واقعية",
      interest3Desc: "تنفيذ مواقع خدمية ومتاجر وأدوات ويب جاهزة للاستخدام المباشر وخدمة العملاء.",
      skillsTitle: "المهارات والأدوات",
      skillsSubtitle: "التقنيات التي أستخدمها في بناء الواجهات وإعداد تحليلات البيانات.",
      frontendTitle: "تطوير الواجهات (Frontend)",
      frontendDesc: "تصميم وتكويد واجهات ويب متجاوبة وسريعة",
      dataTitle: "تحليل البيانات (Data Analysis)",
      dataDesc: "تنظيف البيانات وبناء تقارير ومؤشرات أداء",
      cap1Title: "مواقع ومتاجر متجاوبة",
      cap1Desc: "واجهات متوازنة تعمل بسلاسة على الكمبيوتر والهاتف.",
      cap2Title: "لوحات متابعة وتقارير",
      cap2Desc: "عرض واضح للمبيعات والأرباح مع دعم استيراد وتصدير CSV.",
      cap3Title: "تجربة عربية دقيقة",
      cap3Desc: "بنية كاملة تدعم RTL و LTR وخطوط مريحة للقراءة.",
      projectsTitle: "الأعمال والمشاريع",
      projectsSubtitle: "مجموعة من المواقع والتطبيقات المنشورة التي قمت بتطويرها.",
      project0Tag1: "بوابة طلاب",
      project0Tag2: "نظام إدارة",
      project0Tag3: "ثنائي اللغة",
      project0Name: "Chi Students | التسجيل الأكاديمي",
      project0Desc: "بوابة تسجيل أكاديمي متكاملة لإدارة الطلاب والمقررات والتسجيلات بصلاحيات منفصلة للإدارة والطلاب، مع دعم الوضع الليلي واللغتين العربية والإنجليزية.",
      project0Problem: "المشكلة: صعوبة متابعة تسجيل المواد وبيانات الطلاب بشكل منظم وسريع. الحل: بوابة تفاعلية بقاعدة بيانات لحظية تسهل الإدارة والبحث والتسجيل.",
      project1Tag1: "تطوير ويب",
      project1Tag2: "مطعم",
      project1Tag3: "واجهة عربية",
      project1Name: "الطيب للفول والفلافل",
      project1Desc: "موقع لمطعم الطيب للفول والفلافل يعرض قائمة الأصناف والعروض وتفاصيل التواصل بتصميم عربي بسيط وسريع التصفح على الجوال.",
      project1Problem: "المشكلة: صعوبة تصفح منيو المطعم والأسعار على الموبايل عبر الصور التقليدية. الحل: قائمة رقمية تفاعلية وسريعة تدعم الطلب والتواصل المباشر.",
      project2Tag1: "متجر إلكتروني",
      project2Tag2: "صحة",
      project2Tag3: "Frontend",
      project2Name: "Pharmacy Health",
      project2Desc: "واجهة متجر إلكتروني لبيع المنتجات الصيدلانية والصحية، تضم تصنيفاً واضحاً للأقسام وسلة مشتريات ومسار دفع منظماً.",
      project2Problem: "المشكلة: تشتت المستخدمين عند البحث عن المستلزمات الطبية أونلاين. الحل: واجهة مصنّفة بوضوح مع بحث فوري وسلة مشتريات سهلة التعديل.",
      project3Tag1: "تحليل بيانات",
      project3Tag2: "لوحة تحكم",
      project3Tag3: "BI",
      project3Name: "لوحة تحليل مبيعات التجارة الإلكترونية",
      project3Desc: "لوحة تقارير تفاعلية لمتابعة المبيعات والإيرادات وهوامش الربح ومؤشرات الأداء وسلوك العملاء، مع رسوم بيانية ودعم استيراد وتصدير CSV.",
      project3Problem: "المشكلة: صعوبة قراءة جداول المبيعات الخام واستخراج صافي الربح بسرعة. الحل: لوحة BI تحوّل ملفات CSV تلقائياً إلى مؤشرات أداء ورسوم بيانية.",
      project4Tag1: "تطبيق ويب",
      project4Tag2: "تصميم بطاقات",
      project4Tag3: "أداة تفاعلية",
      project4Name: "مولّد الدعوات العربية",
      project4Desc: "أداة ويب لتصميم بطاقات الدعوات للمناسبات العربية مثل الزفاف والتخرج والأعياد، مع قوالب ومقاسات جاهزة ودعم التاريخ الهجري وتحميل فوري للبطاقة.",
      project4Problem: "المشكلة: الحاجة لبرامج تصميم معقدة لإنشاء بطاقة دعوة عربية متناسقة. الحل: محرر فوري في المتصفح يدعم الخطوط العربية والتاريخ الهجري والتصدير المباشر.",
      project5Tag1: "متجر إلكتروني",
      project5Tag2: "أثاث ومفروشات",
      project5Tag3: "واجهة عربية",
      project5Name: "التقوى للمفروشات والأثاث",
      project5Desc: "متجر إلكتروني متكامل لعرض وبيع الأثاث والمفروشات بتصنيفات الغرف وسلة شراء تفاعلية ومسار طلب كامل يدعم الدفع عبر إنستاباي وفودافون كاش والتواصل الفوري عبر واتساب.",
      project5Problem: "المشكلة: صعوبة تصفح قطع الأثاث وتفاصيلها وإتمام الطلب أونلاين بوضوح. الحل: واجهة عرض أنيقة مع سلة مشتريات محفوظة وإصدار كود طلب وإرساله مباشرة عبر واتساب.",
      project6Tag1: "نظام إدارة",
      project6Tag2: "لوحة تحكم",
      project6Tag3: "تعليم أكاديمي",
      project6Name: "نظام إدارة الكورسات الأكاديمي (CMS)",
      project6Desc: "منصة إدارة أكاديمية متكاملة للمعهد العالي للهندسة وعلوم الحاسب تضم لوحة مؤشرات وتوزيع الأقسام والتقديرات، وإدارة الطلاب وهيئة التدريس والمقررات والشعب والدرجات وبوابة طالب منفصلة مع النسخ الاحتياطي.",
      project6Problem: "المشكلة: تعقيد متابعة تسجيلات الطلاب والشعب ورصد الدرجات والتقارير الأكاديمية يدوياً. الحل: نظام موحد بصلاحيات للإدارة والدكاترة والطلاب مع حساب تلقائي للتقديرات ونسخ احتياطي فوري.",
      projectLiveDemoBtn: "Live Demo",
      projectGithubBtn: "GitHub",
      projectVisitBtn: "معاينة الموقع",
      projectLive: "منشور",
      contactTitle: "التواصل والحسابات",
      contactSubtitle: "للاستفسار عن مشروع أو تعاون مهني، يمكنك التواصل عبر الهاتف أو البريد أو الحسابات المجمعة أدناه.",
      contactPhoneLabel: "الهاتف المباشر",
      callNowBtn: "اتصال",
      copyPhoneBtn: "نسخ الرقم",
      emailLabel: "البريد الإلكتروني",
      emailBtn: "إرسال بريد",
      copyEmailBtn: "نسخ البريد",
      copiedText: "تم النسخ",
      channelsTitle: "وسائل التواصل والحسابات",
      toastPhoneCopied: "تم نسخ رقم الهاتف",
      toastEmailCopied: "تم نسخ البريد الإلكتروني",
      toastCopyFail: "تعذر النسخ تلقائياً، يرجى النسخ يدوياً",
      footerNote: "© 2026 عبدالله خبر · جميع الحقوق محفوظة",
      langSwitchLabel: "Switch to English",
      themeSwitchToLight: "التبديل إلى الوضع الفاتح",
      themeSwitchToDark: "التبديل إلى الوضع الداكن",
      brandAriaLabel: "عبدالله خبر - الرئيسية",
      navMenuAria: "القائمة الرئيسية",
      menuOpenAria: "فتح القائمة",
      menuCloseAria: "إغلاق القائمة",
      copyPhoneAria: "نسخ رقم الهاتف",
      copyEmailAria: "نسخ البريد الإلكتروني",
      backToTopAria: "الرجوع إلى أعلى الصفحة"
    },
    en: {
      pageTitle: "Abdullah Khabar | Frontend Developer & Data Analyst",
      pageDesc: "Portfolio of Abdullah Khabar — Frontend Developer & Data Analyst building fast, bilingual (RTL/LTR) web applications and interactive BI dashboards.",
      logoName: "Abdullah Khabar",
      navHome: "Home",
      navAbout: "About",
      navSkills: "Skills",
      navProjects: "Projects",
      navContact: "Contact",
      headerContactBtn: "Contact",
      heroKicker: "Frontend Development  ·  Data Analysis",
      heroNameAr: "Abdullah Khabar",
      heroIntro: "Frontend developer and data analyst. I build responsive, fast web interfaces and turn raw datasets into clear reporting dashboards that support real decisions.",
      heroProjectsBtn: "View Projects",
      heroContactBtn: "Get in Touch",
      heroMetaFocusLabel: "Focus",
      heroMetaFocusVal: "Frontend & Data Analysis",
      heroMetaAvailLabel: "Availability",
      heroStatus: "Open to projects & collaboration",
      captionName: "Abdullah Khabar",
      aboutTitle: "About",
      aboutSubtitle: "Bridging clean interface execution with structured data analysis.",
      aboutDesc1: "I am Abdullah Khabar, focused on frontend web development and data analysis. On the web side, I care about building clear, fast, and responsive interfaces with solid Arabic and English typography.",
      aboutDesc2: "On the data side, I work on cleaning datasets and shaping metrics into practical charts and dashboards for e-commerce and business workflows—keeping the final output straightforward and easy to read.",
      aboutDesc3: "I focus on writing clean, maintainable code with attention to performance and mobile responsiveness, thoroughly testing every interface in both Arabic (RTL) and English (LTR).",
      aboutDesc4: "I aim to combine software engineering with data literacy to deliver practical digital products that help businesses grow—whether through an online storefront or an interactive reporting dashboard.",
      aboutCvBtn: "Download CV",
      interest1Title: "Frontend Engineering",
      interest1Desc: "Building layouts that adapt cleanly across devices with attention to typography, contrast, and usability.",
      interest2Title: "Data Analysis & Reporting",
      interest2Desc: "Structuring raw data into clear KPIs and interactive dashboards to track performance.",
      interest3Title: "Practical Web Products",
      interest3Desc: "Shipping real-world websites, storefronts, and focused browser utilities ready for everyday users.",
      skillsTitle: "Skills & Stack",
      skillsSubtitle: "The tools and technologies I use across frontend builds and data workflows.",
      frontendTitle: "Frontend Development",
      frontendDesc: "Designing and coding responsive, fast web interfaces",
      dataTitle: "Data Analysis",
      dataDesc: "Cleaning datasets and building performance dashboards",
      cap1Title: "Responsive Sites & Stores",
      cap1Desc: "Balanced layouts built for both desktop and mobile screens.",
      cap2Title: "Analytics Dashboards",
      cap2Desc: "Clear revenue and margin reporting with CSV import and export.",
      cap3Title: "Bilingual RTL / LTR",
      cap3Desc: "Full directional support with crisp Arabic and Latin type.",
      projectsTitle: "Selected Work",
      projectsSubtitle: "Live websites and web tools I have built and deployed.",
      project0Tag1: "Student Portal",
      project0Tag2: "Management",
      project0Tag3: "Bilingual",
      project0Name: "Chi Students | Academic Portal",
      project0Desc: "A full academic registration portal for managing students, courses, and enrollments with separate Admin & Student roles, dark mode, and Arabic/English support.",
      project0Problem: "Problem: Tracking student course registrations and records manually was slow and error-prone. Solution: A real-time portal streamlining enrollment, search, and management.",
      project1Tag1: "Web",
      project1Tag2: "Restaurant",
      project1Tag3: "Arabic UI",
      project1Name: "Al-Tayeb Foul & Falafel",
      project1Desc: "A restaurant website for Al-Tayeb presenting the daily menu, offers, and contact details in a fast, mobile-friendly Arabic layout.",
      project1Problem: "Problem: Customers struggled to browse menu items and prices on mobile via static images. Solution: A fast, structured digital menu with direct ordering links.",
      project2Tag1: "E-Commerce",
      project2Tag2: "Healthcare",
      project2Tag3: "Frontend",
      project2Name: "Pharmacy Health",
      project2Desc: "An online pharmacy storefront organized around clear category navigation, product search, cart state, and checkout flow.",
      project2Problem: "Problem: Shoppers faced friction finding medical products online. Solution: Categorized browsing with instant search and a persistent, easy-to-edit cart.",
      project3Tag1: "Data Analysis",
      project3Tag2: "Dashboard",
      project3Tag3: "BI",
      project3Name: "E-Commerce Analytics Dashboard",
      project3Desc: "An interactive reporting dashboard tracking sales, revenue, profit margins, KPIs, and customer behavior with dynamic charts and CSV import/export.",
      project3Problem: "Problem: Raw sales spreadsheets made it slow to track net margins and KPIs. Solution: An interactive BI dashboard turning CSV uploads into instant visual insights.",
      project4Tag1: "Web App",
      project4Tag2: "Card Builder",
      project4Tag3: "Interactive",
      project4Name: "Arabic Invitation Generator",
      project4Desc: "A browser-based tool for creating Arabic event invitations with preset templates, custom sizes, Hijri date support, and direct image export.",
      project4Problem: "Problem: Creating polished Arabic event cards usually required heavy design tools. Solution: A browser editor with Arabic typography, Hijri dates, and instant export.",
      project5Tag1: "E-Commerce",
      project5Tag2: "Furniture",
      project5Tag3: "Arabic RTL",
      project5Name: "Eltaqawiy Furniture",
      project5Desc: "A full Arabic e-commerce storefront for furniture featuring room-based categories, a persistent shopping cart, and streamlined checkout via InstaPay, Vodafone Cash, and WhatsApp.",
      project5Problem: "Problem: Customers lacked a clear online experience to browse furniture details and submit orders smoothly. Solution: A curated storefront with saved cart state, automated order codes, and instant WhatsApp ordering.",
      project6Tag1: "Management System",
      project6Tag2: "Dashboard",
      project6Tag3: "EdTech",
      project6Name: "Course Management System (CMS)",
      project6Desc: "A role-based academic management platform for the Higher Institute of Engineering & Computer Science featuring KPI analytics, department and grade charts, courses, sections, grading, a student portal, and JSON backup.",
      project6Problem: "Problem: Tracking student enrollments, course sections, assignments, and grades across roles was fragmented. Solution: A unified system for admins, faculty, and students with automated GPA analytics and instant JSON backup.",
      projectLiveDemoBtn: "Live Demo",
      projectGithubBtn: "GitHub",
      projectVisitBtn: "Visit Live Site",
      projectLive: "Live",
      contactTitle: "Contact & Socials",
      contactSubtitle: "For project inquiries or collaboration, reach out directly by phone, email, or any of the accounts below.",
      contactPhoneLabel: "Direct Phone",
      callNowBtn: "Call",
      copyPhoneBtn: "Copy Number",
      emailLabel: "Email Address",
      emailBtn: "Send Email",
      copyEmailBtn: "Copy Email",
      copiedText: "Copied",
      channelsTitle: "Social Profiles",
      toastPhoneCopied: "Phone number copied",
      toastEmailCopied: "Email address copied",
      toastCopyFail: "Could not copy automatically, please copy manually",
      footerNote: "© 2026 Abdullah Khabar · All Rights Reserved",
      langSwitchLabel: "التبديل إلى العربية",
      themeSwitchToLight: "Switch to Light Mode",
      themeSwitchToDark: "Switch to Dark Mode",
      brandAriaLabel: "Abdullah Khabar - Home",
      navMenuAria: "Main Navigation",
      menuOpenAria: "Open menu",
      menuCloseAria: "Close menu",
      copyPhoneAria: "Copy phone number",
      copyEmailAria: "Copy email address",
      backToTopAria: "Back to top"
    }
  };

  const LANG_STORAGE_KEY = 'abdullah_portfolio_lang_v2';
  const THEME_STORAGE_KEY = 'abdullah_portfolio_theme_v2';

  let currentLang = localStorage.getItem(LANG_STORAGE_KEY) || 'en';
  let currentTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';

  function updateThemeAriaLabels() {
    const isDark = currentTheme === 'dark';
    const ariaText = isDark
      ? translations[currentLang].themeSwitchToLight
      : translations[currentLang].themeSwitchToDark;

    if (themeToggle) themeToggle.setAttribute('aria-label', ariaText);
    if (mobileThemeToggle) mobileThemeToggle.setAttribute('aria-label', ariaText);
  }

  function applyLanguage(lang, persist = false) {
    if (!translations[lang]) lang = 'en';
    currentLang = lang;
    if (persist) {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    }

    htmlEl.lang = lang;
    htmlEl.dir = lang === 'ar' ? 'rtl' : 'ltr';

    if (pageTitle && translations[lang].pageTitle) {
      pageTitle.textContent = translations[lang].pageTitle;
      document.title = translations[lang].pageTitle;
    }
    if (pageDescription && translations[lang].pageDesc) {
      pageDescription.setAttribute('content', translations[lang].pageDesc);
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key] !== undefined) {
        el.textContent = translations[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (translations[lang][key] !== undefined) {
        el.setAttribute('aria-label', translations[lang][key]);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (translations[lang][key] !== undefined) {
        el.setAttribute('title', translations[lang][key]);
      }
    });

    const nextLangText = lang === 'ar' ? 'EN' : 'عربي';
    if (langText) langText.textContent = nextLangText;
    if (mobileLangText) mobileLangText.textContent = nextLangText;

    const langAria = translations[lang].langSwitchLabel;
    if (langToggle) langToggle.setAttribute('aria-label', langAria);
    if (mobileLangToggle) mobileLangToggle.setAttribute('aria-label', langAria);

    updateThemeAriaLabels();
  }

  function toggleLanguage() {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar', true);
  }

  if (langToggle) langToggle.addEventListener('click', toggleLanguage);
  if (mobileLangToggle) mobileLangToggle.addEventListener('click', toggleLanguage);

  function applyTheme(theme, persist = false) {
    if (theme !== 'dark' && theme !== 'light') theme = 'dark';
    currentTheme = theme;
    if (persist) {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
    htmlEl.setAttribute('data-theme', theme);

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#0E1013' : '#F7F7F5');
    }

    const isDark = theme === 'dark';
    document.querySelectorAll('.theme-icon-sun').forEach(icon => {
      icon.style.display = isDark ? 'block' : 'none';
    });
    document.querySelectorAll('.theme-icon-moon').forEach(icon => {
      icon.style.display = isDark ? 'none' : 'block';
    });

    updateThemeAriaLabels();
  }

  function toggleTheme() {
    [themeToggle, mobileThemeToggle].forEach(btn => {
      if (!btn) return;
      btn.classList.remove('is-switching');
      void btn.offsetWidth;
      btn.classList.add('is-switching');
      setTimeout(() => btn.classList.remove('is-switching'), 440);
    });
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  }

  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
  if (mobileThemeToggle) mobileThemeToggle.addEventListener('click', toggleTheme);

  applyLanguage(currentLang);
  applyTheme(currentTheme);

  /* Profile Image Fallback */
  if (profileHeroImg && profileFallback) {
    const showFallback = () => {
      profileHeroImg.style.display = 'none';
      profileFallback.style.display = 'flex';
      profileFallback.removeAttribute('aria-hidden');
    };

    profileHeroImg.addEventListener('error', showFallback);
    if (profileHeroImg.complete && profileHeroImg.naturalWidth === 0) {
      showFallback();
    }
  }

  /* Mobile Drawer */
  function openMobileMenu() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.classList.add('active');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileMenu);
  mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) closeMobileMenu();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeMobileMenu();
    }
    if (e.altKey && !e.ctrlKey && !e.metaKey) {
      const key = e.key.toLowerCase();
      if (key === 'l') {
        e.preventDefault();
        toggleLanguage();
      } else if (key === 't') {
        e.preventDefault();
        toggleTheme();
      }
    }
  });

  /* Sticky Header, Scroll Progress, Back to Top & Scrollspy */
  function updateScrollState() {
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    htmlEl.style.setProperty('--scroll-progress', progress.toFixed(4));
    htmlEl.style.setProperty('--orb-shift-1', `${(progress * 90).toFixed(1)}px`);
    htmlEl.style.setProperty('--orb-shift-2', `${(progress * -75).toFixed(1)}px`);

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 320);
    }

    const headerHeight = navbar ? navbar.offsetHeight : 72;
    const scrollPosition = scrollY + headerHeight + 80;
    const atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

    let activeId = 'home';
    if (atBottom && sections.length) {
      activeId = sections[sections.length - 1].getAttribute('id') || 'contact';
    } else {
      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          activeId = section.getAttribute('id');
        }
      });
    }

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
    mobileNavLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateScrollState();
      scrollTicking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Smooth Anchor Scrolling */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = navbar ? navbar.offsetHeight : 72;
        const offsetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

  /* Scroll Reveal Observer */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -30px 0px', threshold: 0.06 });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  /* Interactive Pointer Effects (Spotlight, 3D Tilt, Magnetic CTAs) */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!prefersReducedMotion && hasFinePointer) {
    document.querySelectorAll('.spotlight-card').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      });
    });

    document.querySelectorAll('.tilt-card').forEach(card => {
      const isPortrait = card.id === 'heroPortraitCard';
      const maxTilt = isPortrait ? 6 : 3.5;

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = (relX * maxTilt * 2).toFixed(2);
        const rotateX = (-relY * maxTilt * 2).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.magnetic-btn').forEach(btn => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
      });

      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* Clipboard Helpers */
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    if (toastMessage) toastMessage.textContent = message;

    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 2800);
  }

  async function copyToClipboard(value, btnEl, textSelector, origKey, toastKey) {
    const originalText = translations[currentLang][origKey];
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = value;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }

      const span = btnEl ? btnEl.querySelector(textSelector) : null;
      if (span) {
        span.textContent = translations[currentLang].copiedText;
        setTimeout(() => {
          span.textContent = translations[currentLang][origKey];
        }, 1800);
      }
      showToast(translations[currentLang][toastKey]);
    } catch {
      showToast(translations[currentLang].toastCopyFail);
    }
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      const phone = copyPhoneBtn.getAttribute('data-phone') || '+201122157259';
      copyToClipboard(phone, copyPhoneBtn, '.copy-text', 'copyPhoneBtn', 'toastPhoneCopied');
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'khbrbdallh72@gmail.com';
      copyToClipboard(email, copyEmailBtn, '.copy-email-text', 'copyEmailBtn', 'toastEmailCopied');
    });
  }
});
