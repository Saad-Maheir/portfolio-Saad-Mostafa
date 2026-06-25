/**
 * Saad Mostafa - Personal Portfolio Logic
 * Duality: GIS Specialist & Novelist
 */

// Translations Data Dictionary
const translations = {
  en: {
    // Navigation
    nav_brand: "Saad Mostafa",
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",
    
    // Hero
    hero_subtitle: "Duality of Space & Narrative",
    hero_name: "Saad Mostafa Saad",
    hero_title: "Precision Meets <span class='serif-text' style='color:var(--accent-color); font-style:italic;'>Imagination</span>",
    hero_desc: "I map the physical world with surveyor coordinates and chart the depths of human stories with literary prose. Bridging GIS science and novelist art.",
    hero_btn_work: "Explore Projects",
    hero_btn_contact: "Contact Me",
    
    // About
    about_heading: "The Duality",
    about_lead: "A bridge between structural grids and flowing stories.",
    about_p1: "In my daily life, I operate as a GIS & Surveying Specialist. I capture coordinates, analyze spatial relationships, work with map projections, and build precise topographical layouts. I deal with absolute truths, mathematical equations, and coordinates where every millimeter matters.",
    about_p2: "By night, the surveyor's grid transitions into ink. As a novelist, I create fictional worlds, craft storytelling layers, and navigate the emotional geometries of human nature. These two fields may seem opposite, but they both represent a search for order, map-making, and structural truth.",
    about_quote: "Maps tell us where we are, but stories tell us who we are.",
    about_quote_author: "Saad Mostafa Saad",
    about_duality_center: "DUALITY",
    
    // Skills
    skills_heading: "Expertise & Skills",
    tab_technical: "Technical (GIS & Surveying)",
    tab_creative: "Creative & Literary",
    
    skill_arcgis: "ArcGIS Pro & Spatial Analysis",
    skill_arcgis_desc: "Advanced mapping, spatial modeling, buffer analyses, and cartographic design for urban and environmental planning.",
    skill_survey: "Engineering Surveying & GPS",
    skill_survey_desc: "High-precision field data collection, topographic surveying, total station measurements, and leveling.",
    skill_projections: "Map Projections & Datums",
    skill_projections_desc: "Deep knowledge of coordinate reference systems (CRS), coordinate transformation, and projection distortions.",
    skill_databases: "Spatial Databases",
    skill_databases_desc: "Designing geodatabases, managing attribute tables, and querying spatial data for demographic and logistics analysis.",
    
    skill_fiction: "Fiction & Creative Writing",
    skill_fiction_desc: "Writing long-form novels, short stories, and structural storytelling, blending narrative layers with emotional depth.",
    skill_storytelling: "Plotting & Story Architecture",
    skill_storytelling_desc: "Designing narrative arcs, pacing, building tension, and pacing plotlines to capture the reader's interest.",
    skill_char: "Character Development",
    skill_char_desc: "Creating psychologically realistic characters with unique voices, motivations, and growth arcs.",
    skill_research: "Literary & Historical Research",
    skill_research_desc: "Conducting meticulous background research to build authentic settings, cultural contexts, and historical timelines.",
    
    // Projects
    projects_heading: "Featured Work",
    
    proj_hospitals_badge: "Spatial Analysis",
    proj_hospitals_title: "Hospital Service Range Analysis",
    proj_hospitals_summary: "Spatial coverage modeling and buffer zone computations for clinics and hospitals in Motobas, Kafr El-Sheikh.",
    proj_hospitals_detail: "Applied advanced spatial buffering within ArcGIS Pro to calculate travel reachability thresholds, serving health sector planning operations.",
    proj_hospitals_bullet_1: "Buffer computations at 5km, 10km, and 15km zones.",
    proj_hospitals_bullet_2: "Identified underserved sectors in rural regional networks.",
    proj_hospitals_bullet_3: "Provided data-driven optimization layouts for future clinic setups.",
    proj_hospitals_btn: "Explore Map",
    
    proj_portsaid_badge: "Cartography",
    proj_portsaid_title: "Administrative Bounds & Divisions - Port Said",
    proj_portsaid_summary: "Local zoning bounds and administrative sections layout mapping for Port Said Governorate.",
    proj_portsaid_detail: "Generated a detailed vectors layout of Port Said municipal divisions and neighborhoods, verifying UTM projection criteria for official planning uses.",
    proj_portsaid_bullet_1: "Official local administrative zoning splits.",
    proj_portsaid_bullet_2: "Grid reference validation and coordinate transforms.",
    proj_portsaid_bullet_3: "Standardized cartographic layout for planning authorities.",
    proj_portsaid_btn: "Explore Map",
    
    proj_topo_badge: "Terrain Analysis",
    proj_topo_title: "Topographic Modeling & Interpolation - Gharbia",
    proj_topo_summary: "An intensive elevation and surface slope study for the districts of Gharbia Governorate.",
    proj_topo_detail: "Rendered nine diverse terrain models (aspect, slope, contours, interpolation splines) using spatial analyst toolsets in ArcGIS Pro.",
    proj_topo_bullet_1: "Elevation interpolation comparison (IDW, Spline, Kriging).",
    proj_topo_bullet_2: "Accurate contour lines and slope studies.",
    proj_topo_bullet_3: "Comparative analysis of terrain mapping algorithms.",
    proj_topo_btn: "Explore Maps",
    
    proj2_badge: "Creative",
    proj2_title: "Published Novel & Literary Works",
    proj2_summary: "Official publishing contract with 'Dar Al-Asmaa for Publishing & Distribution' for the Cairo International Book Fair 2027.",
    proj2_detail: "A significant step in my creative career. Signing with Dar Al-Asmaa to release a long-form novel that blends realism, drama, and human struggles.",
    proj_bullet_contract: "Official publishing contract for Cairo Book Fair 2027.",
    proj_bullet_theme: "Explores the psychological boundaries of human choices.",
    proj_bullet_narrative: "An elegant narrative voice combining deep philosophy with visual prose.",
    proj_btn_docs: "View Release",
    
    flip_back_details: "Key Deliverables:",
    flip_back_hint: "Hover out to see cover or click below",
    flip_hint_front: "Hover to flip or click",
    
    // Contact
    contact_heading: "Get In Touch",
    contact_desc: "Whether you need high-precision surveying, GIS analysis, or want to discuss literature and collaborative stories, my channels are open.",
    contact_info_title: "Quick Connections",
    contact_whatsapp: "WhatsApp Message",
    contact_email: "Send Email",
    contact_linkedin: "LinkedIn Profile",
    copyright: "© 2026 Saad Mostafa Saad. All rights reserved.",
    footer_tag: "Precision meets Imagination 🌗"
  },
  ar: {
    // Navigation
    nav_brand: "سعد مصطفى",
    nav_home: "الرئيسية",
    nav_about: "من أنا",
    nav_skills: "المهارات",
    nav_projects: "المشاريع",
    nav_contact: "اتصل بي",
    
    // Hero
    hero_subtitle: "ثنائية المكان والسرد",
    hero_name: "سعد مصطفى سعد",
    hero_title: "حينما تلتقي الدقة مع <span class='serif-text' style='color:var(--accent-color); font-style:italic;'>الخيال</span>",
    hero_desc: "أرسم معالم العالم المادي بإحداثيات مساحية دقيقة نهاراً، وأبحر في أعماق النفس البشرية بكلمات روائية ليلاً. جسرٌ يربط بين علم النظم الجغرافية وفن الكتابة.",
    hero_btn_work: "استكشف أعمالي",
    hero_btn_contact: "تواصل معي",
    
    // About
    about_heading: "الثنائية",
    about_lead: "جسر ممتد بين شبكات الإحداثيات الهندسية وانسياب الكلمات.",
    about_p1: "أعمل نهاراً كأخصائي مساحة ونظم معلومات جغرافية (GIS). أتعامل مع الأرقام، الإحداثيات، زوايا الارتفاع، وتحويلات مساقط الخرائط. عملي يتطلب دقة مطلقة؛ حيث لكل ملليمتر وزاوية أهمية بالغة في رسم الخرائط وتحليل البيانات الجغرافية.",
    about_p2: "ولكن عندما يحل المساء، يتحول إطار الإحداثيات الجامد إلى حبر دافئ. بصفتي روائياً، أجد نفسي أصنع عوالم من الخيال، وأنسج حبكات سردية تستكشف الأبعاد الإنسانية. في الظاهر هما مجالان متناقضان، لكنهما في الحقيقة وجهان لعملة واحدة: محاولة فهم العالم ورسم مساراته.",
    about_quote: "الخرائط تخبرنا أين نحن، لكن الروايات تخبرنا من نحن.",
    about_quote_author: "م/ سعد مصطفى سعد",
    about_duality_center: "ثنائية الذات",
    
    // Skills
    skills_heading: "المهارات والخبرات",
    tab_technical: "الجانب الهندسي (المساحة و GIS)",
    tab_creative: "الجانب الإبداعي والأدبي",
    
    skill_arcgis: "برنامج ArcGIS Pro والتحليل الجغرافي",
    skill_arcgis_desc: "تصميم الخرائط، إعداد نماذج التحليل المكاني، وحساب النطاقات الخدمية للتخطيط العمراني والبيئي.",
    skill_survey: "المساحة الهندسية وأجهزة الرفع",
    skill_survey_desc: "جمع البيانات الحقلية بدقة عالية باستخدام محطة الرصد المتكاملة (Total Station) والميزان المائي وأجهزة الـ GPS.",
    skill_projections: "مساقط الخرائط وأنظمة الإحداثيات",
    skill_projections_desc: "معرفة متقدمة بأنظمة الإحداثيات المرجعية (CRS)، وعمليات التحويل بين المساقط، وتصحيح التشوهات الجغرافية.",
    skill_databases: "قواعد البيانات الجغرافية Spatial DB",
    skill_databases_desc: "بناء قواعد البيانات الجغرافية، إدارة الجداول الوصفية، والاستعلام عن البيانات لدراسة النطاقات الجغرافية والديموغرافية.",
    
    skill_fiction: "الكتابة الروائية والإبداعية",
    skill_fiction_desc: "صياغة الروايات الطويلة والقصص القصيرة، وتطوير البناء السردي والأسلوب الأدبي بلغة بصرية معبرة.",
    skill_storytelling: "بناء الحبكة والسيناريو الروائي",
    skill_storytelling_desc: "هندسة الخطوط الدرامية، التحكم في نسق السرد، وبناء التشويق والذروة الفنية في القصة.",
    skill_char: "رسم وتطوير الشخصيات",
    skill_char_desc: "خلق شخصيات روائية واقعية نفسياً، وتطوير أبعادها الجسدية والاجتماعية والدرامية وتتبع تطورها.",
    skill_research: "البحث التاريخي والأدبي",
    skill_research_desc: "إجراء الدراسات والبحوث الميدانية والتاريخية الدقيقة لضمان مصداقية الأماكن والأزمنة داخل العمل الأدبي.",
    
    // Projects
    projects_heading: "أعمال مميزة",
    
    proj_hospitals_badge: "تحليل مكاني",
    proj_hospitals_title: "تحليل نطاق تغطية المستشفيات - كفر الشيخ",
    proj_hospitals_summary: "نمذجة النطاق الخدمي وحساب النطاقات العازلة (Buffers) للمستشفيات والعيادات بمركز مطوبس.",
    proj_hospitals_detail: "تطبيق تحليلات النطاق العازل والشبكات الجغرافية لحساب زمن الوصول والمسافات الفاصلة لخدمة التخطيط الصحي المحلي باستخدام ArcGIS Pro.",
    proj_hospitals_bullet_1: "حساب نطاقات التغطية على مسافة 5 كم، 10 كم، و 15 كم.",
    proj_hospitals_bullet_2: "تحديد المناطق والمراكز الريفية المحرومة من الخدمة الصحية.",
    proj_hospitals_bullet_3: "دعم اتخاذ القرار لاختيار مواقع العيادات الجديدة.",
    proj_hospitals_btn: "تصفح الخريطة",
    
    proj_portsaid_badge: "خرائط تفصيلية",
    proj_portsaid_title: "خريطة التقسيم الإداري - محافظة بورسعيد",
    proj_portsaid_summary: "نمذجة كارتوجرافية متكاملة للحدود المحلية والأقسام الإدارية لمحافظة بورسعيد.",
    proj_portsaid_detail: "إنتاج خريطة متجهة دقيقة تمثل أقسام المحافظة، والحدود الإدارية للأحياء، والتقسيمات التنظيمية باستخدام تحويلات إحداثية ومرجعيات مساقط الخرائط.",
    proj_portsaid_bullet_1: "تحديد حدود الأقسام الإدارية والبلدية بدقة.",
    proj_portsaid_bullet_2: "المطابقة الإحداثية على مسقط UTM والتحقق الجغرافي.",
    proj_portsaid_bullet_3: "إعداد مخرج خرائطي رسمي متكامل موجه للتخطيط.",
    proj_portsaid_btn: "تصفح الخريطة",
    
    proj_topo_badge: "تحليل تضاريسي",
    proj_topo_title: "التحليل الطبوغرافي ونمذجة التضاريس - الغربية",
    proj_topo_summary: "دراسة متقدمة لمناسيب الأرض، درجات الميول، وخطوط الكنتور بمراكز محافظة الغربية.",
    proj_topo_detail: "إنتاج 9 خرائط تضاريسية متطورة (الميول، الاتجاهات، نماذج الاستكمال المكاني المتنوعة) باستخدام أدوات Spatial Analyst في ArcGIS Pro.",
    proj_topo_bullet_1: "مقارنة طرق الاستكمال المكاني (IDW, Spline, Kriging).",
    proj_topo_bullet_2: "استخلاص دقيق لخطوط الكنتور ودرجات انحدار السطح.",
    proj_topo_bullet_3: "تحليل كفاءة خوارزميات النمذجة السطحية المختلفة.",
    proj_topo_btn: "تصفح الخرائط",
    
    proj2_badge: "أدبي وروائي",
    proj2_title: "العمل الروائي المنشور - دار الأسمى للنشر",
    proj2_summary: "التعاقد الرسمي لعام 2027 مع دار الأسمى للنشر والتوزيع لعرض الرواية في معرض القاهرة الدولي للكتاب.",
    proj2_detail: "خطوة أدبية هامة تمثلت في التعاقد مع دار الأسمى لطرح العمل الروائي الأول للجمهور بمعرض القاهرة الدولي للكتاب 2027.",
    proj_bullet_contract: "التعاقد الرسمي للنشر والتوزيع لعام 2027.",
    proj_bullet_theme: "طرح فلسفي واجتماعي يناقش الأبعاد النفسية للاختيارات البشرية.",
    proj_bullet_narrative: "أسلوب سردي يمزج بين التعبير البصري المتأثر بالخرائط وعمق الكلمة.",
    proj_btn_docs: "عرض العقد والإعلان",
    
    flip_back_details: "أهم محتويات المشروع:",
    flip_back_hint: "ابعد الماوس لرؤية الغلاف أو اضغط بالأسفل",
    flip_hint_front: "مرر الماوس للقلب أو اضغط",
    
    // Contact
    contact_heading: "تواصل معي",
    contact_desc: "سواء كنت بحاجة إلى رفع مساحي دقيق، تحليل جغرافي مكاني متقدم (GIS)، أو كنت ترغب في نقاش حول الأدب والروايات، باب التواصل مفتوح دائماً.",
    contact_info_title: "روابط الاتصال السريع",
    contact_whatsapp: "إرسال رسالة واتساب",
    contact_email: "إرسال بريد إلكتروني",
    contact_linkedin: "حساب لينكد إن",
    copyright: "جميع الحقوق محفوظة © 2026 م/ سعد مصطفى سعد.",
    footer_tag: "حينما تلتقي الدقة بالخيال 🌗"
  }
};

