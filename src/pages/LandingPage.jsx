// pages/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/layout/MobileFrame";
import Button from "../components/ui/Button";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      {/* Spacer top area (blank like the design) */}
      <div className="flex-1 bg-white" />

      {/* Bottom content section */}
      <div className="px-6 pb-10 pt-6 bg-white">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to PopX</h1>
        <p className="text-sm text-gray-400 mb-8 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <div className="flex flex-col gap-3">
          <Button variant="primary" onClick={() => navigate("/signup")}>
            Create Account
          </Button>
          <Button variant="secondary" onClick={() => navigate("/login")}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
