const translations = [
  [".tag-a", "HTML / CSS / JS", "HTML / CSS / JS"],
  [".tag-b", "UI × INTERACTION", "الواجهة × التفاعل"],
  [".tag-c", "CREATIVE DEVELOPMENT", "التطوير الإبداعي"],
  [
    ".project-type",
    ["Web concept", "Storefront demo", "EdTech project", "Website collection"],
    ["تصور موقع", "نموذج متجر", "مشروع تعليم تقني", "مجموعة مواقع"],
  ],
  [
    ".skill span",
    [
      "STRUCTURE",
      "LAYOUT & STYLE",
      "INTERACTION",
      "MULTI-DEVICE",
      "INTERFACE BUILDING",
      "STATIC DEPLOYMENT",
      "ASSISTED WORKFLOWS",
      "WEB VISUALS",
    ],
    [
      "بنية الصفحة",
      "التخطيط والتنسيق",
      "التفاعل",
      "أجهزة متعددة",
      "بناء الواجهات",
      "النشر الثابت",
      "سير العمل بمساعدة الأدوات",
      "مرئيات الويب",
    ],
  ],
  [
    ".tags span",
    [
      "Web Design",
      "Front-End",
      "Motion",
      "Storefront UI",
      "Responsive",
      "JavaScript",
      "EdTech",
      "Web Development",
      "Education",
      "Business Websites",
      "UI Design",
      "Concepts",
    ],
    [
      "تصميم الويب",
      "الواجهة الأمامية",
      "الحركة",
      "واجهة متجر",
      "متجاوب",
      "JavaScript",
      "تعليم تقني",
      "تطوير الويب",
      "التعليم",
      "مواقع الأعمال",
      "تصميم الواجهات",
      "تصورات",
    ],
  ],
  [".about-card .mono", "CURIOUS BY DESIGN.", "فضول يصنع التصميم."],
  [
    "footer > span:last-child",
    "DESIGNED FOR THE WEB · HOSTED ON GITHUB PAGES",
    "مصمم للويب · مستضاف على GitHub Pages",
  ],
];

function registerTranslations() {
  for (const [selector, english, arabic] of translations) {
    document.querySelectorAll(selector).forEach((element, index) => {
      const en = Array.isArray(english) ? english[index] : english;
      const ar = Array.isArray(arabic) ? arabic[index] : arabic;
      if (en && ar) {
        element.dataset.en = en;
        element.dataset.ar = ar;
      }
    });
  }
}

export function initLanguage() {
  registerTranslations();
  const languageButton = document.getElementById("langBtn");
  const menuButton = document.getElementById("menuBtn");
  const navigation = document.getElementById("navLinks");
  const scene = document.getElementById("heroVisual");
  let language = "en";

  function updateMenu(open) {
    navigation.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      language === "ar"
        ? open
          ? "إغلاق القائمة"
          : "فتح القائمة"
        : open
          ? "Close menu"
          : "Open menu",
    );
  }

  function setLanguage(next) {
    language = next;
    const arabic = next === "ar";
    document.documentElement.lang = next;
    document.documentElement.dir = arabic ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", arabic);
    document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
      // These attributes are authored in the portfolio and may contain a line break.
      element.innerHTML = element.dataset[next];
    });
    languageButton.textContent = arabic ? "English" : "عربي";
    languageButton.lang = arabic ? "en" : "ar";
    navigation.setAttribute("aria-label", arabic ? "التنقل الرئيسي" : "Main navigation");
    scene.setAttribute("aria-label", arabic ? "مجسم حرف H متحرك" : "Abstract animated H visual");
    document
      .querySelector(".scene-controls")
      .setAttribute("aria-label", arabic ? "أدوات التحكم بالمجسم" : "3D scene controls");
    const labels = arabic
      ? ["تدوير لليسار", "إيقاف أو تشغيل الحركة", "تدوير لليمين"]
      : ["Rotate left", "Pause or resume rotation", "Rotate right"];
    document
      .querySelectorAll("[data-scene]")
      .forEach((button, index) => button.setAttribute("aria-label", labels[index]));
    updateMenu(false);
    window.dispatchEvent(new Event("portfolio:languagechange"));
  }

  languageButton.addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));
  menuButton.addEventListener("click", () => updateMenu(!navigation.classList.contains("open")));
  navigation
    .querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", () => updateMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
      updateMenu(false);
      menuButton.focus();
    }
  });
  matchMedia("(min-width: 601px)").addEventListener("change", (event) => {
    if (event.matches) updateMenu(false);
  });
  updateMenu(false);
}
