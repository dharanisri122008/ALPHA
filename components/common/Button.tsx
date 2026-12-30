
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  theme?: "student" | "teacher";
};

export default function Button({
  children,
  variant = "primary",
  theme = "student",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const baseStyles =
    "common-button inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl px-6 py-3 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <button
      type={type}
      className={`${baseStyles} ui-theme-${theme} common-button--${variant} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
