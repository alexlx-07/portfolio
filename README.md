# Alex Portfolio — Component-Based React JS

## Structure

```text
src/
├── components/
│   ├── common/       Reusable ButtonLink, SectionHeader, SkillCard, DeviceMockup
│   └── sections/     Navbar, Hero, About, Skills, Projects, Contact, Footer
├── data/             Shared skills and projects data
├── App.jsx
├── main.jsx
├── styles.css        Global tokens and layout
└── theme.css         Shared visual theme
```

Every section and reusable component has its own JSX and CSS file.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