// Global App State
let currentLang = "ar"; // Default to Arabic as requested by user's content focus
let currentTheme = "dark"; // Default to Dark mode (user: "اللي إنت بتحبه")
let typewriterInstance = null;

// Typewriter Words Mapping
const typewriterPhrases = {
  en: ["Surveyor", "GIS & Mapping Specialist", "Novelist / Writer"],
  ar: ["مساح خرائط وطبوغرافيا", "أخصائي نظم معلومات جغرافية (GIS)", "روائي كاتب أدبي"]
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  // Check cached preferences
  const cachedTheme = localStorage.getItem("theme");
  const cachedLang = localStorage.getItem("lang");
  
  if (cachedTheme) {
    currentTheme = cachedTheme;
  }
  if (cachedLang) {
    currentLang = cachedLang;
  }
  
  // Set theme & language initial rendering
  setTheme(currentTheme);
  setLanguage(currentLang);
  
  // Setup Scroll Listeners
  setupNavbarScroll();
  setupRevealOnScroll();
  
  // Setup Event Listeners
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  document.getElementById("lang-toggle").addEventListener("click", toggleLanguage);
  
  // Setup Tab Listeners
  setupSkillsTabs();
  
  // Setup Flip Cards for Mobile (toggle flip on click/touch since hover isn't ideal on mobile)
  setupMobileFlipCards();
  
  // Setup Lightbox Gallery
  setupLightbox();
});

