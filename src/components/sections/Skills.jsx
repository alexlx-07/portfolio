import { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

import SectionHeader from "../common/SectionHeader";
import SkillCard from "../common/SkillCard";
import { skills } from "../../data/portfolioData";

import "./Skills.css";

gsap.registerPlugin(MotionPathPlugin);

const getDensityClass = (count) => {
  if (count <= 6) return "skill-density-large";
  if (count <= 10) return "skill-density-medium";
  return "skill-density-small";
};

export default function Skills() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);

  const validSkills = useMemo(() => {
    return skills.filter(
      (skill) => skill?.name && skill?.group && skill?.icon
    );
  }, []);

  const skillCount = validSkills.length;
  const densityClass = getDensityClass(skillCount);

  useLayoutEffect(() => {
    if (!sectionRef.current || !pathRef.current || skillCount === 0) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const context = gsap.context(() => {
      const cards = gsap.utils.toArray(".infinity-skill-card");
      const path = pathRef.current;

      // Place every card evenly around the complete infinity path.
      cards.forEach((card, index) => {
        const startPosition = index / skillCount;

        gsap.set(card, {
          motionPath: {
            path,
            align: path,
            alignOrigin: [0.5, 0.5],
            start: startPosition,
            end: startPosition,
          },
        });
      });

      if (reducedMotion) return;

      // Animate the dashed line.
      gsap.to(".infinity-flow", {
        strokeDashoffset: -280,
        duration: 7,
        repeat: -1,
        ease: "none",
      });

      // Move all cards along the same infinity path.
      cards.forEach((card, index) => {
        const startPosition = index / skillCount;

        gsap.to(card, {
          motionPath: {
            path,
            align: path,
            alignOrigin: [0.5, 0.5],
            autoRotate: false,
            start: startPosition,
            end: startPosition + 1,
          },
          duration: 24,
          repeat: -1,
          ease: "none",
        });
      });
    }, sectionRef);

    return () => context.revert();
  }, [skillCount]);

  if (skillCount === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className={`skills-section section ${densityClass}`}
      id="skills"
      style={{ "--skill-count": skillCount }}
    >
      <SectionHeader
        eyebrow="Complete toolkit"
        title="Technical"
        accent="Skills"
        description="Every technology travels continuously along one responsive infinity path."
      />

      <div className="infinity-skill-stage">
        <svg
          className="skills-infinity-svg"
          viewBox="0 0 1000 460"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="skillInfinityGradient"
              x1="0"
              x2="1"
            >
              <stop offset="0%" stopColor="#20b7a4" />
              <stop offset="50%" stopColor="#ff806c" />
              <stop offset="100%" stopColor="#20b7a4" />
            </linearGradient>
          </defs>

          <path
            className="infinity-rail"
            d="
              M 105 230
              C 105 55, 320 55, 500 230
              C 680 405, 895 405, 895 230
              C 895 55, 680 55, 500 230
              C 320 405, 105 405, 105 230
            "
          />

          <path
            ref={pathRef}
            className="infinity-flow"
            d="
              M 105 230
              C 105 55, 320 55, 500 230
              C 680 405, 895 405, 895 230
              C 895 55, 680 55, 500 230
              C 320 405, 105 405, 105 230
            "
          />
        </svg>

        {validSkills.map((skill, index) => (
          <SkillCard
            key={`${skill.name}-${index}`}
            skill={skill}
            index={index}
          />
        ))}
      </div>

      <div className="skill-summary">
        <span>Frontend development</span>
        <span>Backend systems</span>
        <span>Database design</span>
        <span>Tools and workflow</span>
      </div>
    </section>
  );
}