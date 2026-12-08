import { ArrowUpRight } from "lucide-react";
import { images, school, whatsapp } from "../data/content";

export function Brand({ footer = false }) {
  return (
    <a
      className={`brand${footer ? " brand-footer" : ""}`}
      href="#inicio"
      aria-label={`${school.name} — início`}
    >
      <span className="brand-mark">
        <img src={images.logo} width="202" height="183" alt="" />
      </span>
      <span className="brand-name">
        Colégio Batista<strong>Inovação</strong>
      </span>
    </a>
  );
}

export function Button({
  children,
  href = whatsapp(),
  variant = "primary",
  className = "",
  arrow = true,
  ...props
}) {
  const external = href.startsWith("http");
  return (
    <a
      className={`button button-${variant} ${className}`}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      <span>{children}</span>
      {arrow && <ArrowUpRight size={19} aria-hidden="true" />}
    </a>
  );
}

export function SectionTitle({
  eyebrow,
  children,
  description,
  centered = false,
  light = false,
}) {
  return (
    <div
      className={`section-title${centered ? " centered" : ""}${light ? " light" : ""}`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{children}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
