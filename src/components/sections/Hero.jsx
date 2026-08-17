// import {useLayoutEffect,useRef} from "react";import gsap from "gsap";import ButtonLink from "../common/ButtonLink.jsx";import "./Hero.css";
// export default function Hero(){const ref=useRef(null);useLayoutEffect(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=gsap.context(()=>{gsap.timeline().from(".hero-copy>*",{y:40,opacity:0,stagger:.09,duration:.65}).from(".portrait-wrap",{scale:.76,opacity:0,rotate:8,duration:1,ease:"back.out(1.3)"},"-=.6");gsap.to(".orbit",{rotate:360,duration:28,repeat:-1,ease:"none"})},ref);return()=>c.revert()},[]);return <section ref={ref} className="hero" id="home"><div className="hero-glow"/><div className="hero-copy"><span className="status"><i/> AVAILABLE FOR WORK</span><h1>Hi, I&apos;m<br/><em>Alex</em></h1><h2>Full Stack Developer<span className="caret"/></h2><p>Building responsive, high-performance web applications from Chennai. React · Node.js · Express · MongoDB—solutions that look sharp and work reliably.</p><div className="hero-actions"><ButtonLink href="#contact">Hire Me</ButtonLink><ButtonLink href="#projects" variant="outline">View My Work</ButtonLink></div></div><div className="portrait-area"><div className="orbit"><i/><i/><i/><i/><i/><i/></div><div className="portrait-wrap"><div className="portrait"><div className="head"/><div className="body"/><strong>AX</strong></div></div><div className="exp-badge"><b>1+</b><span>Years exp.</span></div><div className="open-badge"><i/><b>Open to work</b><small>Full time · Freelance</small></div></div></section>}

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import Alex from "../../assects/Alex.png";
import ButtonLink from "../common/ButtonLink.jsx";

import "./Hero.css";

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline
        .from(".hero-copy > *", {
          y: 40,
          opacity: 0,
          stagger: 0.09,
          duration: 0.65,
          ease: "power3.out",
        })
        .from(
          ".portrait-wrap",
          {
            scale: 0.76,
            opacity: 0,
            rotation: 8,
            duration: 1,
            ease: "back.out(1.3)",
          },
          "-=0.6"
        );

      gsap.to(".orbit", {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-glow", {
        scale: 1.15,
        opacity: 0.8,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-copy">
        <span className="status">
          <i />
          AVAILABLE FOR WORK
        </span>

        <h1>
          Hi, I&apos;m
          <br />
          <em>Alex</em>
        </h1>

        <h2>
          Full Stack Developer
          <span className="caret" />
        </h2>

        <p>
          Building responsive, high-performance web applications from Chennai.
          React · Node.js · Express · MongoDB—solutions that look sharp and work
          reliably.
        </p>

        <div className="hero-actions">
          <ButtonLink href="#contact">Hire Me</ButtonLink>

          <ButtonLink href="#projects" variant="outline">
            View My Work
          </ButtonLink>
        </div>
      </div>

      <div className="portrait-area">
        <div className="orbit" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="portrait-wrap">
          <div className="portrait">
            <img
              src={Alex}
              alt="Alex, Full Stack Developer"
              className="portrait-image"
            />
          </div>
        </div>

        <div className="exp-badge">
          <b>1+</b>
          <span>Years experience</span>
        </div>

        <div className="open-badge">
          <i />
          <div>
            <b>Open to work</b>
            <small>Full-time · Freelance</small>
          </div>
        </div>
      </div>
    </section>
  );
}