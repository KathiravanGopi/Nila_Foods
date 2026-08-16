import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

const Button = ({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2";

  const variants = {
    primary:
      "bg-[#acff9f] text-black hover:bg-[#9df08f] focus-visible:ring-[#acff9f]",
    secondary:
      "border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12] focus-visible:ring-white/40",
    danger:
      "bg-red-500 text-white hover:bg-red-400 focus-visible:ring-red-400",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    />
  );
};

export default Button;