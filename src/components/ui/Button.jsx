// components/ui/Button.jsx
import React from "react";

/**
 * variant: "primary" | "secondary"
 * disabled: bool
 * onClick, type, className — standard props
 */
export default function Button({
  children,
  variant = "primary",
  disabled = false,
  onClick,
  type = "button",
  className = "",
}) {
  const base =
    "w-full py-3 rounded-md text-sm font-semibold transition-all duration-200 focus:outline-none";

  const styles = {
    primary: disabled
      ? "bg-gray-300 text-gray-400 cursor-not-allowed"
      : "bg-[#6C25FF] text-white hover:bg-[#5a1ee0] active:scale-[0.98]",
    secondary:
      "bg-[#EDE8FF] text-[#6C25FF] hover:bg-[#ddd6ff] active:scale-[0.98]",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
