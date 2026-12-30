import { ArrowRight } from "@phosphor-icons/react";
import { type ReactNode } from "react";
import "./Button.css";

interface ButtonProps {
  label?: string;
  variant?: "filled" | "outline" | "outline white" | "light";
  size?: "default" | "large";
  icon?: ReactNode;
  showIcon?: boolean;
  disabled?: boolean;
  /** Com href, o botão vira link e abre em outra aba. */
  href?: string;
  onClick?: () => void;
}

export default function Button({
  label = "button",
  variant = "filled",
  size = "default",
  icon,
  showIcon = true,
  disabled = false,
  href,
  onClick,
}: ButtonProps) {
  const className = [
    "btn",
    `btn--${variant.replace(" ", "-")}`,
    size === "large" ? "btn--large" : "",
    disabled ? "btn--disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const resolvedIcon = icon ?? <ArrowRight size={18} weight="regular" aria-hidden="true" />;

  const content = (
    <>
      {showIcon && resolvedIcon}
      <span className="btn__label">{label}</span>
    </>
  );

  if (href && !disabled) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button
      className={className}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {content}
    </button>
  );
}
