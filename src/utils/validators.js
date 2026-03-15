// utils/validators.js

export function validateFullName(value) {
  if (!value.trim()) return "Full name is required.";
  if (value.trim().length < 2) return "Name must be at least 2 characters.";
  if (!/^[a-zA-Z\s'-]+$/.test(value.trim()))
    return "Name can only contain letters, spaces, hyphens, or apostrophes.";
  return "";
}

export function validatePhone(value) {
  if (!value.trim()) return "Phone number is required.";
  const digits = value.replace(/\D/g, "");
  if (digits.length < 10) return "Enter a valid 10-digit phone number.";
  if (digits.length > 13) return "Phone number is too long.";
  return "";
}

export function validateEmail(value) {
  if (!value.trim()) return "Email address is required.";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value.trim())) return "Enter a valid email address.";
  return "";
}

export function validatePassword(value) {
  if (!value) return "Password is required.";
  if (value.length < 6) return "Password must be at least 6 characters.";
  return "";
}

export function validateCompany(value) {
  // Optional field — no error if empty
  if (value && value.trim().length > 0 && value.trim().length < 2)
    return "Company name must be at least 2 characters.";
  return "";
}
