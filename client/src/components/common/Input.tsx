import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = ({ label, id, className = "", ...props }: InputProps) => {
  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-white"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        className={`
          h-11
          w-full
          rounded-lg
          border
          border-white/15
          bg-white/[0.04]
          px-3
          text-white
          outline-none
          placeholder:text-white/30
          focus:border-[#acff9f]/60
          focus:ring-2
          focus:ring-[#acff9f]/20
          ${className}
        `}
        {...props}
      />
    </div>
  );
};

export default Input;