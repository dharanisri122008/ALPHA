
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const baseStyles =
    "min-h-12 min-w-12 rounded-xl px-6 py-3 font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200 disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary: "bg-[#A8F1FF] text-[#10152B] hover:bg-[#DEC9FF]",
    secondary:
      "border-2 border-[#DEC9FF] bg-transparent text-[#F7F5FF] hover:bg-[#DEC9FF]/15",
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