// Theme Management
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  currentTheme = theme;
  
  // Update toggle button icon
  const themeIcon = document.querySelector("#theme-toggle i");
  if (theme === "dark") {
    themeIcon.className = "fas fa-sun";
  } else {
    themeIcon.className = "fas fa-moon";
  }
}

function toggleTheme() {
  if (currentTheme === "dark") {
    setTheme("light");
  } else {
    setTheme("dark");
  }
}

// Language & Translation Management
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  
  const htmlNode = document.documentElement;
  htmlNode.setAttribute("lang", lang);
  
  if (lang === "ar") {
    htmlNode.setAttribute("dir", "rtl");
    document.getElementById("lang-toggle").textContent = "EN";
  } else {
    htmlNode.setAttribute("dir", "ltr");
    document.getElementById("lang-toggle").textContent = "عربي";
  }
  
  // Apply translation dictionary
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      const translation = translations[lang][key];
      
      // Keep SVG icons if elements have them, or just replace text content safely
      const icon = element.querySelector("svg, i");
      if (icon) {
        // If it's a link or button with an icon, preserve icon and update text
        element.innerHTML = "";
        element.appendChild(icon);
        
        // Add a text node next to the icon
        const textNode = document.createTextNode(" " + translation);
        element.appendChild(textNode);
      } else if (element.innerHTML.includes("<span") || element.innerHTML.includes("<br")) {
        // If translation includes markup (like html titles)
        element.innerHTML = translation;
      } else {
        element.textContent = translation;
      }
    }
  });

  // Specifically translate placeholders or links that are dynamic
  updateDynamicLinks();
  
  // Restart typewriter animation in correct language
  startTypewriter(lang);
}

