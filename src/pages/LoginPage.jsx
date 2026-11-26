import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

// Dummy Credentials for Authentication
const DUMMY_EMAIL = "admin@lwecrm.com";
const DUMMY_PHONE = "9876543210";
const DUMMY_PASSWORD = "admin123";

const channels = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    badge: "Business API",
    customer: "Aarav Sharma",
    avatar: "AS",
    avatarBg: "from-emerald-500 to-teal-600",
    message: "Hi! Can we schedule a demo for 30 sales seats?",
    status: "Auto-Replied • 2s ago",
    accentBorder: "border-emerald-400",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-700",
  },
  {
    id: "instagram",
    name: "Instagram",
    badge: "DMs & Stories",
    customer: "Neha Kapoor",
    avatar: "NK",
    avatarBg: "from-amber-500 via-pink-500 to-purple-600",
    message: "Replied to your Reel: Please share pricing details!",
    status: "Lead Captured • Just now",
    accentBorder: "border-pink-400",
    accentBg: "bg-pink-50",
    accentText: "text-pink-700",
  },
  {
    id: "meta",
    name: "Facebook Meta",
    badge: "Instant Leads",
    customer: "Rohan Verma",
    avatar: "RV",
    avatarBg: "from-blue-600 to-indigo-600",
    message: "Submitted Meta Lead Form — Enterprise CRM Plan",
    status: "Assigned to Sales • 5s ago",
    accentBorder: "border-blue-400",
    accentBg: "bg-blue-50",
    accentText: "text-blue-700",
  },
  {
    id: "gmail",
    name: "Gmail",
    badge: "2-Way Sync",
    customer: "Elena Vance",
    avatar: "EV",
    avatarBg: "from-rose-500 to-orange-500",
    message: "Re: Q4 Proposal — Approved! Send the invoice.",
    status: "Deal Stage Updated • 1m ago",
    accentBorder: "border-rose-400",
    accentBg: "bg-rose-50",
    accentText: "text-rose-700",
  },
  {
    id: "phone",
    name: "Cloud Phone",
    badge: "Smart Dialer",
    customer: "+91 98201 ••••8",
    avatar: "CP",
    avatarBg: "from-violet-600 to-purple-600",
    message: "Inbound call recorded (03:42) & AI summary ready",
    status: "Call Logged • Live",
    accentBorder: "border-violet-400",
    accentBg: "bg-violet-50",
    accentText: "text-violet-700",
  },
];

// Realistic Custom Brand Monogram for LWE
const LweBrandMark = ({ className = "w-10 h-10" }) => (
  <svg
    className={className}
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.5 9V34H36.5"
      stroke="#0F172A"
      strokeWidth="4.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 12L19.2 25.5L24.2 14.5L29.2 25.5L33.5 12"
      stroke="#2563EB"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="37" cy="11" r="2.7" fill="#10B981" />
  </svg>
);

