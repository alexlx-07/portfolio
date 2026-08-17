// C99X
import C99xDesktop from "../assects/c99x-desktop-1440.png";
import C99xTablet from "../assects/c99x-tablet-900.png";
import C99xPhone from "../assects/c99x-mobile-375.png";

// Code99 IT Academy
import Code99Desktop from "../assects/code99itacademy-desktop-1440.png";
import Code99Tablet from "../assects/code99itacademy-tablet-900.png";
import Code99Phone from "../assects/code99itacademy-mobile-375.png";

// KPK Interiors
import InteriorDesktop from "../assects/kpkinteriors-desktop-1440.png";
import InteriorTablet from "../assects/kpkinteriors-tablet-900.png";
import InteriorPhone from "../assects/kpkinteriors-mobile-375.png";

// SM Veg Mart
import SmDesktop from "../assects/smvegmart-desktop-1440.png";
import SmTablet from "../assects/smvegmart-tablet-900.png";
import SmPhone from "../assects/smvegmart-mobile-375.png";

const iconBase =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

export const skills = [
  {
    name: "React.js",
    group: "Frontend",
    icon: `${iconBase}/react/react-original.svg`,
  },
  {
    name: "JavaScript",
    group: "Frontend",
    icon: `${iconBase}/javascript/javascript-original.svg`,
  },
  {
    name: "HTML5",
    group: "Frontend",
    icon: `${iconBase}/html5/html5-original.svg`,
  },
  {
    name: "CSS3",
    group: "Frontend",
    icon: `${iconBase}/css3/css3-original.svg`,
  },
  {
    name: "Node.js",
    group: "Backend",
    icon: `${iconBase}/nodejs/nodejs-original.svg`,
  },
  {
    name: "Express.js",
    group: "Backend",
    icon: `${iconBase}/express/express-original.svg`,
  },
  {
    name: "MongoDB",
    group: "Database",
    icon: `${iconBase}/mongodb/mongodb-original.svg`,
  },
  {
    name: "REST API",
    group: "Backend",
    icon: `${iconBase}/openapi/openapi-original.svg`,
  },
  {
    name: "GSAP",
    group: "Motion",
    icon: "https://cdn.simpleicons.org/gsap/88CE02",
  },
  {
    name: "GitHub",
    group: "Workflow",
    icon: `${iconBase}/github/github-original.svg`,
  },
  {
    name: "Responsive",
    group: "Frontend",
    icon: `${iconBase}/chrome/chrome-original.svg`,
  },
  {
    name: "Postman",
    group: "API Testing",
    icon: "https://cdn.simpleicons.org/postman/FF6C37",
  },
  {
    name: "Git",
    group: "Workflow",
    icon: `${iconBase}/git/git-original.svg`,
  },
  {
    name: "VS Code",
    group: "Development Tool",
    icon: `${iconBase}/vscode/vscode-original.svg`,
  },
];

export const projects = [
  {
    n: "01",
    name: "C99X",
    kind: "Digital Studio",
    summary:
      "A modern agency experience shaped around services, motion and conversion-focused storytelling.",
    tags: ["React", "Motion", "UI"],
    url: "https://c99x.com/",
    screens: {
      desktop: C99xDesktop,
      tablet: C99xTablet,
      mobile: C99xPhone,
    },
    accent: "#54a7ff",
  },
  {
    n: "02",
    name: "Code99 IT Academy",
    kind: "Education Platform",
    summary:
      "A responsive learning platform that presents programs, outcomes and student opportunities clearly.",
    tags: ["React", "Responsive", "Frontend"],
    url: "https://code99itacademy.com/",
    screens: {
      desktop: Code99Desktop,
      tablet: Code99Tablet,
      mobile: Code99Phone,
    },
    accent: "#ff806c",
  },
  {
    n: "03",
    name: "SM Veg Mart",
    kind: "E-commerce Frontend",
    summary:
      "A fresh, mobile-first commerce experience designed to make browsing everyday produce effortless.",
    tags: ["Commerce", "Mobile", "Frontend"],
    url: "https://smvegmart.com/",
    screens: {
      desktop: SmDesktop,
      tablet: SmTablet,
      mobile: SmPhone,
    },
    accent: "#76d55b",
  },
  {
    n: "04",
    name: "KPK Interiors",
    kind: "Interior Portfolio",
    summary:
      "An elegant portfolio that gives interior spaces room to breathe across every screen size.",
    tags: ["Responsive", "SEO", "Frontend"],
    url: "https://kpkinteriors.in/",
    screens: {
      desktop: InteriorDesktop,
      tablet: InteriorTablet,
      mobile: InteriorPhone,
    },
    accent: "#e4b47c",
  },
];