"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sora, Inter } from "next/font/google";
import {
  Menu,
  X,
  Eye,
  EyeOff,
  Mail,
  Lock,
  Phone,
  Loader2,
  CheckCircle2,
  FileSearch,
  Map,
  MessagesSquare,
  Target,
} from "lucide-react";

/* -------------------------------------------------------------------------
 * Brand marks — lucide-react no longer ships trademarked social logos, so
 * these are small inline SVGs that inherit color via currentColor.
 * ---------------------------------------------------------------------- */
function InstagramMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.9 2H22l-7.6 8.7L23.3 22h-6.9l-5.4-6.6L4.8 22H1.7l8.1-9.3L1 2h7l4.9 6.1L18.9 2Zm-1.2 18h1.9L7.4 4H5.4l12.3 16Z" />
    </svg>
  );
}

function LinkedinMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5.001ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9Z" />
    </svg>
  );
}

/* -------------------------------------------------------------------------
 * Fonts
 * ---------------------------------------------------------------------- */
const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

/* -------------------------------------------------------------------------
 * Static content
 * ---------------------------------------------------------------------- */
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Contact", href: "#footer" },
];

const FEATURES = [
  {
    icon: FileSearch,
    title: "Resume Intelligence",
    description: "Understand your strengths and missing skills.",
  },
  {
    icon: Map,
    title: "Career Roadmap",
    description: "Get a personalized path based on your profile.",
  },
  {
    icon: MessagesSquare,
    title: "Mock Interviews",
    description: "Practice realistic interviews with an AI mentor.",
  },
  {
    icon: Target,
    title: "Placement Readiness",
    description: "Track your progress and improve before recruitment.",
  },
];

const SOCIAL_LINKS = [
  { icon: InstagramMark, label: "Instagram", href: "https://instagram.com/aiplacement" },
  { icon: XMark, label: "Twitter", href: "https://twitter.com/aiplacement" },
  { icon: LinkedinMark, label: "LinkedIn", href: "https://linkedin.com/company/aiplacement" },
];

const FOOTER_NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#" },
  { label: "Contact", href: "#footer" },
];

const PRIVACY_PARAGRAPHS = [
  "AI Placement collects the profile, academic, and resume information you provide in order to generate skill-gap analysis, career roadmaps, and interview feedback tailored to you.",
  "Your data is never sold to third parties. Information is used only to power your placement preparation experience and is shared with recruiters only when you explicitly choose to apply.",
  "You can request an export or deletion of your account data at any time by writing to us at the email address listed in the footer.",
  "This is placeholder policy text for the AI Placement demo experience — replace it with your organization's reviewed privacy policy before going live.",
];

const TERMS_PARAGRAPHS = [
  "By creating an account with AI Placement, you agree to use the platform for genuine placement preparation — resume analysis, mock interviews, and roadmap guidance.",
  "Accounts are personal to each student. Sharing login credentials or misrepresenting academic details may result in suspension of access.",
  "AI-generated feedback (resume scoring, interview evaluation, roadmaps) is guidance to support your preparation, not a guarantee of placement outcomes.",
  "This is placeholder terms text for the AI Placement demo experience — replace it with your organization's reviewed terms of service before going live.",
];

/* -------------------------------------------------------------------------
 * AI Bot — an original animated centerpiece built with CSS + Framer Motion.
 * No image assets required.
 * ---------------------------------------------------------------------- */