const LoginPage = () => {
  const navigate = useNavigate();
  const redirectTimerRef = useRef(null);

  const [loginMethod, setLoginMethod] = useState("email"); // 'email' | 'phone'
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  // Toast & Login Success Modal States
  const [toast, setToast] = useState(null);
  const [authError, setAuthError] = useState("");
  const [successModal, setSuccessModal] = useState(null);

  // Continuous live channel cycling
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % channels.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  // Cleanup redirect timeout on unmount
  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  const showToastMsg = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 3200);
  };

  const triggerSuccessFlow = (userLabel) => {
    setAuthError("");
    showToastMsg("success", "Login Successful", `Welcome back, ${userLabel}!`);
    setSuccessModal({ userLabel });

    redirectTimerRef.current = setTimeout(() => {
      navigate("/dashboard");
    }, 1700);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isEmailValid =
      loginMethod === "email" &&
      email.trim().toLowerCase() === DUMMY_EMAIL &&
      password === DUMMY_PASSWORD;

    const isPhoneValid =
      loginMethod === "phone" &&
      phone.trim() === DUMMY_PHONE &&
      password === DUMMY_PASSWORD;

    if (isEmailValid || isPhoneValid) {
      const identifier =
        loginMethod === "email" ? email.trim() : `+91 ${phone.trim()}`;
      triggerSuccessFlow(identifier);
    } else {
      const errMsg =
        loginMethod === "email"
          ? "Invalid email address or password. Please try again."
          : "Invalid phone number or password. Please try again.";
      setAuthError(errMsg);
      showToastMsg(
        "error",
        "Authentication Failed",
        "Please enter valid credentials.",
      );
    }
  };

  const active = channels[activeIdx];

  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden bg-white text-slate-900 flex items-center justify-center px-4 py-4 sm:px-6 lg:px-10 relative overflow-x-hidden">
      {/* Custom Continuous Animations */}
      <style>{`
        @keyframes dashFlow {
          to { stroke-dashoffset: -24; }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes floatNode {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-5px); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0px); }
        }
        @keyframes toastSlideIn {
          0% { opacity: 0; transform: translateX(30px) scale(0.95); }
          100% { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes modalPopIn {
          0% { opacity: 0; transform: scale(0.88) translateY(14px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes progressFill {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-dash { animation: dashFlow 1.2s linear infinite; }
        .animate-spin-slow { animation: spinSlow 18s linear infinite; }
        .animate-spin-rev { animation: spinReverse 14s linear infinite; }
        .node-float-1 { animation: floatNode 4.2s ease-in-out infinite; }
        .node-float-2 { animation: floatNode 4.8s ease-in-out 0.7s infinite; }
        .node-float-3 { animation: floatNode 4.5s ease-in-out 1.3s infinite; }
        .animate-gradient-text {
          background-size: 200% auto;
          animation: gradientShift 4.5s ease infinite;
        }
        .animate-shimmer { animation: shimmerSweep 2.8s ease-in-out infinite; }
        .animate-feed-in { animation: fadeSlideUp 0.35s ease-out; }
        .animate-toast-in { animation: toastSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-modal-pop { animation: modalPopIn 0.32s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-progress-fill { animation: progressFill 1.7s linear forwards; }
      `}</style>

      {/* Pure White Subtle SaaS Dot Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      {/* Ultra-soft edge color mist on pure white */}
      <div className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 bg-gradient-to-tr from-blue-100/50 via-violet-100/40 to-pink-100/40 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 bg-gradient-to-tr from-emerald-100/40 via-sky-100/40 to-indigo-100/50 rounded-full blur-3xl" />

      {/* FLOATING BEAUTIFUL TOAST NOTIFICATION */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-[60] animate-toast-in max-w-sm w-full bg-white rounded-2xl border shadow-2xl p-3.5 flex items-start gap-3 ${
            toast.type === "success"
              ? "border-emerald-200 shadow-emerald-500/15"
              : "border-rose-200 shadow-rose-500/15"
          }`}
        >
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white font-black text-sm shadow-sm ${
              toast.type === "success"
                ? "bg-gradient-to-br from-emerald-500 to-teal-600"
                : "bg-gradient-to-br from-rose-500 to-red-600"
            }`}
          >
            {toast.type === "success" ? "✓" : "!"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold text-slate-900">
              {toast.title}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">{toast.message}</p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-slate-700 text-sm font-bold"
          >
            ×
          </button>
        </div>
      )}

      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
        {/* LEFT SIDE: Interactive Animated Omnichannel Hub */}
        <div className="md:col-span-6 space-y-3.5 pr-0 lg:pr-4">
          {/* REALISTIC CORPORATE LWE CRM BRAND LOGO */}
          <div className="flex items-center justify-between">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/90 shadow-sm flex items-center justify-center group-hover:border-blue-300 group-hover:shadow-md transition-all">
                <LweBrandMark className="w-8 h-8" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black tracking-tight text-slate-900 leading-none">
                    LWE
                  </span>
                  <span className="h-4 w-px bg-slate-300" />
                  <span className="text-sm font-extrabold tracking-widest text-blue-600 uppercase leading-none">
                    CRM
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.16em] mt-1">
                  Omnichannel Platform
                </p>
              </div>
            </Link>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-[11px] font-semibold text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              5 Channels Live
            </span>
          </div>

          {/* Crisp English Headline */}
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Every Customer Channel.{" "}
              <span className="bg-gradient-to-r from-blue-600 via-fuchsia-600 to-amber-500 bg-clip-text text-transparent animate-gradient-text">
                One Smart Hub.
              </span>
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1.5 max-w-lg">
              Real-time unified inbox for WhatsApp, Instagram, Meta Leads, Gmail
              & Cloud Phone.
            </p>
          </div>

          {/* UNIQUE ANIMATED ORBITAL CONNECTION HUB */}
          <div className="relative w-full max-w-[470px] aspect-[460/245] mx-auto md:mx-0 select-none">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 460 245"
              fill="none"
            >
              <path
                d="M 78 44 Q 155 44 230 115"
                stroke={activeIdx === 0 ? "#10B981" : "#CBD5E1"}
                strokeWidth={activeIdx === 0 ? "2.2" : "1.5"}
                strokeDasharray="5 4"
                className="animate-dash transition-colors duration-300"
              />
              <path
                d="M 382 44 Q 305 44 230 115"
                stroke={activeIdx === 1 ? "#EC4899" : "#CBD5E1"}
                strokeWidth={activeIdx === 1 ? "2.2" : "1.5"}
                strokeDasharray="5 4"
                className="animate-dash transition-colors duration-300"
              />
              <path
                d="M 78 190 Q 155 190 230 115"
                stroke={activeIdx === 2 ? "#2563EB" : "#CBD5E1"}
                strokeWidth={activeIdx === 2 ? "2.2" : "1.5"}
                strokeDasharray="5 4"
                className="animate-dash transition-colors duration-300"
              />
              <path
                d="M 382 190 Q 305 190 230 115"
                stroke={activeIdx === 3 ? "#F43F5E" : "#CBD5E1"}
                strokeWidth={activeIdx === 3 ? "2.2" : "1.5"}
                strokeDasharray="5 4"
                className="animate-dash transition-colors duration-300"
              />
              <path
                d="M 230 218 L 230 115"
                stroke={activeIdx === 4 ? "#7C3AED" : "#CBD5E1"}
                strokeWidth={activeIdx === 4 ? "2.2" : "1.5"}
                strokeDasharray="5 4"
                className="animate-dash transition-colors duration-300"
              />

              <circle r="4" fill="#10B981">
                <animateMotion
                  dur="2.2s"
                  repeatCount="indefinite"
                  path="M 78 44 Q 155 44 230 115"
                />
              </circle>
              <circle r="4" fill="#EC4899">
                <animateMotion
                  dur="2.5s"
                  begin="0.5s"
                  repeatCount="indefinite"
                  path="M 382 44 Q 305 44 230 115"
                />
              </circle>
              <circle r="4" fill="#2563EB">
                <animateMotion
                  dur="2.3s"
                  begin="1s"
                  repeatCount="indefinite"
                  path="M 78 190 Q 155 190 230 115"
                />
              </circle>
              <circle r="4" fill="#F43F5E">
                <animateMotion
                  dur="2.6s"
                  begin="1.4s"
                  repeatCount="indefinite"
                  path="M 382 190 Q 305 190 230 115"
                />
              </circle>
              <circle r="4" fill="#7C3AED">
                <animateMotion
                  dur="2.0s"
                  begin="0.8s"
                  repeatCount="indefinite"
                  path="M 230 218 L 230 115"
                />
              </circle>
            </svg>

            {/* CENTRAL LWE CRM CORE HUB */}
            <div className="absolute left-[50%] top-[47%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <div className="absolute w-28 h-28 rounded-full border border-dashed border-blue-300/80 animate-spin-slow" />
              <div
                className="absolute rounded-full border border-dotted border-slate-300 animate-spin-rev"
                style={{ width: "88px", height: "88px" }}
              />
              <div className="relative w-16 h-16 rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-300/50 flex flex-col items-center justify-center">
                <LweBrandMark className="w-8 h-8" />
                <span className="text-[8px] font-black text-slate-700 tracking-[0.14em] uppercase -mt-0.5">
                  LWE CRM
                </span>
              </div>
            </div>

            {/* NODE 1: WhatsApp */}
            <button
              type="button"
              onClick={() => setActiveIdx(0)}
              className={`node-float-1 absolute left-[17%] top-[18%] flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border transition-all duration-300 cursor-pointer ${
                activeIdx === 0
                  ? "border-emerald-400 shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-100 scale-105"
                  : "border-slate-200 shadow-sm hover:border-emerald-300"
              }`}
            >
              <svg
                className="w-5 h-5 shrink-0"
                viewBox="0 0 24 24"
                fill="#25D366"
              >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.46 15.7C17.23 16.35 16.12 16.95 15.58 17.03C15.08 17.1 14.44 17.13 13.73 16.91C13.3 16.77 12.75 16.59 12.05 16.29C9.1 15.02 7.18 12.04 7.03 11.85C6.88 11.65 5.83 10.26 5.83 8.81C5.83 7.36 6.59 6.65 6.86 6.36C7.13 6.06 7.45 5.99 7.65 5.99H8.22C8.4 5.99 8.65 5.92 8.89 6.5C9.14 7.09 9.73 8.54 9.8 8.69C9.88 8.84 9.93 9.02 9.83 9.21C9.73 9.41 9.68 9.53 9.53 9.7C9.38 9.88 9.22 10.1 9.09 10.23C8.94 10.38 8.79 10.54 8.96 10.84C9.13 11.13 9.73 12.11 10.61 12.89C11.74 13.9 12.7 14.21 12.99 14.36C13.29 14.51 13.46 14.48 13.63 14.28C13.81 14.08 14.38 13.41 14.58 13.11C14.78 12.81 14.98 12.86 15.25 12.96C15.52 13.06 16.98 13.78 17.28 13.93C17.58 14.08 17.78 14.15 17.85 14.28C17.93 14.41 17.93 15.05 17.46 15.7Z" />
              </svg>
              <span className="text-xs font-bold text-slate-800">WhatsApp</span>
            </button>

            {/* NODE 2: Instagram */}
            <button
              type="button"
              onClick={() => setActiveIdx(1)}
              className={`node-float-2 absolute left-[83%] top-[18%] flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border transition-all duration-300 cursor-pointer ${
                activeIdx === 1
                  ? "border-pink-400 shadow-lg shadow-pink-500/20 ring-2 ring-pink-100 scale-105"
                  : "border-slate-200 shadow-sm hover:border-pink-300"
              }`}
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
                <defs>
                  <linearGradient
                    id="ig-hub"
                    x1="2"
                    y1="22"
                    x2="22"
                    y2="2"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#F58529" />
                    <stop offset="0.5" stopColor="#DD2A7B" />
                    <stop offset="1" stopColor="#8134AF" />
                  </linearGradient>
                </defs>
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="6"
                  stroke="url(#ig-hub)"
                  strokeWidth="2.2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4.2"
                  stroke="url(#ig-hub)"
                  strokeWidth="2.2"
                />
                <circle cx="17.5" cy="6.5" r="1.3" fill="url(#ig-hub)" />
              </svg>
              <span className="text-xs font-bold text-slate-800">
                Instagram
              </span>
            </button>

            {/* NODE 3: Facebook Meta */}
            <button
              type="button"
              onClick={() => setActiveIdx(2)}
              className={`node-float-3 absolute left-[17%] top-[78%] flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border transition-all duration-300 cursor-pointer ${
                activeIdx === 2
                  ? "border-blue-400 shadow-lg shadow-blue-500/20 ring-2 ring-blue-100 scale-105"
                  : "border-slate-200 shadow-sm hover:border-blue-300"
              }`}
            >
              <svg
                className="w-5 h-5 shrink-0"
                viewBox="0 0 24 24"
                fill="#1877F2"
              >
                <path d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z" />
              </svg>
              <span className="text-xs font-bold text-slate-800">
                Meta Leads
              </span>
            </button>

            {/* NODE 4: Gmail */}
            <button
              type="button"
              onClick={() => setActiveIdx(3)}
              className={`node-float-2 absolute left-[83%] top-[78%] flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border transition-all duration-300 cursor-pointer ${
                activeIdx === 3
                  ? "border-rose-400 shadow-lg shadow-rose-500/20 ring-2 ring-rose-100 scale-105"
                  : "border-slate-200 shadow-sm hover:border-rose-300"
              }`}
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 6L12 12L20 6"
                  stroke="#EA4335"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 6V18C4 18.55 4.45 19 5 19H7V10.5L12 14.25L17 10.5V19H19C19.55 19 20 18.55 20 18V6"
                  stroke="#4285F4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-xs font-bold text-slate-800">Gmail</span>
            </button>

            {/* NODE 5: Cloud Phone */}
            <button
              type="button"
              onClick={() => setActiveIdx(4)}
              className={`node-float-1 absolute left-[50%] top-[89%] flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border transition-all duration-300 cursor-pointer ${
                activeIdx === 4
                  ? "border-violet-400 shadow-lg shadow-violet-500/20 ring-2 ring-violet-100 scale-105"
                  : "border-slate-200 shadow-sm hover:border-violet-300"
              }`}
            >
              <svg
                className="w-4 h-4 text-violet-600 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
                />
              </svg>
              <span className="text-xs font-bold text-slate-800 whitespace-nowrap">
                Cloud Phone
              </span>
            </button>
          </div>

          {/* LIVE INCOMING CRM CONVERSATION TICKER */}
          <div
            key={active.id}
            className={`animate-feed-in max-w-[470px] bg-white border-l-4 ${active.accentBorder} border border-slate-200/90 rounded-2xl p-3 shadow-md shadow-slate-200/50 flex items-center justify-between gap-3`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-full bg-gradient-to-br ${active.avatarBg} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}
              >
                {active.avatar}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {active.customer}
                  </p>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${active.accentBg} ${active.accentText}`}
                  >
                    {active.name}
                  </span>
                </div>
                <p className="text-xs text-slate-600 truncate mt-0.5">
                  {active.message}
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-block shrink-0 text-[10px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
              {active.status}
            </span>
          </div>
        </div>

        {/* RIGHT SIDE: Sleek Pure White Login Card */}
        <div className="md:col-span-6 flex justify-center md:justify-end">
          <div className="w-full max-w-md bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.14)] relative overflow-hidden">
            {/* Vibrant Top Accent Strip */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-blue-600 to-fuchsia-600" />

            {/* Header */}
            <div className="flex items-start justify-between mb-4 mt-1">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold tracking-wider uppercase mb-1.5">
                  Workspace Portal
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Welcome Back
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Sign in to access your LWE CRM dashboard
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Online
              </span>
            </div>

            {/* Work Email vs Phone Number Switcher */}
            <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl mb-4 border border-slate-200/70">
              <button
                type="button"
                onClick={() => {
                  setLoginMethod("email");
                  setAuthError("");
                }}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 ${
                  loginMethod === "email"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Work Email
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginMethod("phone");
                  setAuthError("");
                }}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 ${
                  loginMethod === "phone"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Phone Number
              </button>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {loginMethod === "email" ? (
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setAuthError("");
                      }}
                      placeholder="name@company.com"
                      className={`w-full pl-10 pr-4 py-2.5 bg-white border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition ${
                        authError
                          ? "border-rose-400 focus:ring-rose-500"
                          : "border-slate-300 focus:ring-blue-600"
                      }`}
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                    Phone Number
                  </label>
                  <div className="relative flex">
                    <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-slate-300 bg-slate-50 text-slate-700 text-sm font-bold">
                      +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, ""));
                        setAuthError("");
                      }}
                      placeholder="98765 43210"
                      className={`w-full px-4 py-2.5 bg-white border rounded-r-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition ${
                        authError
                          ? "border-rose-400 focus:ring-rose-500"
                          : "border-slate-300 focus:ring-blue-600"
                      }`}
                    />
                  </div>
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700">
                    Password
                  </label>
                  <a
                    href="#forgot"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setAuthError("");
                    }}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-10 py-2.5 bg-white border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition ${
                      authError
                        ? "border-rose-400 focus:ring-rose-500"
                        : "border-slate-300 focus:ring-blue-600"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3.5 flex items-center text-slate-400 hover:text-slate-700"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {authError && (
                <p className="text-[11px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg">
                  {authError}
                </p>
              )}

              {/* Vibrant Gradient Button with Continuous Shimmer Effect */}
              <button
                type="submit"
                className="relative overflow-hidden w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-600 hover:from-blue-700 hover:via-indigo-700 hover:to-fuchsia-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition active:scale-[0.99]"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Sign In to Dashboard
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 blur-sm animate-shimmer" />
              </button>
            </form>

            {/* Divider */}
            <div className="my-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Or continue with
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Google & Meta Quick Login Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => triggerSuccessFlow("Google Workspace")}
                className="flex items-center justify-center gap-2 py-2 px-4 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-rose-50/60 hover:border-rose-200 transition shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.49 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                </svg>
                Google
              </button>

              <button
                type="button"
                onClick={() => triggerSuccessFlow("Meta Business")}
                className="flex items-center justify-center gap-2 py-2 px-4 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50/60 hover:border-blue-200 transition shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#1877F2">
                  <path d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z" />
                </svg>
                Meta
              </button>
            </div>

            <p className="mt-4 text-center text-[11px] text-slate-500">
              Protected by 256-bit SSL encryption •{" "}
              <span className="font-bold text-slate-700">LWE CRM</span>
            </p>
          </div>
        </div>
      </div>

      {/* BEAUTIFUL LOGIN SUCCESS POP-UP MODAL */}
      {successModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="animate-modal-pop w-full max-w-sm bg-white rounded-3xl border border-slate-200 shadow-2xl p-7 text-center relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-blue-600 to-fuchsia-600" />

            {/* Animated Success Check Circle */}
            <div className="relative w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping" />
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-2xl font-black flex items-center justify-center shadow-lg shadow-emerald-500/30">
                ✓
              </div>
            </div>

            <span className="inline-block px-3 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold uppercase tracking-wider mb-2">
              Authentication Verified
            </span>

            <h3 className="text-xl font-extrabold text-slate-900">
              Login Successful!
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Signed in as{" "}
              <strong className="text-slate-800">
                {successModal.userLabel}
              </strong>
              .
              <br />
              Loading your LWE CRM Command Center...
            </p>

            {/* Smooth Animated Redirect Progress Bar */}
            <div className="mt-5 space-y-2">
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 via-blue-600 to-fuchsia-600 rounded-full animate-progress-fill" />
              </div>
              <p className="text-[10px] font-semibold text-slate-400">
                Syncing WhatsApp, Instagram, Meta, Gmail & Phone...
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (redirectTimerRef.current)
                  clearTimeout(redirectTimerRef.current);
                navigate("/dashboard");
              }}
              className="mt-5 w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition"
            >
              Open Dashboard Now →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
