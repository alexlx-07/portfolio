import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SectionHeader from "../common/SectionHeader.jsx";
import DeviceMockup from "../common/DeviceMockup.jsx";
import { projects } from "../../data/portfolioData.js";

import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const projectsRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const context = gsap.context(() => {
      const projectStories = gsap.utils.toArray(".project-story");

      projectStories.forEach((story) => {
        const copy = story.querySelector(".project-story-copy");
        const laptop = story.querySelector(".device-laptop");
        const tablet = story.querySelector(".device-tablet");
        const phone = story.querySelector(".device-phone");

        gsap
          .timeline({
            scrollTrigger: {
              trigger: story,
              start: "top 78%",
              end: "bottom 35%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
          .from(
            copy,
            {
              x: -70,
              opacity: 0,
              ease: "power2.out",
            },
            0
          )
          .from(
            laptop,
            {
              y: 100,
              scale: 0.8,
              opacity: 0,
              ease: "power2.out",
            },
            0
          )
          .from(
            tablet,
            {
              x: 140,
              opacity: 0,
              ease: "power2.out",
            },
            0.12
          )
          .from(
            phone,
            {
              x: -120,
              y: 60,
              opacity: 0,
              ease: "power2.out",
            },
            0.18
          );
      });
    }, projectsRef);

    ScrollTrigger.refresh();

    return () => {
      context.revert();
    };
  }, []);

  const totalProjects = String(projects.length).padStart(2, "0");

  return (
    <section
      ref={projectsRef}
      className="projects"
      id="projects"
    >
      <div className="projects-heading section">
        <SectionHeader
          eyebrow="Responsive projects"
          title="Built for"
          accent="Every Screen"
          description="Four live projects presented across desktop, tablet and mobile devices."
        />
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <article
            className="project-story"
            key={project.n}
            data-index={project.n}
            style={{
              "--project-accent": project.accent,
            }}
          >
            <div className="project-story-copy">
              <span className="project-count">
                {project.n} / {totalProjects}
              </span>

              <small className="project-kind">
                {project.kind}
              </small>

              <h3>{project.name}</h3>

              <p>{project.summary}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <b key={`${project.n}-${tag}`}>
                    {tag}
                  </b>
                ))}
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} live website`}
              >
                View live project
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div
              className="device-stage"
              aria-label={`${project.name} responsive website previews`}
            >
              <DeviceMockup
                type="laptop"
                project={project}
              />

              <DeviceMockup
                type="tablet"
                project={project}
              />

              <DeviceMockup
                type="phone"
                project={project}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}