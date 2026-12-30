
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLElement> & {
  title?: string;
  description?: string;
  theme?: "student" | "teacher";
};

export default function Card({
  title,
  description,
  children,
  theme = "student",
  className = "",
  ...props
}: CardProps) {
  return (
    <section
      className={`common-card ui-theme-${theme} rounded-2xl border-2 p-6 shadow-lg ${className}`}
      {...props}
    >
      {title && (
        <h2 className="mb-3 text-2xl font-bold">
          {title}
        </h2>
      )}

      {description && (
        <p className="common-card__description mb-4 text-base leading-relaxed">
          {description}
        </p>
      )}

      {children}
    </section>
  );
}
