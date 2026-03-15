// components/ui/RadioGroup.jsx
import React from "react";

/**
 * Radio button group.
 * Props:
 *   label    — group label
 *   options  — array of { value, label }
 *   value    — currently selected value
 *   onChange — change handler (receives value string)
 *   required — show asterisk
 */
export default function RadioGroup({ label, options = [], value, onChange, required = false }) {
  return (
    <div className="mb-4">
      <p className="text-sm text-gray-500 mb-2">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </p>
      <div className="flex items-center gap-6">
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="accent-[#6C25FF] w-4 h-4"
            />
            <span className="text-sm text-gray-700">{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
