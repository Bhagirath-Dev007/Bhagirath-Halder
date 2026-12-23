import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { projects, moreProjects } from "@/content/site";

export default function Projects() {
  return (
    <section
      className="wrap blockSection"
      id="projects"
      aria-labelledby="projects-title"
    >
      <p className="index mono">{"//"} 01 — Projects</p>
      <h2 id="projects-title">
        Selected work<span>.</span>
      </h2>
      <p className="work-intro">
        I worked on these websites as a frontend developer at{" "}
        <strong>Nightowl Tech Solutions</strong>. The projects range from
        WordPress product catalogues to healthcare consulting sites built with
        Wix Studio.
      </p>
      <div className="work-grid">
        {projects.map(
          ({ name, tech, category, text, url, image, alt }, index) => (
            <article className="project" key={name}>
              <a
                href={url}
                aria-label={"Visit " + name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="preview">
                  <Image
                    src={image}
                    alt={alt}
                    width={1000}
                    height={625}
                    sizes="(max-width:760px) 89vw, (max-width:1700px) 43vw, 735px"
                  />
                </div>
                <p className="mono">
                  <span aria-hidden="true">0{index + 1} / </span>
                  {tech && tech + " · "}
                  {category}
                </p>
                <h3>
                  {name}
                  <ArrowUpRight aria-hidden="true" />
                </h3>
              </a>
              <p>{text}</p>
            </article>
          ),
        )}
      </div>
      <details className="project-list">
        <summary>
          More projects ({moreProjects.length})<Plus aria-hidden="true" />
        </summary>
        <div className="accordion-panel">
          <ul>
            {moreProjects.map(({ name, url, tech, category, preview }) => {
              const label = (
                <>
                  <span>{name}</span>
                  <span>{category}</span>
                  <span className="mono">
                    {tech}
                    {preview ? " · Preview" : ""}
                  </span>
                </>
              );
              return (
                <li key={name}>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel={
                        preview
                          ? "nofollow noopener noreferrer"
                          : "noopener noreferrer"
                      }
                    >
                      {label}
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </a>
                  ) : (
                    <div>{label}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </details>
    </section>
  );
}
