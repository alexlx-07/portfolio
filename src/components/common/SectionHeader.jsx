import "./SectionHeader.css";

export default function SectionHeader({ eyebrow, title, accent, description }) {
  return <><div className="section-label">{eyebrow}</div><div className="section-head"><h2>{title} <em>{accent}</em></h2><p>{description}</p></div></>;
}
