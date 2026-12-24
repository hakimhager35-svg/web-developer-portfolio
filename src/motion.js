import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      gsap.from(".hero-content > *", {y:18, opacity:.75, duration:.75, stagger:.075, ease:"power3.out", clearProps:"all"});
      gsap.from(".portrait-frame", {y:12, opacity:.88, duration:.85, ease:"power2.out", clearProps:"all"});
      gsap.utils.toArray(".reveal").forEach(el => {
        gsap.from(el, {y:14, opacity:.84, duration:.75, ease:"power2.out", immediateRender:false,
          scrollTrigger:{trigger:el,start:"top 94%",once:true}, clearProps:"all"});
      });
    });
    return () => context.revert();
  });
  media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    const cleanup = [];
    document.querySelectorAll(".project-stage").forEach(stage => {
      const browser = stage.querySelector(".browser");
      const x = gsap.quickTo(browser,"rotationX",{duration:.55,ease:"power2.out"});
      const y = gsap.quickTo(browser,"rotationY",{duration:.55,ease:"power2.out"});
      const move = e => {
        const r = stage.getBoundingClientRect();
        x((.5 - (e.clientY-r.top)/r.height)*4);
        y(((e.clientX-r.left)/r.width-.5)*6);
      };
      const leave = () => { x(0); y(0); };
      stage.addEventListener("pointermove",move); stage.addEventListener("pointerleave",leave);
      cleanup.push(() => { stage.removeEventListener("pointermove",move); stage.removeEventListener("pointerleave",leave);
        gsap.killTweensOf(browser); gsap.set(browser,{clearProps:"transform"}); });
    });
    return () => cleanup.forEach(fn => fn());
  });
  const refresh = () => ScrollTrigger.refresh();
  document.addEventListener("portfolio:languagechange",refresh);
  document.fonts?.ready.then(refresh);
  return () => { document.removeEventListener("portfolio:languagechange",refresh); media.revert(); };
}

