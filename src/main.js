import { initDirectory } from "./directory.js";
import { initLanguage } from "./language.js";
initLanguage();
initDirectory();
document.documentElement.classList.add("js-enabled");
document.getElementById("year").textContent = new Date().getFullYear();
import("./motion.js").then(({ initMotion }) => initMotion()).catch(() => {});
const hero = document.getElementById("heroVisual");
if ("IntersectionObserver" in window && "ResizeObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    import("./scene.js").then(({ createHeroScene }) => createHeroScene(hero)).catch(() => {
      hero.classList.remove("webgl-ready");
      hero.querySelector(".hero-canvas")?.remove();
    });
  }, {rootMargin:"150px"});
  observer.observe(hero);
}

