export function initLanguage() {
  const button = document.getElementById("langBtn");
  const menu = document.getElementById("menuBtn");
  const nav = document.getElementById("navigation");
  let language = "en";
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", language === "ar" ? (open ? "إغلاق القائمة" : "فتح القائمة") : (open ? "Close menu" : "Open menu"));
  }
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-en][data-ar]").forEach(el => { el.textContent = el.dataset[next]; });
    document.querySelectorAll("[data-alt-ar]").forEach(el => {
      if (!el.dataset.altEn) el.dataset.altEn = el.alt;
      el.alt = next === "ar" ? el.dataset.altAr : el.dataset.altEn;
    });
    button.textContent = next === "ar" ? "English" : "عربي";
    button.lang = next === "ar" ? "en" : "ar";
    nav.setAttribute("aria-label", next === "ar" ? "التنقل الرئيسي" : "Main navigation");
    document.getElementById("heroVisual").setAttribute("aria-label", next === "ar" ? "مجسم معماري تفاعلي لحرف H" : "Interactive architectural H sculpture");
    document.querySelector(".scene-controls").setAttribute("aria-label", next === "ar" ? "أدوات التحكم بالمجسم" : "3D controls");
    const labels = next === "ar" ? ["تدوير لليسار","إيقاف أو تشغيل الحركة","تدوير لليمين"] : ["Rotate left","Pause or resume rotation","Rotate right"];
    document.querySelectorAll("[data-scene]").forEach((el,i) => el.setAttribute("aria-label", labels[i]));
    setMenu(false);
    document.dispatchEvent(new Event("portfolio:languagechange"));
  }
  button.addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
  });
  matchMedia("(min-width: 761px)").addEventListener("change", e => { if (e.matches) setMenu(false); });
  const links = [...nav.querySelectorAll("a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href")));
  let pending = false;
  function updateActive() {
    pending = false;
    const line = Math.min(innerHeight * .35, 260);
    let active = -1;
    sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= line) active = i; });
    links.forEach((a,i) => { if (i === active) a.setAttribute("aria-current","location"); else a.removeAttribute("aria-current"); });
  }
  addEventListener("scroll", () => { if (!pending) { pending = true; requestAnimationFrame(updateActive); } }, {passive:true});
  addEventListener("resize", updateActive);
  updateActive(); setMenu(false);
}
