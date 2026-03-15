// pages/ProfilePage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/layout/MobileFrame";
import AvatarUpload from "../components/ui/AvatarUpload";
import Button from "../components/ui/Button";
import { useAuth } from "../store/AuthContext";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { currentUser, logout, updateAvatar } = useAuth();

  if (!currentUser) {
    navigate("/");
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <MobileFrame>
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-800">Account Settings</span>
      </div>

      <div className="flex-1 px-5 py-5">
        <div className="flex items-center gap-4 mb-5">
          <AvatarUpload
            preview={currentUser.avatar}
            onChange={updateAvatar}
            size="lg"
          />
          <div>
            <p className="text-base font-semibold text-gray-900">
              {currentUser.fullName}
            </p>
            <p className="text-sm text-gray-400">{currentUser.email}</p>
          </div>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed mb-6">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>

        <div className="space-y-3 mb-8">
          {currentUser.phone && (
            <ProfileRow label="Phone" value={currentUser.phone} />
          )}
          {currentUser.company && (
            <ProfileRow label="Company" value={currentUser.company} />
          )}
          <ProfileRow
            label="Agency"
            value={currentUser.isAgency === "yes" ? "Yes" : "No"}
          />
        </div>

        <Button variant="secondary" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </MobileFrame>
  );
}

function ProfileRow({ label, value }) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-xs text-gray-400 w-20 pt-0.5 shrink-0">{label}</span>
      <span className="text-sm text-gray-800 font-medium">{value}</span>
    </div>
  );
}
