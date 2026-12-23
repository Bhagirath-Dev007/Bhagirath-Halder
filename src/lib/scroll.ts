import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Keep anchor targets in sync with wheel inertia without intercepting native focus or history.
export function setupScroll() {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.135,
    allowNestedScroll: true,
    syncTouch: false,
    smoothKeyboard: false,
  });
  const interrupt = () => {
    if (lenis.isScrolling === "smooth") lenis.reset();
  };
  window.addEventListener("keydown", interrupt);
  window.addEventListener("pointerdown", interrupt);
  return () => {
    window.removeEventListener("keydown", interrupt);
    window.removeEventListener("pointerdown", interrupt);
    lenis.destroy();
  };
}
