"use client";
import { useEffect, useState } from "react";
import {
  House,
  PanelsTopLeft,
  UserRound,
  CodeXml,
  Layers,
  ArrowUpRight,
} from "lucide-react";
const tabs = [
  ["Home", House],
  ["Projects", PanelsTopLeft],
  ["About", UserRound],
  ["Skills", CodeXml],
  ["Services", Layers],
] as const;
export default function Navigation() {
  const [active, setActive] = useState("home");
  function navigateToContact() {
    // Settle the section above Contact before the browser measures the anchor.
    document.querySelectorAll(".accordion-panel").forEach((panel) => {
      panel.getAnimations().forEach((animation) => animation.finish());
    });
  }
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main > section[id], #skills"),
    ).reverse();
    const track = () => {
      const atEnd =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.find(
        (el) =>
          el.getClientRects().length > 0 &&
          el.getBoundingClientRect().top <= Math.max(100, innerHeight * 0.32),
      );
      setActive(atEnd ? "contact" : (current?.id ?? "home"));
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  return (
    <header>
      <div className="wrap bar">
        <a href="#home" className="brand" aria-label="Bhagirath Halder home">
          <span>&lt;</span>BH<span>/&gt;</span>
        </a>
        <nav aria-label="Portfolio">
          {tabs.map(([name, Icon]) => (
            <a
              key={name}
              className={name === "Skills" ? "mobile-skills" : undefined}
              aria-current={
                active === name.toLowerCase() ? "location" : undefined
              }
              href={"#" + name.toLowerCase()}
            >
              <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
              {name}
            </a>
          ))}
        </nav>
        <a
          className="talk"
          href="#contact"
          aria-current={active === "contact" ? "location" : undefined}
          onClick={navigateToContact}
        >
          Let’s talk <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
