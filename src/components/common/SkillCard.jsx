import "./SkillCard.css";

export default function SkillCard({ skill, index }) {
  return (
    <article
      className="infinity-skill-card"
      aria-label={`${skill.name}, ${skill.group}`}
    >
      <span className="skill-number">
        {String(index + 1).padStart(2, "0")}
      </span>

      <img
        src={skill.icon}
        alt=""
        loading="lazy"
        draggable="false"
      />

      <strong>{skill.name}</strong>
      <small>{skill.group}</small>
    </article>
  );
}