function AIBotAvatar() {
  return (
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
      {/* Ambient glow */}
      <motion.div
        className="absolute h-44 w-44 rounded-full blur-3xl sm:h-56 sm:w-56"
        style={{
          background:
            "radial-gradient(circle, rgba(123,92,250,0.45) 0%, rgba(232,147,199,0.35) 55%, transparent 75%)",
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orbiting ring, like a scanning halo */}
      <motion.div
        className="absolute h-52 w-52 rounded-full border border-dashed border-violet-300/50 sm:h-64 sm:w-64"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      {/* Bot body */}
      <motion.div
        className="relative flex flex-col items-center"
        animate={{ y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Antenna */}
        <div className="flex flex-col items-center">
          <motion.span
            className="h-2.5 w-2.5 rounded-full bg-white"
            style={{ boxShadow: "0 0 12px 3px rgba(255,255,255,0.9)" }}
            animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="h-6 w-0.5 bg-white/50" />
        </div>

        {/* Head */}
        <div
          className="relative flex h-32 w-36 flex-col items-center justify-center rounded-[2.25rem] sm:h-40 sm:w-44"
          style={{
            background:
              "linear-gradient(155deg, #9C7CFF 0%, #7B5CFA 30%, #E893C7 70%, #7FB3E8 100%)",
            boxShadow:
              "0 30px 60px -15px rgba(123,92,250,0.55), inset 0 2px 24px rgba(255,255,255,0.45)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-2 rounded-[1.75rem] opacity-60"
            style={{
              background: "linear-gradient(200deg, rgba(255,255,255,0.55) 0%, transparent 45%)",
            }}
          />

          {/* Eyes */}
          <div className="relative z-10 flex gap-6">
            <motion.span
              className="h-3.5 w-3.5 rounded-full bg-white sm:h-4 sm:w-4"
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.45, 0.5, 0.55, 1] }}
            />
            <motion.span
              className="h-3.5 w-3.5 rounded-full bg-white sm:h-4 sm:w-4"
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.45, 0.5, 0.55, 1],
                delay: 0.08,
              }}
            />
          </div>

          {/* Mouth */}
          <motion.span
            className="relative z-10 mt-3.5 block h-1 w-8 rounded-full bg-white/85 sm:w-9"
            animate={{ width: ["1.5rem", "2.25rem", "1.5rem"] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      {/* Light particles */}
      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-white/90"
          style={{
            top: `${16 + i * 12}%`,
            left: `${6 + ((i * 17) % 86)}%`,
            boxShadow: "0 0 8px 2px rgba(255,255,255,0.8)",
          }}
          animate={{ opacity: [0, 1, 0], y: [0, -14, 0] }}
          transition={{ duration: 3.5 + i, repeat: Infinity, delay: i * 0.6, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------
 * Modal shell — shared by Privacy, Terms, and Create Account
 * ---------------------------------------------------------------------- */
function ModalShell({
  onClose,
  maxWidth = "max-w-lg",
  children,
}: {
  onClose: () => void;
  maxWidth?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={`relative max-h-[88vh] w-full ${maxWidth} overflow-y-auto rounded-[28px] bg-white p-7 shadow-2xl sm:p-9`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </motion.div>
    </motion.div>
  );
}

function InfoModal({
  title,
  paragraphs,
  onClose,
}: {
  title: string;
  paragraphs: string[];
  onClose: () => void;
}) {
  return (
    <ModalShell onClose={onClose}>
      <h2 className={`${sora.className} pr-8 text-2xl font-semibold text-slate-900`}>{title}</h2>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------
 * Create Account modal
 * ---------------------------------------------------------------------- */
type SignupData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  dob: string;
  age: string;
  gender: string;
  institution: string;
  studyYear: string;
  category: string;
};

const INITIAL_SIGNUP: SignupData = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  dob: "",
  age: "",
  gender: "",
  institution: "",
  studyYear: "",
  category: "",
};

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100";

function SignupModal({ onClose }: { onClose: () => void }) {
  const [data, setData] = useState<SignupData>(INITIAL_SIGNUP);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState("");

  function update<K extends keyof SignupData>(key: K, value: string) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  // Check password confirmation
  if (data.password !== data.confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  setError("");
  setStatus("loading");

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: data.password,
          confirmPassword: data.confirmPassword,
          dob: data.dob,
          age: Number(data.age),
          gender: data.gender,
          institution: data.institution,
          studyYear: data.studyYear,
          category: data.category,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      if (typeof result.detail === "string") {
        setError(result.detail);
      } else {
        setError("Registration failed. Please check your details.");
      }

      setStatus("idle");
      return;
    }

    console.log("Registration successful:", result);

    setStatus("success");
  } catch (error) {
    console.error("Registration error:", error);

    setError(
      "Unable to connect to the backend. Make sure FastAPI is running."
    );

    setStatus("idle");
  }
}

  if (status === "success") {
    return (
      <ModalShell onClose={onClose}>
        <div className="flex flex-col items-center py-6 text-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500"
          >
            <CheckCircle2 className="h-9 w-9" />
          </motion.div>
          <h2 className={`${sora.className} mt-5 text-xl font-semibold text-slate-900`}>
            Account created successfully
          </h2>
          <p className="mt-2 max-w-xs text-sm text-slate-500">
            Welcome to AI Placement, {data.firstName || "there"}. You can now sign in and start
            your placement journey.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
          >
            Continue to sign in
          </button>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell onClose={onClose} maxWidth="max-w-2xl">
      <h2 className={`${sora.className} pr-8 text-2xl font-semibold text-slate-900`}>
        Create your account
      </h2>
      <p className="mt-1.5 text-sm text-slate-500">
        Tell us a little about yourself so we can personalize your placement journey.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium text-slate-700">
            First Name
          </label>
          <input
            id="firstName"
            required
            value={data.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            placeholder="Aditi"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="lastName" className="mb-1.5 block text-sm font-medium text-slate-700">
            Last Name
          </label>
          <input
            id="lastName"
            required
            value={data.lastName}
            onChange={(e) => update("lastName", e.target.value)}
            placeholder="Sharma"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="signup-email" className="mb-1.5 block text-sm font-medium text-slate-700">
            Email Address
          </label>
          <input
            id="signup-email"
            type="email"
            required
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="mb-1.5 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            required
            value={data.password}
            onChange={(e) => update("password", e.target.value)}
            placeholder="Create a password"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-slate-700">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            required
            value={data.confirmPassword}
            onChange={(e) => update("confirmPassword", e.target.value)}
            placeholder="Re-enter your password"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="dob" className="mb-1.5 block text-sm font-medium text-slate-700">
            Date of Birth
          </label>
          <input
            id="dob"
            type="date"
            required
            value={data.dob}
            onChange={(e) => update("dob", e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="age" className="mb-1.5 block text-sm font-medium text-slate-700">
            Age
          </label>
          <input
            id="age"
            type="number"
            min={14}
            max={80}
            required
            value={data.age}
            onChange={(e) => update("age", e.target.value)}
            placeholder="21"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="gender" className="mb-1.5 block text-sm font-medium text-slate-700">
            Gender
          </label>
          <select
            id="gender"
            required
            value={data.gender}
            onChange={(e) => update("gender", e.target.value)}
            className={fieldClass}
          >
            <option value="" disabled>
              Select gender
            </option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
        </div>
        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-slate-700">
            Category
          </label>
          <select
            id="category"
            required
            value={data.category}
            onChange={(e) => update("category", e.target.value)}
            className={fieldClass}
          >
            <option value="" disabled>
              UG or PG
            </option>
            <option value="ug">Undergraduate (UG)</option>
            <option value="pg">Postgraduate (PG)</option>
          </select>
        </div>

        <div>
          <label htmlFor="studyYear" className="mb-1.5 block text-sm font-medium text-slate-700">
            Current Studying Year
          </label>
          <select
            id="studyYear"
            required
            value={data.studyYear}
            onChange={(e) => update("studyYear", e.target.value)}
            className={fieldClass}
          >
            <option value="" disabled>
              Select year
            </option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
            <option value="final">Final Year</option>
          </select>
        </div>
        <div>
          <label htmlFor="institution" className="mb-1.5 block text-sm font-medium text-slate-700">
            Institution Name
          </label>
          <input
            id="institution"
            required
            value={data.institution}
            onChange={(e) => update("institution", e.target.value)}
            placeholder="Your college / university"
            className={fieldClass}
          />
        </div>

        {error && <p className="text-sm text-rose-500 sm:col-span-2">{error}</p>}

        <motion.button
          type="submit"
          disabled={status === "loading"}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="mt-1 flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-violet-600 bg-[length:200%_auto] text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(157,60,220,0.55)] transition-[background-position,box-shadow] duration-500 hover:bg-[position:100%_0] disabled:opacity-80 sm:col-span-2"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating account…
            </>
          ) : (
            "Create Account"
          )}
        </motion.button>
      </form>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------
 * Header
 * ---------------------------------------------------------------------- */
function Header({ onOpenSignup }: { onOpenSignup: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/60 bg-white/70 px-4 py-3 shadow-[0_8px_30px_-12px_rgba(88,60,180,0.25)] backdrop-blur-xl sm:px-6">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-400 to-sky-400 text-sm font-semibold text-white shadow-sm">
            AP
          </span>
          <span className="flex flex-col leading-tight">
            <span className={`${sora.className} text-[15px] font-semibold text-slate-900`}>
              AI Placement
            </span>
            <span className="text-[11px] text-slate-500">AI Career &amp; Placement Mentor</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-slate-600 transition-colors hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="#login" className="rounded-xl px-4 py-2 text-sm font-medium text-violet-700">
            Login
          </a>
          <button
            type="button"
            onClick={onOpenSignup}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Get Started
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 text-slate-700 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/60 bg-white/90 shadow-lg backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-violet-50"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
                <a
                  href="#login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-center text-sm font-medium text-violet-700"
                >
                  Login
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenSignup();
                  }}
                  className="rounded-lg bg-slate-900 px-3 py-2.5 text-center text-sm font-medium text-white"
                >
                  Get Started
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* -------------------------------------------------------------------------
 * Login card
 * ---------------------------------------------------------------------- */
function LoginCard({ onCreateAccount }: { onCreateAccount: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setStatus("loading");

  try {
    const response = await fetch(
`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
{
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      alert(result.detail || "Invalid email or password");
      setStatus("idle");
      return;
    }

localStorage.setItem("user", JSON.stringify(result));
localStorage.setItem("access_token", result.access_token);

setStatus("success");

setTimeout(() => {
  window.location.href = "/dashboard";
}, 1500);
  } catch (error) {
    console.error("Login error:", error);

    alert(
      "Unable to connect to the backend. Make sure FastAPI is running."
    );

    setStatus("idle");
  }
}

  return (
    <motion.div
      id="login"
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
      className="w-full max-w-md rounded-[28px] border border-white/70 bg-white/95 p-7 shadow-[0_30px_70px_-25px_rgba(88,60,180,0.35)] backdrop-blur-xl sm:p-9"
    >
      {status === "success" ? (
        <div className="flex flex-col items-center py-4 text-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500"
          >
            <CheckCircle2 className="h-9 w-9" />
          </motion.div>
          <h2 className={`${sora.className} mt-5 text-xl font-semibold text-slate-900`}>
            Signed in successfully
          </h2>
          <p className="mt-2 max-w-xs text-sm text-slate-500">
            Welcome back! Your placement dashboard is ready whenever the backend is connected.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Back to sign in
          </button>
        </div>
      ) : (
        <>
          <h2 className={`${sora.className} text-2xl font-semibold text-slate-900 sm:text-[26px]`}>
            Welcome back
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">Sign in to continue your placement journey.</p>

          <form onSubmit={handleLogin} className="mt-7 flex flex-col gap-5">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <div className="group relative flex items-center rounded-xl border border-slate-100 bg-slate-50/40 transition-all focus-within:border-violet-400 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(123,92,250,0.12)]">
                <Mail className="ml-3.5 h-4.5 w-4.5 shrink-0 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="group relative flex items-center rounded-xl border border-slate-100 bg-slate-50/40 transition-all focus-within:border-violet-400 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(123,92,250,0.12)]">
                <Lock className="ml-3.5 h-4.5 w-4.5 shrink-0 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((show) => !show)}
                  className="mr-3.5 shrink-0 text-slate-400 transition-colors hover:text-slate-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-400"
                />
                Remember me
              </label>
              <a href="#forgot-password" className="font-medium text-violet-700 hover:text-violet-800">
                Forgot Password?
              </a>
            </div>

            <motion.button
              type="submit"
              disabled={status === "loading"}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-1 flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-violet-600 bg-[length:200%_auto] text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(157,60,220,0.55)] transition-[background-position,box-shadow] duration-500 hover:bg-[position:100%_0] hover:shadow-[0_18px_36px_-10px_rgba(157,60,220,0.65)] disabled:opacity-80"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                "Sign In"
              )}
            </motion.button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
            <span className="h-px flex-1 bg-slate-100" />
            or continue with
            <span className="h-px flex-1 bg-slate-100" />
          </div>

          <button
            type="button"
            className="flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-100 bg-white text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.47c-.28 1.5-1.13 2.77-2.4 3.62v3h3.88c2.27-2.09 3.54-5.17 3.54-8.65Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.88-3c-1.08.72-2.46 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.1C3.25 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.27 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.29V6.62H1.26A11.98 11.98 0 0 0 0 12c0 1.94.47 3.77 1.26 5.38l4.01-3.09Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.7 1.26 6.62l4.01 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
              />
            </svg>
            Google
          </button>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={onCreateAccount}
              className="font-medium text-violet-700 hover:text-violet-800"
            >
              Create Account
            </button>
          </p>
        </>
      )}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------
 * Feature card
 * ---------------------------------------------------------------------- */
function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof FileSearch;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/70 p-5 shadow-[0_16px_40px_-24px_rgba(88,60,180,0.35)] backdrop-blur-xl">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className={`${sora.className} mt-4 text-[15px] font-semibold text-slate-900`}>{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{description}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------
 * Footer
 * ---------------------------------------------------------------------- */
function Footer({
  onOpenPrivacy,
  onOpenTerms,
}: {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}) {
  return (
    <footer id="footer" className="scroll-mt-28 border-t border-slate-100/80 bg-white/60 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <span className={`${sora.className} text-lg font-semibold text-slate-900`}>
            AI Placement
          </span>
          <p className="mt-2 max-w-xs text-sm text-slate-500">
            Your intelligent career and placement mentor.
          </p>
          <div className="mt-5 flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`AI Placement on ${social.label}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-violet-300 hover:text-violet-600"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <nav className="flex flex-col gap-2.5 text-sm">
          <span className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">
            Navigate
          </span>
          {FOOTER_NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="text-slate-600 hover:text-slate-900">
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-left text-slate-600 hover:text-slate-900"
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={onOpenTerms}
            className="text-left text-slate-600 hover:text-slate-900"
          >
            Terms
          </button>
        </nav>

        <div className="text-sm">
          <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
            Contact
          </span>
          <a
            href="mailto:contact@aiplacement.com"
            className="mt-2 flex items-center gap-2 text-slate-600 hover:text-slate-900"
          >
            <Mail className="h-4 w-4 text-violet-500" />
            contact@aiplacement.com
          </a>
          <a
            href="tel:+916383017583"
            className="mt-2.5 flex items-center gap-2 text-slate-600 hover:text-slate-900"
          >
            <Phone className="h-4 w-4 text-violet-500" />
            +91 63830 17583
          </a>
        </div>
      </div>
      <div className="border-t border-slate-100/80 px-6 py-5 text-center text-xs text-slate-400">
        © 2026 AI Placement. All rights reserved.
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------
 * Page
 * ---------------------------------------------------------------------- */
type ModalType = "privacy" | "terms" | "signup" | null;

export default function LoginPage() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const closeModal = () => setActiveModal(null);

  return (
    <div
      className={`${sora.variable} ${inter.variable} relative min-h-screen overflow-x-hidden bg-[#F7F5FC] font-sans text-slate-900`}
    >
      {/* Ambient background blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-violet-300/30 blur-[110px]"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-sky-300/25 blur-[110px]"
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-pink-300/25 blur-[110px]"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <Header onOpenSignup={() => setActiveModal("signup")} />

      <main id="home" className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="scroll-mt-28 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
        >
          {/* Login card comes first on mobile */}
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <LoginCard onCreateAccount={() => setActiveModal("signup")} />
          </div>

          {/* Brand / hero panel */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/80 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-violet-700">
              AI-Powered Placement Mentor
            </span>

            <h1
              className={`${sora.className} mt-6 text-4xl font-semibold leading-[1.08] text-slate-900 sm:text-5xl lg:text-[3.4rem]`}
            >
              Your career.
              <br />
              Your path.
              <br />
              Your placement.
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-slate-500 sm:text-base">
              An intelligent placement mentor that understands your skills, analyzes your
              profile, and guides you toward the right career path.
            </p>

            <div className="mt-9 flex justify-center lg:justify-start">
              <AIBotAvatar />
            </div>
          </div>
        </motion.div>

        {/* Trust / features */}
        <section id="features" className="scroll-mt-28 mt-28 sm:mt-32">
          <h2 className={`${sora.className} text-center text-2xl font-semibold text-slate-900 sm:text-[28px]`}>
            Everything you need to become placement-ready
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>
      </main>

      <Footer
        onOpenPrivacy={() => setActiveModal("privacy")}
        onOpenTerms={() => setActiveModal("terms")}
      />

      <AnimatePresence>
        {activeModal === "signup" && <SignupModal onClose={closeModal} />}
        {activeModal === "privacy" && (
          <InfoModal title="Privacy Policy" paragraphs={PRIVACY_PARAGRAPHS} onClose={closeModal} />
        )}
        {activeModal === "terms" && (
          <InfoModal title="Terms of Service" paragraphs={TERMS_PARAGRAPHS} onClose={closeModal} />
        )}
      </AnimatePresence>
    </div>
  );
}