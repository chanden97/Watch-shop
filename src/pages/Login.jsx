import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import watchImage from "../assets/watch/rolex/rolex1.png";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  if (isAuthenticated) {
    return <Navigate to={location.state?.from || "/profile"} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessageType("error");
      setMessage("Enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setMessageType("error");
      setMessage("Password must be at least 8 characters.");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    const result = login({ email, password, rememberMe });
    setIsSubmitting(false);

    if (!result.success) {
      setMessageType("error");
      setMessage(result.error || "Unable to sign in. Please try again.");
      return;
    }

    notify({
      type: "success",
      title: `Welcome, ${result.user.fullName}`,
      message: result.user.profilePicture
        ? "Signed in to your WATCHLY profile."
        : "Your profile is ready. Select a picture to personalize it.",
    });

    navigate(location.state?.from || "/profile", { replace: true });
  };

  const handleForgotPassword = () => {
    setMessageType("info");
    setMessage("Password recovery is not available in this demo.");
  };

  return (
    <main className="relative isolate flex min-h-[calc(100vh-120px)] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_18%_20%,rgba(212,175,55,0.12),transparent_32%),radial-gradient(ellipse_at_85%_85%,rgba(93,56,35,0.42),transparent_38%),linear-gradient(135deg,#1b100c_0%,#2b1b14_48%,#180f0b_100%)] px-4 py-10 sm:px-6 lg:py-14">
      <div className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full bg-[#d4af37]/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 right-0 h-96 w-96 rounded-full bg-[#9a6a39]/[0.10] blur-3xl" />

      <section className="relative grid w-full max-w-6xl overflow-hidden rounded-[28px] border border-[#e8d5a3]/15 bg-[#2b1b14]/75 shadow-[0_35px_100px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr]">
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
              Crafted for every moment
            </p>
            <h2 className="font-display mt-4 max-w-md text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
              Make every second a statement.
            </h2>
            <div className="mt-6 flex items-center gap-3 text-xs tracking-[0.14em] text-white/65">
              <span className="h-px w-10 bg-[#d4af37]/80" />
              TIMELESS DESIGN. LASTING IMPRESSION.
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-5 py-10 sm:px-10 sm:py-12 lg:px-12 xl:px-14">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full max-w-md"
          >
            <div className="mb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
                Private client access
              </p>
              <h1 className="font-display mt-4 text-4xl leading-tight tracking-[-0.02em] text-[#fffaf0] sm:text-[2.75rem]">
                Welcome Back!
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#e8d5a3]/70">
                Your time. Your style. Welcome to WATCHLY.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-sm leading-5 font-medium text-[#f4ead5]"
                >
                  Email address
                </label>
                <div className="group relative">
                  <Mail
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.6}
                    className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-[#e8d5a3]/45 transition-colors group-focus-within:text-[#d4af37]"
                  />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setMessage("");
                    }}
                    placeholder="name@example.com"
                    aria-invalid={messageType === "error" && Boolean(message)}
                    className="h-12 w-full rounded-xl border border-[#e8d5a3]/20 bg-[#180f0b]/55 pl-11 pr-4 text-sm leading-normal text-[#fffaf0] outline-none transition duration-200 placeholder:text-[#e8d5a3]/35 hover:border-[#e8d5a3]/35 focus:border-[#d4af37]/75 focus:bg-[#180f0b]/75 focus:ring-4 focus:ring-[#d4af37]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-2 block text-sm leading-5 font-medium text-[#f4ead5]"
                >
                  Password
                </label>
                <div className="group relative">
                  <LockKeyhole
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.6}
                    className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-[#e8d5a3]/45 transition-colors group-focus-within:text-[#d4af37]"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your password"
                    aria-invalid={messageType === "error" && Boolean(message)}
                    className="h-12 w-full rounded-xl border border-[#e8d5a3]/20 bg-[#180f0b]/55 pl-11 pr-12 text-sm leading-normal text-[#fffaf0] outline-none transition duration-200 placeholder:text-[#e8d5a3]/35 hover:border-[#e8d5a3]/35 focus:border-[#d4af37]/75 focus:bg-[#180f0b]/75 focus:ring-4 focus:ring-[#d4af37]/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#e8d5a3]/55 transition hover:bg-white/5 hover:text-[#e8d5a3] focus-visible:outline-2 focus-visible:outline-[#d4af37]"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" size={18} />
                    ) : (
                      <Eye aria-hidden="true" size={18} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-nowrap items-center justify-between gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap text-sm leading-5 text-[#e8d5a3]/75">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 accent-[#d4af37]"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="whitespace-nowrap text-sm leading-5 text-[#e8d5a3] underline decoration-[#d4af37]/50 underline-offset-4 transition hover:text-white"
              >
                Forgot password?
              </button>
            </div>

            {message && (
              <p
                role={messageType === "error" ? "alert" : "status"}
                className={`mt-5 rounded-xl border px-4 py-3 text-sm leading-5 ${
                  messageType === "error"
                    ? "border-red-300/20 bg-red-950/30 text-red-200"
                    : "border-[#d4af37]/20 bg-[#d4af37]/[0.08] text-[#e8d5a3]"
                }`}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mx-auto mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b88b25] via-[#e1c15f] to-[#c49a36] px-5 py-3.5 text-center text-sm font-bold leading-5 tracking-[0.16em] text-[#24160d] shadow-[0_10px_30px_rgba(212,175,55,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(212,175,55,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8d5a3] disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#24160d]/30 border-t-[#24160d]" />
                  SIGNING IN
                </>
              ) : (
                "LOGIN"
              )}
            </button>

            <p className="mt-7 text-center text-sm leading-6 text-[#e8d5a3]/65">
              Don&apos;t have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-[#e8d5a3] underline decoration-[#d4af37]/50 underline-offset-4 transition hover:text-white"
              >
                Sign Up
              </Link>
            </p>

            <div className="mt-8 flex w-full items-center justify-center gap-2 text-center text-[9px] leading-4 uppercase tracking-[0.12em] text-[#e8d5a3]/40 sm:text-[10px] sm:tracking-[0.16em]">
              <span aria-hidden="true" className="h-px min-w-3 flex-1 bg-[#e8d5a3]/15" />
              <span className="shrink-0">Excellence in every detail</span>
              <span aria-hidden="true" className="h-px min-w-3 flex-1 bg-[#e8d5a3]/15" />
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
