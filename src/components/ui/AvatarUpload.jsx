// components/ui/AvatarUpload.jsx
import React, { useRef } from "react";

/**
 * Circular avatar upload button.
 * Props:
 *   preview  — base64 image string or null
 *   onChange — called with base64 string when user picks a file
 *   size     — "sm" | "lg" (default "lg")
 */
export default function AvatarUpload({ preview, onChange, size = "lg" }) {
  const inputRef = useRef(null);

  const dimensions = size === "lg" ? "w-20 h-20" : "w-14 h-14";
  const iconSize = size === "lg" ? "w-5 h-5" : "w-3.5 h-3.5";
  const badgePos = size === "lg" ? "bottom-0 right-0" : "-bottom-0.5 -right-0.5";

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => onChange(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`${dimensions} rounded-full overflow-hidden border-2 border-[#6C25FF] bg-gray-100 flex items-center justify-center hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-[#6C25FF]`}
      >
        {preview ? (
          <img src={preview} alt="Profile" className="w-full h-full object-cover" />
        ) : (
          <svg
            className={`${iconSize} text-gray-400`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        )}
      </button>

      {/* Edit badge */}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`absolute ${badgePos} w-6 h-6 bg-[#6C25FF] rounded-full flex items-center justify-center hover:bg-[#5a1ee0] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6C25FF]`}
      >
        <svg
          className="w-3 h-3 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2a2 2 0 01.586-1.414z"
          />
        </svg>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}
