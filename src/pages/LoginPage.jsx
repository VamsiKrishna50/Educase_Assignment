// pages/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/layout/MobileFrame";
import InputField from "../components/ui/InputField";
import Button from "../components/ui/Button";
import { validateEmail, validatePassword } from "../utils/validators";
import { useAuth } from "../store/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [touched, setTouched] = useState({});

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]:
          field === "email" ? validateEmail(val) : validatePassword(val),
      }));
    }
    setServerError("");
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]:
        field === "email"
          ? validateEmail(form[field])
          : validatePassword(form[field]),
    }));
  };

  const isValid =
    !validateEmail(form.email) && !validatePassword(form.password);

  const handleSubmit = () => {
    // Touch all fields to show errors
    setTouched({ email: true, password: true });
    const emailErr = validateEmail(form.email);
    const passErr = validatePassword(form.password);
    setErrors({ email: emailErr, password: passErr });
    if (emailErr || passErr) return;

    const result = login(form.email, form.password);
    if (result.success) {
      navigate("/profile");
    } else {
      setServerError(result.message);
    }
  };

  return (
    <MobileFrame>
      <div className="flex-1 flex flex-col px-6 pt-8 pb-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Signin to your
          <br />
          PopX account
        </h1>
        <p className="text-sm text-gray-400 mb-8 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <InputField
          label="Email Address"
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

        {serverError && (
          <p className="text-xs text-red-500 mb-3 flex items-center gap-1">
            <span>⚠</span> {serverError}
          </p>
        )}

        <div className="mt-auto pt-4">
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={false}
          >
            Login
          </Button>
        </div>
      </div>
    </MobileFrame>
  );
}
