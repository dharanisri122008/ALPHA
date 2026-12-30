
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  title?: string;
  description?: string;
};

export default function Card({
  title,
  description,
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <section
      className={`rounded-2xl border-2 border-[#DEC9FF]/70 bg-[#171A35] p-6 shadow-lg ${className}`}
      {...props}
    >
      {title && (
        <h2 className="mb-3 text-2xl font-bold text-[#F7F5FF]">
          {title}
        </h2>
      )}

      {description && (
        <p className="mb-4 text-base leading-relaxed text-[#C5CDE9]">
          {description}
        </p>
      )}

      {children}
    </section>
  );
}
