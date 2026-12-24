import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      gsap.from(".hero-copy-wrap > *", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.085,
        ease: "power3.out",
        clearProps: "all",
      });
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 16,
          opacity: 0.85,
          immediateRender: false,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: { trigger: element, start: "top 93%", once: true },
        });
      });
    });
    return () => context.revert();
  });

  media.add(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    () => {
      const cleanups = [];
      document.querySelectorAll(".project").forEach((card) => {
        const art = card.querySelector(".project-art img");
        const rotateX = gsap.quickTo(art, "rotationX", { duration: 0.5, ease: "power2.out" });
        const rotateY = gsap.quickTo(art, "rotationY", { duration: 0.5, ease: "power2.out" });
        const move = (event) => {
          const rect = card.getBoundingClientRect();
          rotateX((0.5 - (event.clientY - rect.top) / rect.height) * 5);
          rotateY(((event.clientX - rect.left) / rect.width - 0.5) * 7);
        };
        const leave = () => {
          rotateX(0);
          rotateY(0);
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
          gsap.killTweensOf(art);
          gsap.set(art, { clearProps: "transform" });
        });
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    },
  );

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("portfolio:languagechange", refresh);
  document.fonts?.ready.then(refresh);
  return () => {
    window.removeEventListener("portfolio:languagechange", refresh);
    media.revert();
  };
}