function toggleLanguage() {
  if (currentLang === "en") {
    setLanguage("ar");
  } else {
    setLanguage("en");
  }
}

function updateDynamicLinks() {
  const whatsappBtn = document.getElementById("whatsapp-btn");
  const whatsappFooter = document.getElementById("whatsapp-footer");
  
  const msgEn = encodeURIComponent("Hello Saad, I visited your professional portfolio and would love to connect about your GIS/literary work.");
  const msgAr = encodeURIComponent("مرحباً مهندس سعد، لقد قمت بزيارة موقعك التعريفي وأود التواصل معك بشأن أعمالك المساحية والأدبية.");
  
  const waUrl = `https://wa.me/201557668062?text=${currentLang === 'en' ? msgEn : msgAr}`;
  
  if (whatsappBtn) whatsappBtn.href = waUrl;
  if (whatsappFooter) whatsappFooter.href = waUrl;
}

// Typewriter Animation Logic
function startTypewriter(lang) {
  const target = document.getElementById("typewriter");
  if (!target) return;
  
  // Clear any existing timeouts or running typewriters
  if (typewriterInstance) {
    clearTimeout(typewriterInstance.timeoutId);
  }
  
  const phrases = typewriterPhrases[lang];
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  
  function type() {
    const currentPhrase = phrases[phraseIdx];
    
    if (isDeleting) {
      target.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
    } else {
      target.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
    }
    
    let typeSpeed = isDeleting ? 40 : 80;
    
    if (!isDeleting && charIdx === currentPhrase.length) {
      // Pause at full phrase
      typeSpeed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typeSpeed = 500; // Pause before typing next phrase
    }
    
    typewriterInstance = {
      timeoutId: setTimeout(type, typeSpeed)
    };
  }
  
  type();
}

