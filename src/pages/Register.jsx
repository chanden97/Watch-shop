import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  Camera,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  Trash2,
  UserRound,
} from "lucide-react";
import watchImage from "../assets/watch/rolex/rolex1.png";
import UserAvatar from "../components/UserAvatar";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { processProfileImageFile } from "../utils/profileImage";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  acceptedTerms: false,
};

function getPasswordStrength(password) {
  if (!password) return null;

  const checks = [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;

  if (password.length >= 12 && score === 4) return "strong";
  if (password.length >= 8 && score >= 3) return "medium";
  return "weak";
}

function FormField({ id, label, icon: Icon, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-[#f4ead5]"
      >
        {label}
      </label>
      <div className="group relative">
        <Icon
          aria-hidden="true"
          size={18}
          strokeWidth={1.6}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#e8d5a3]/45 transition-colors group-focus-within:text-[#d4af37]"
        />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-200">
          {error}
        </p>
      )}
    </div>
  );
}

function PasswordInput({
  id,
  label,
  value,
  onChange,
  visible,
  onToggle,
  error,
  autoComplete,
}) {
  return (
    <FormField id={id} label={label} icon={LockKeyhole} error={error}>
      <input
        id={id}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        placeholder="At least 8 characters"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded-xl border border-[#e8d5a3]/20 bg-[#180f0b]/55 py-3.5 pl-11 pr-12 text-sm text-[#fffaf0] outline-none transition duration-200 placeholder:text-[#e8d5a3]/35 hover:border-[#e8d5a3]/35 focus:border-[#d4af37]/75 focus:bg-[#180f0b]/75 focus:ring-4 focus:ring-[#d4af37]/10"
      />
      <button
        type="button"
        onClick={onToggle}
        aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        aria-pressed={visible}
        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#e8d5a3]/55 transition hover:bg-white/5 hover:text-[#e8d5a3] focus-visible:outline-2 focus-visible:outline-[#d4af37]"
      >
        {visible ? (
          <EyeOff aria-hidden="true" size={18} />
        ) : (
          <Eye aria-hidden="true" size={18} />
        )}
      </button>
    </FormField>
  );
}

export default function Register() {
  const { isAuthenticated, register } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(initialForm);
  const [profilePicture, setProfilePicture] = useState("");
  const [pictureError, setPictureError] = useState("");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);
  const passwordStrength = getPasswordStrength(form.password);

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setNotification(null);
  };

  const handlePictureChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setPictureError("");
    try {
      const dataUrl = await processProfileImageFile(file);
      setProfilePicture(dataUrl);
    } catch (error) {
      setPictureError(error.message || "Could not load selected picture.");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (passwordStrength !== "medium" && passwordStrength !== "strong") {
      nextErrors.password =
        "Use at least 8 characters with uppercase, lowercase, and a number or symbol.";
    }
    if (!form.confirmPassword) {
      nextErrors.confirmPassword = "Confirm your password.";
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (!form.acceptedTerms) {
      nextErrors.acceptedTerms = "Accept the terms to continue.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotification({
        type: "error",
        message: "Please review the highlighted fields.",
      });
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    const result = register({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      password: form.password,
      profilePicture,
    });
    setIsSubmitting(false);

    if (!result.success) {
      setNotification({
        type: "error",
        message: result.error || "Unable to create account.",
      });
      return;
    }

    notify({
      type: "success",
      title: `Welcome, ${result.user.fullName}`,
      message: "Your WATCHLY account and profile have been created.",
    });

    navigate("/profile", { replace: true });
  };

  const textInputClass =
    "w-full rounded-xl border border-[#e8d5a3]/20 bg-[#180f0b]/55 py-3.5 pl-11 pr-4 text-sm text-[#fffaf0] outline-none transition duration-200 placeholder:text-[#e8d5a3]/35 hover:border-[#e8d5a3]/35 focus:border-[#d4af37]/75 focus:bg-[#180f0b]/75 focus:ring-4 focus:ring-[#d4af37]/10";

  return (
    <section className="relative isolate flex min-h-[calc(100vh-120px)] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_18%_20%,rgba(212,175,55,0.12),transparent_32%),radial-gradient(ellipse_at_85%_85%,rgba(93,56,35,0.42),transparent_38%),linear-gradient(135deg,#1b100c_0%,#2b1b14_48%,#180f0b_100%)] px-4 py-10 sm:px-6 lg:py-14">
      <div className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full bg-[#d4af37]/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 right-0 h-96 w-96 rounded-full bg-[#9a6a39]/[0.10] blur-3xl" />

      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[28px] border border-[#e8d5a3]/15 bg-[#2b1b14]/75 shadow-[0_35px_100px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden min-h-64 overflow-hidden bg-[#21150f] sm:min-h-80 lg:block lg:min-h-full">
          <img
            src={watchImage}
            alt="Luxury timepiece from the WATCHLY collection"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,16,12,0.35)_0%,rgba(27,16,12,0.08)_38%,rgba(27,16,12,0.88)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(212,175,55,0.20),transparent_45%)]" />

          <Link
            to="/"
            aria-label="WATCHLY home"
            className="absolute left-7 top-7 inline-flex items-center gap-3 sm:left-9 sm:top-9"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/60 text-sm text-[#e8d5a3]">
              W
            </span>
            <span className="text-sm font-semibold tracking-[0.3em] text-white">
              WATCHLY
            </span>
          </Link>

          <div className="absolute bottom-8 left-7 right-7 sm:bottom-10 sm:left-9 sm:right-9">
            <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#e8d5a3]">
              A timeless collection
            </p>
            <h1 className="font-display mt-4 max-w-md text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
              Begin your story with WATCHLY.
            </h1>
            <div className="mt-6 flex items-center gap-3 text-xs tracking-[0.14em] text-white/65">
              <span className="h-px w-10 bg-[#d4af37]/80" />
              TIMELESS DESIGN. LASTING IMPRESSION.
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-5 py-10 sm:px-10 sm:py-12 lg:px-12 xl:px-14">
          <form onSubmit={handleSubmit} noValidate className="w-full max-w-md">
            <div className="mb-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
                Become a member
              </p>
              <h2 className="font-display mt-3 text-4xl text-[#fffaf0] sm:text-[2.75rem]">
                Create Account
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#e8d5a3]/70">
                Join WATCHLY and discover your next signature piece.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 rounded-2xl border border-[#e8d5a3]/15 bg-[#180f0b]/45 p-3.5">
                <UserAvatar
                  src={profilePicture}
                  name={form.fullName}
                  email={form.email}
                  sizeClass="h-14 w-14 text-base"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#f4ead5]">
                    Profile picture (optional)
                  </p>
                  <p className="mt-0.5 text-xs text-[#e8d5a3]/60">
                    JPG, PNG, or WebP. You can change it anytime.
                  </p>
                  {pictureError && (
                    <p className="mt-1 text-xs text-red-200">{pictureError}</p>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePictureChange}
                  className="hidden"
                  aria-label="Choose profile picture"
                />
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#d4af37]/45 bg-[#d4af37]/10 px-3 text-xs font-medium text-[#e8d5a3] transition hover:bg-[#d4af37]/20 hover:text-white"
                  >
                    <Camera aria-hidden="true" size={14} />
                    {profilePicture ? "Change" : "Select"}
                  </button>
                  {profilePicture && (
                    <button
                      type="button"
                      onClick={() => setProfilePicture("")}
                      aria-label="Remove selected picture"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#e8d5a3]/65 transition hover:border-red-300/30 hover:bg-red-950/30 hover:text-red-200"
                    >
                      <Trash2 aria-hidden="true" size={14} />
                    </button>
                  )}
                </div>
              </div>

              <FormField
                id="register-name"
                label="Full name"
                icon={UserRound}
                error={errors.fullName}
              >
                <input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.target.value)
                  }
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "register-name-error" : undefined
                  }
                  className={textInputClass}
                />
              </FormField>

              <FormField
                id="register-email"
                label="Email address"
                icon={Mail}
                error={errors.email}
              >
                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "register-email-error" : undefined
                  }
                  className={textInputClass}
                />
              </FormField>

              <FormField
                id="register-phone"
                label="Phone number (optional)"
                icon={Phone}
              >
                <input
                  id="register-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className={textInputClass}
                />
              </FormField>

              <PasswordInput
                id="register-password"
                label="Password"
                value={form.password}
                onChange={(event) =>
                  updateField("password", event.target.value)
                }
                visible={showPassword}
                onToggle={() => setShowPassword((visible) => !visible)}
                error={errors.password}
                autoComplete="new-password"
              />

              {passwordStrength && (
                <div
                  className="-mt-2"
                  aria-live="polite"
                  aria-label={`Password strength: ${passwordStrength}`}
                >
                  <div className="flex gap-1.5">
                    {["weak", "medium", "strong"].map((level, index) => {
                      const levels = { weak: 1, medium: 2, strong: 3 };
                      const active = index < levels[passwordStrength];
                      const color =
                        passwordStrength === "weak"
                          ? "bg-[#c66d58]"
                          : passwordStrength === "medium"
                            ? "bg-[#d4af37]"
                            : "bg-[#8da77a]";

                      return (
                        <span
                          key={level}
                          className={`h-1 flex-1 rounded-full ${
                            active ? color : "bg-white/10"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <p className="mt-1.5 text-xs capitalize text-[#e8d5a3]/60">
                    Password strength:{" "}
                    <span
                      className={
                        passwordStrength === "weak"
                          ? "text-[#e7a18e]"
                          : passwordStrength === "strong"
                            ? "text-[#b8d2a3]"
                            : "text-[#e8d5a3]"
                      }
                    >
                      {passwordStrength}
                    </span>
                  </p>
                </div>
              )}

              <PasswordInput
                id="register-confirm-password"
                label="Confirm password"
                value={form.confirmPassword}
                onChange={(event) =>
                  updateField("confirmPassword", event.target.value)
                }
                visible={showConfirmPassword}
                onToggle={() => setShowConfirmPassword((visible) => !visible)}
                error={errors.confirmPassword}
                autoComplete="new-password"
              />
            </div>

            <div className="mt-5">
              <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-5 text-[#e8d5a3]/75">
                <input
                  type="checkbox"
                  checked={form.acceptedTerms}
                  onChange={(event) =>
                    updateField("acceptedTerms", event.target.checked)
                  }
                  aria-invalid={Boolean(errors.acceptedTerms)}
                  aria-describedby={
                    errors.acceptedTerms ? "register-terms-error" : undefined
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#d4af37]"
                />
                <span>
                  I agree to the <span className="text-[#e8d5a3]">Terms &amp; Conditions</span> and{" "}
                  <span className="text-[#e8d5a3]">Privacy Policy</span>.
                </span>
              </label>
              {errors.acceptedTerms && (
                <p
                  id="register-terms-error"
                  className="ml-[26px] mt-1.5 text-xs text-red-200"
                >
                  {errors.acceptedTerms}
                </p>
              )}
            </div>

            {notification && (
              <p
                role={notification.type === "error" ? "alert" : "status"}
                className={`mt-5 rounded-xl border px-4 py-3 text-sm leading-5 ${
                  notification.type === "error"
                    ? "border-red-300/20 bg-red-950/30 text-red-200"
                    : "border-[#d4af37]/20 bg-[#d4af37]/[0.08] text-[#e8d5a3]"
                }`}
              >
                {notification.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b88b25] via-[#e1c15f] to-[#c49a36] px-5 py-3.5 text-sm font-bold tracking-[0.15em] text-[#24160d] shadow-[0_10px_30px_rgba(212,175,55,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(212,175,55,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8d5a3] disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#24160d]/30 border-t-[#24160d]" />
                  CREATING ACCOUNT
                </>
              ) : (
                "CREATE ACCOUNT"
              )}
            </button>

            <p className="mt-7 text-center text-sm text-[#e8d5a3]/65">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#e8d5a3] underline decoration-[#d4af37]/50 underline-offset-4 transition hover:text-white"
              >
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
