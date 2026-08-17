import "./ButtonLink.css";

export default function ButtonLink({ href, children, variant="solid", external=false }) {
  return <a className={`${variant}-btn`} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>{children}</a>;
}