// Navigation scroll styling
function setupNavbarScroll() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section");
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    
    // Highlight active nav links on scroll
    let currentActive = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 200)) {
        currentActive = section.getAttribute("id");
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentActive}`) {
        link.classList.add("active");
      }
    });
  });
}

// Reveal-on-scroll animations
function setupRevealOnScroll() {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };
  
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        obs.unobserve(entry.target); // Stop observing once animated in
      }
    });
  }, observerOptions);
  
  document.querySelectorAll(".reveal").forEach(el => {
    observer.observe(el);
  });
}

// Tabbed interface for Technical & Creative Skills
function setupSkillsTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".skills-panel");
  
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetPanelId = btn.getAttribute("data-tab");
      
      tabButtons.forEach(b => b.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));
      
      btn.classList.add("active");
      document.getElementById(`${targetPanelId}-panel`).classList.add("active");
    });
  });
}

// Mobile 3D Flip Card tap fallback
function setupMobileFlipCards() {
  const wrappers = document.querySelectorAll(".project-card-wrapper");
  
  wrappers.forEach(wrapper => {
    wrapper.addEventListener("click", (e) => {
      // Avoid triggering flip if user is clicking an action link/button inside the back card
      if (e.target.closest(".project-actions") || e.target.closest("a") || e.target.closest("button")) {
        return;
      }
      
      // On mobile/tablet, tap flips card
      if (window.innerWidth <= 992) {
        wrapper.classList.toggle("flipped");
      }
    });
  });
}

// Gallery Lightbox/Popup System for Projects
const galleryData = {
  hospitals: [
    {
      src: "مشاريع/1782344486285.jpg",
      titleEn: "Hospital Service Range & Reachability Buffer Map - Motobas, Kafr El-Sheikh",
      titleAr: "تحليل نطاق الخدمة وتغطية المستشفيات - مركز مطوبس، كفر الشيخ"
    }
  ],
  portsaid: [
    {
      src: "مشاريع/1782344579011.jpg",
      titleEn: "Administrative Regional Divisions Map - Port Said Governorate",
      titleAr: "التقسيم الإداري والحدود المحلية - محافظة بورسعيد"
    }
  ],
  topo: [
    {
      src: "مشاريع/1782345407920.jpg",
      titleEn: "Topographic & Spatial Analysis Grid - Gharbia Governorate",
      titleAr: "التحليل الطبوغرافي ونظم المعلومات الجغرافية - محافظة الغربية"
    }
  ],
  novel: [
    {
      src: "مشاريع/1782344499724.jpg",
      titleEn: "Official Novelist Contract - Dar Al-Asmaa for Publishing & Distribution (Cairo Book Fair 2027)",
      titleAr: "التعاقد الرسمي للعمل الروائي لعام 2027 مع دار الأسمى للنشر والتوزيع"
    },
    {
      src: "مشاريع/1782345439680.jpg",
      titleEn: "Saad Mostafa Saad - Novelist Announcement Portrait",
      titleAr: "سعد مصطفى سعد - صورة الملصق التعريفي الأدبي"
    }
  ]
};

let currentGalleryKey = "";
let currentImageIndex = 0;

function setupLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  
  // Connect flip card CTA actions
  const exploreHospitalsBtn = document.getElementById("explore-hospitals");
  const explorePortsaidBtn = document.getElementById("explore-portsaid");
  const exploreTopoBtn = document.getElementById("explore-topo");
  const viewNovelBtn = document.getElementById("view-novel");
  
  if (exploreHospitalsBtn) {
    exploreHospitalsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox("hospitals", 0);
    });
  }
  
  if (explorePortsaidBtn) {
    explorePortsaidBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox("portsaid", 0);
    });
  }
  
  if (exploreTopoBtn) {
    exploreTopoBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox("topo", 0);
    });
  }
  
  if (viewNovelBtn) {
    viewNovelBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox("novel", 0);
    });
  }
  
  function openLightbox(galleryKey, index) {
    currentGalleryKey = galleryKey;
    currentImageIndex = index;
    updateLightboxContent();
    lightbox.classList.add("active");
  }
  
  function updateLightboxContent() {
    const galleryItems = galleryData[currentGalleryKey];
    if (!galleryItems || galleryItems.length === 0) return;
    
    const item = galleryItems[currentImageIndex];
    lightboxImg.src = item.src;
    lightboxCaption.textContent = currentLang === "en" ? item.titleEn : item.titleAr;
    
    // Hide nav buttons if only 1 image exists in gallery
    if (galleryItems.length <= 1) {
      prevBtn.style.display = "none";
      nextBtn.style.display = "none";
    } else {
      prevBtn.style.display = "flex";
      nextBtn.style.display = "flex";
    }
  }
  
  function closeLightbox() {
    lightbox.classList.remove("active");
  }
  
  function showNext() {
    const galleryItems = galleryData[currentGalleryKey];
    currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
    updateLightboxContent();
  }
  
  function showPrev() {
    const galleryItems = galleryData[currentGalleryKey];
    currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
    updateLightboxContent();
  }
  
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (nextBtn) nextBtn.addEventListener("click", showNext);
  if (prevBtn) prevBtn.addEventListener("click", showPrev);
  
  // Close on clicking backdrop
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Keyboard controls
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") currentLang === "ar" ? showPrev() : showNext();
    if (e.key === "ArrowLeft") currentLang === "ar" ? showNext() : showPrev();
  });
}
