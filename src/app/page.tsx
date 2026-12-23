import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Download,
  Plus,
  ChevronRight,
  Mouse,
} from "lucide-react";
import { site, services, experience, skills } from "@/content/site";
import Navigation from "@/components/navigation";
import Scene from "@/components/scene";
import Interactions from "@/components/interactions";

import Projects from "@/components/projects";
function Socials({ showEmail = false }: { showEmail?: boolean }) {
  return (
    <div className="social">
      {[
        ["LinkedIn", site.linkedin],
        ["WhatsApp", site.whatsapp],
        showEmail
          ? ["Email", "mailto:" + site.email]
          : ["Phone", "tel:" + site.phone],
      ].map(([name, url]) => (
        <a key={name} href={url}>
          {name}
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            name: site.title,
            description: site.description,
            inLanguage: "en-GB",
            url: site.url,
            mainEntity: {
              "@type": "Person",
              "@id": new URL("#person", site.url),
              name: site.name,
              jobTitle: "Frontend Developer",
              url: site.url,
              image: new URL("/profile.webp", site.url),
              sameAs: [site.linkedin],
              knowsAbout: [
                "React",
                "WordPress",
                "Figma",
                "JavaScript",
                "Tailwind CSS",
              ],
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Interactions />
      <Navigation />
      <main>
        <section id="home">
          <div className="wrap intro">
            <div className="hero">
              <div className="copy">
                <p className="status mono">
                  <span />
                  Available for freelance work
                </p>
                <h1>
                  Bhagirath <br />
                  <span>Halder.</span>
                </h1>
                <p className="role">
                  <ChevronRight aria-hidden="true" strokeWidth={3} />
                  <span>Frontend Developer</span>
                </p>
                <p className="lead">
                  I turn Figma designs into responsive WordPress websites, from
                  custom themes to online shops.
                </p>
                <div className="actions">
                  <a className="primary" href="#projects">
                    View projects <ArrowDown size={19} />
                  </a>
                  <a
                    className="secondary"
                    href="/resume.pdf"
                    download="Bhagirath-Halder.pdf"
                  >
                    <Download size={18} /> Download CV
                  </a>
                </div>
              </div>
              <Scene />
            </div>
            <div className="baseline">
              <a className="scroll mono" href="#projects">
                <Mouse size={19} /> Scroll to explore
              </a>
              <Socials showEmail />
            </div>
          </div>
        </section>
        <Projects />
        <section id="about" className="wrap blockSection about">
          <Image
            src="/profile.webp"
            width={650}
            height={650}
            sizes="(max-width: 760px) 89vw, 32vw"
            alt="Bhagirath Halder"
          />
          <div>
            <p className="index mono">{"//"} 02 — About</p>
            <h2>
              Behind the code<span>.</span>
            </h2>
            <p>
              I’m Bhagirath, a frontend developer with over three years of
              experience. I work with startups, agencies and businesses in the
              UK, the US and beyond. I care as much about how a website feels on
              a phone as I do about how it looks in Figma.
            </p>
            {experience.map(([date, company, job, description]) => (
              <div className="job" key={company}>
                <div>
                  <h3>{company}</h3>
                  <p>{job}</p>
                  {description && <p className="job-detail">{description}</p>}
                </div>
                <span className="mono dates">{date}</span>
              </div>
            ))}
            <section
              id="skills"
              className="mobile-skills"
              aria-labelledby="skills-title"
            >
              <h2 id="skills-title">
                Skills<span>.</span>
              </h2>
              <dl>
                {skills.map(([label, tools]) => (
                  <div key={label}>
                    <dt className="mono">{label}</dt>
                    <dd>{tools}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </section>
        <section id="services" className="wrap blockSection">
          <p className="index mono">{"//"} 03 — Services</p>
          <h2>
            Web development services<span>.</span>
          </h2>
          {services.map(([service, detail]) => (
            <details name="services" key={service}>
              <summary>
                {service}
                <Plus aria-hidden="true" />
              </summary>
              <div className="accordion-panel">
                <p>{detail}</p>
              </div>
            </details>
          ))}
        </section>
        <section id="contact" className="wrap blockSection">
          <p className="index mono">{"//"} 04 — Contact</p>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <a className="email" href={"mailto:" + site.email}>
            {site.email}
            <ArrowUpRight />
          </a>
          <div className="baseline">
            <Socials />
            <a className="scroll mono" href="#home">
              Back to top <ArrowUp size={18} />
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
