// pages/SignupPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/layout/MobileFrame";
import InputField from "../components/ui/InputField";
import Button from "../components/ui/Button";
import RadioGroup from "../components/ui/RadioGroup";
import AvatarUpload from "../components/ui/AvatarUpload";
import {
  validateFullName,
  validatePhone,
  validateEmail,
  validatePassword,
  validateCompany,
} from "../utils/validators";
import { useAuth } from "../store/AuthContext";

const AGENCY_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "yes",
    avatar: null,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validators = {
    fullName: validateFullName,
    phone: validatePhone,
    email: validateEmail,
    password: validatePassword,
    company: validateCompany,
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validators[field]?.(val) || "" }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validators[field]?.(form[field]) || "",
    }));
  };

  const handleAvatar = (base64) => {
    setForm((prev) => ({ ...prev, avatar: base64 }));
  };

  const handleSubmit = () => {
    const fields = ["fullName", "phone", "email", "password", "company"];
    const newTouched = fields.reduce((acc, f) => ({ ...acc, [f]: true }), {});
    const newErrors = fields.reduce(
      (acc, f) => ({ ...acc, [f]: validators[f]?.(form[f]) || "" }),
      {}
    );
    setTouched(newTouched);
    setErrors(newErrors);

    const hasErrors = fields.some((f) => newErrors[f]);
    if (hasErrors) return;

    signup({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      password: form.password,
      company: form.company.trim(),
      isAgency: form.isAgency,
      avatar: form.avatar,
    });

    navigate("/profile");
  };

  return (
    <MobileFrame>
      <div className="flex-1 flex flex-col px-6 pt-6 pb-8 overflow-y-auto">
        {/* Avatar upload row */}
        <div className="flex items-center gap-4 mb-6">
          <AvatarUpload preview={form.avatar} onChange={handleAvatar} size="lg" />
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-tight">
              Create your
              <br />
              PopX account
            </h1>
          </div>
        </div>

        <InputField
          label="Full Name"
          required
          type="text"
          name="fullName"
          value={form.fullName}
          onChange={handleChange("fullName")}
          onBlur={handleBlur("fullName")}
          error={touched.fullName ? errors.fullName : ""}
        />
        <InputField
          label="Phone number"
          required
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange("phone")}
          onBlur={handleBlur("phone")}
          error={touched.phone ? errors.phone : ""}
        />
        <InputField
          label="Email address"
          required
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange("email")}
          onBlur={handleBlur("email")}
          error={touched.email ? errors.email : ""}
        />
        <InputField
          label="Password"
          required
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange("password")}
          onBlur={handleBlur("password")}
          error={touched.password ? errors.password : ""}
        />
        <InputField
          label="Company name"
          type="text"
          name="company"
          value={form.company}
          onChange={handleChange("company")}
          onBlur={handleBlur("company")}
          error={touched.company ? errors.company : ""}
        />

        <RadioGroup
          label="Are you an Agency?"
          required
          options={AGENCY_OPTIONS}
          value={form.isAgency}
          onChange={(val) => setForm((prev) => ({ ...prev, isAgency: val }))}
        />

        <div className="mt-4">
          <Button variant="primary" onClick={handleSubmit}>
            Create Account
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
