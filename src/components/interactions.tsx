"use client";
import { useEffect, useRef } from "react";
import { setupScroll } from "@/lib/scroll";

export default function Interactions() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = cursor.current;
    if (!node) return;
    const enabled = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    function start() {
      const destroy = setupScroll();
      const hide = () => {
        node!.hidden = true;
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return hide();
        node!.hidden = false;
        node!.style.transform =
          "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", hide);
      window.addEventListener("blur", hide);
      window.addEventListener("keydown", hide);
      return () => {
        hide();
        destroy();
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", hide);
        window.removeEventListener("blur", hide);
        window.removeEventListener("keydown", hide);
      };
    }
    let stop = enabled.matches ? start() : undefined;
    const sync = () => {
      stop?.();
      stop = enabled.matches ? start() : undefined;
    };
    enabled.addEventListener("change", sync);
    return () => {
      enabled.removeEventListener("change", sync);
      stop?.();
    };
  }, []);
  return <div hidden ref={cursor} className="reticle" aria-hidden="true" />;
}
