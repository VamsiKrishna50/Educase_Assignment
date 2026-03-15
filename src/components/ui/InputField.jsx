// components/ui/InputField.jsx
import React, { useState } from "react";

/**
 * Floating-label input matching the Figma designs.
 * Props:
 *   label        — field label (shown as floating label)
 *   required     — show red asterisk
 *   type         — input type (text, email, password, tel)
 *   value        — controlled value
 *   onChange     — change handler
 *   error        — validation error string
 *   placeholder  — optional placeholder
 */
export default function InputField({
  label,
  required = false,
  type = "text",
  value,
  onChange,
  error = "",
  placeholder = "",
  name,
}) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value?.length > 0;

  return (
    <div className="mb-4">
      <div className="relative border border-gray-300 rounded-md px-3 pt-3 pb-2 focus-within:border-[#6C25FF] transition-colors">
        {/* Floating label */}
        <label
          className={`absolute left-3 transition-all duration-150 pointer-events-none select-none ${
            isActive
              ? "top-1.5 text-[11px] text-[#6C25FF] font-medium"
              : "top-3 text-sm text-gray-400"
          }`}
        >
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>

        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={isActive ? placeholder : ""}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full pt-3 text-sm text-gray-800 bg-transparent outline-none placeholder-gray-300"
          autoComplete="off"
        />
      </div>

      {/* Error message */}
      {error && (
        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
}
