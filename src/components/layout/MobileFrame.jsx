// components/layout/MobileFrame.jsx
import React from "react";

/**
 * Centers content in a white card — mimics the mobile frame from the Figma designs.
 * On small screens it fills the viewport; on larger screens it sits centered.
 */
export default function MobileFrame({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-sm min-h-[600px] rounded-2xl shadow-md flex flex-col overflow-hidden"
        style={{ minHeight: "600px" }}
      >
        {children}
      </div>
    </div>
  );
}
