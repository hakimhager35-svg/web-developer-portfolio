import { initLanguage } from "./language.js";

initLanguage();
document.documentElement.classList.add("js-enabled");
document.getElementById("year").textContent = new Date().getFullYear();

// Advanced effects load separately. The original content remains visible if either fails.
import("./motion.js").then(({ initMotion }) => initMotion()).catch(() => {});

const hero = document.getElementById("heroVisual");
const loadScene = () =>
  import("./scene.js")
    .then(({ createHeroScene }) => createHeroScene(hero))
    .catch(() => {
      hero.classList.remove("webgl-ready");
      hero.querySelector(".hero-canvas")?.remove();
    });

if ("IntersectionObserver" in window && "ResizeObserver" in window) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        loadScene();
      }
    },
    { rootMargin: "150px" },
  );
  observer.observe(hero);
}
