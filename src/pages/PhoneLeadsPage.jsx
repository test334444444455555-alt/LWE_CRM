import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const initialCalls = [
  {
    id: 1,
    initials: "PI",
    name: "Priya Iyer",
    company: "Iyer MedTech",
    phone: "+91 98201 44320",
    type: "Missed call",
    duration: "00:00",
    durationSec: 0,
    status: "Callback",
    leadScore: 79,
    value: "₹5.4L",
    time: "18m",
    recording: false,
    sentiment: "Urgent Callback",
    aiSummary:
      "Customer called twice on IVR Press-1 (Sales) and requested an urgent callback tomorrow morning.",
    nextAction: "Call back before 11:00 AM",
    avatarGrad: "from-rose-500 to-orange-500",
    automationEnabled: true,
    notes: [
      {
        id: 1,
        text: "Auto-SMS sent: 'Sorry we missed your call! Our specialist will reach out in 15 mins.'",
        time: "18m ago",
        author: "LWE Bot",
      },
    ],
    activities: [
      {
        text: "Missed call captured via IVR 1800",
        time: "18m ago",
        active: true,
      },
      { text: "Callback task auto-created", time: "17m ago", active: false },
    ],
  },
  {
    id: 2,
    initials: "JD",
    name: "Jatin Desai",
    company: "Desai Exports Ltd",
    phone: "+91 99876 32110",
    type: "Inbound call",
    duration: "04:18",
    durationSec: 258,
    status: "Negotiation",
    leadScore: 91,
    value: "₹14.4L",
    time: "32m",
    recording: true,
    sentiment: "High Intent",
    aiSummary:
      "Customer discussed annual contract for 48 sales seats, cloud recording compliance, and requested a 10% volume discount.",
    nextAction: "Send revised annual quote on Gmail",
    avatarGrad: "from-violet-600 to-indigo-600",
    automationEnabled: true,
    notes: [
      {
        id: 1,
        text: "Decision maker approved technical demo; commercial sign-off pending.",
        time: "30m ago",
        author: "Admin User",
      },
    ],
    activities: [
      {
        text: "Call recorded & AI summary ready",
        time: "32m ago",
        active: true,
      },
      { text: "Deal moved to Negotiation", time: "29m ago", active: false },
    ],
  },
  {
    id: 3,
    initials: "SS",
    name: "Sahil Shah",
    company: "Shah FinCorp",
    phone: "+91 88790 66540",
    type: "Pricing inquiry",
    duration: "03:42",
    durationSec: 222,
    status: "Qualified",
    leadScore: 84,
    value: "₹7.8L",
    time: "47m",
    recording: true,
    sentiment: "Positive",
    aiSummary:
      "Customer inquired about WhatsApp + Cloud Dialer bundle pricing and onboarding timeline for 25 agents.",
    nextAction: "Schedule product walkthrough",
    avatarGrad: "from-blue-600 to-cyan-600",
    automationEnabled: false,
    notes: [],
    activities: [
      {
        text: "Inbound call answered in 14 sec",
        time: "47m ago",
        active: true,
      },
      { text: "Qualified via AI call scoring", time: "43m ago", active: false },
    ],
  },
];

const waveHeights = [
  22, 34, 18, 44, 28, 52, 30, 40, 20, 36, 48, 26, 34, 16, 42, 30, 24, 38, 46,
  22, 32, 40, 26, 34,
];

const PhoneIcon = ({ className = "w-6 h-6" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
    />
  </svg>
);

const formatSeconds = (sec) => {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
};

const PhoneLeadsPage = () => {
  const [calls, setCalls] = useState(initialCalls);
  const [selectedId, setSelectedId] = useState(2);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [noteText, setNoteText] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");

  // Audio Playback State
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSec, setPlaySec] = useState(0);

  // Live Outbound / Callback Call Simulation State
  const [liveCall, setLiveCall] = useState(null); // { name, phone, seconds, muted }
  const [dialpadOpen, setDialpadOpen] = useState(false);
  const [dialInput, setDialInput] = useState("+91 ");

  // Deal Value Calculator
  const [editingDeal, setEditingDeal] = useState(false);
  const [seats, setSeats] = useState(30);
  const [planRate, setPlanRate] = useState(2500);
  const [customValue, setCustomValue] = useState("");

  // 4-Step Cloud Phone Provider Wizard
  const [setupOpen, setSetupOpen] = useState(false);
  const [setupStep, setSetupStep] = useState(1);
  const [authLoading, setAuthLoading] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [connectedDialer, setConnectedDialer] = useState(
    "Cloud Dialer · IVR 1800",
  );
  const [phoneConfig, setPhoneConfig] = useState({
    provider: "Exotel (India)",
    virtualNumber: "+91 1800-102-8890",
    accountSid: "AC_LWE_CRM_984210",
    apiToken: "exotel_live_token_lwe_2026",
    region: "Mumbai (ap-south-1)",
    autoRecord: true,
    aiSummarize: true,
    missedCallLead: true,
    missedCallWhatsApp: true,
    assignTo: "Round Robin (Sales Team)",
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const visibleCalls = calls.filter((item) => {
    const matchesFilter = filter === "All" || item.status === filter;
    const matchesSearch =
      `${item.name} ${item.company} ${item.phone} ${item.type}`
        .toLowerCase()
        .includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const activeCall =
    visibleCalls.find((c) => c.id === selectedId) || visibleCalls[0] || null;
  const calculatedLakhs = ((seats * planRate * 12) / 100000).toFixed(1);

  // Audio playback timer
  useEffect(() => {
    if (!isPlaying || !activeCall || !activeCall.recording) return;
    const interval = setInterval(() => {
      setPlaySec((prev) => {
        if (prev + 1 >= activeCall.durationSec) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, activeCall]);

  // Live call simulation timer
  useEffect(() => {
    if (!liveCall) return;
    const timer = setInterval(() => {
      setLiveCall((prev) =>
        prev ? { ...prev, seconds: prev.seconds + 1 } : null,
      );
    }, 1000);
    return () => clearInterval(timer);
  }, [Boolean(liveCall)]);

  const handleSelectCall = (id) => {
    setSelectedId(id);
    setIsPlaying(false);
    setPlaySec(0);
    setEditingDeal(false);
    setCustomValue("");
  };

  const startLiveCall = (name, phone) => {
    setDialpadOpen(false);
    setLiveCall({ name, phone, seconds: 0, muted: false });
    showToast(`Dialing ${name} (${phone})...`);
  };

  const endLiveCall = () => {
    if (!liveCall) return;
    const dur = formatSeconds(liveCall.seconds);
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    if (activeCall && activeCall.phone === liveCall.phone) {
      setCalls((prev) =>
        prev.map((c) =>
          c.id === activeCall.id
            ? {
                ...c,
                activities: [
                  {
                    text: `Outbound call completed (${dur})`,
                    time: now,
                    active: true,
                  },
                  ...c.activities.map((a) => ({ ...a, active: false })),
                ],
              }
            : c,
        ),
      );
    }
    showToast(`Call ended (${dur}) · Logged in CRM`);
    setLiveCall(null);
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!noteText.trim() || !activeCall) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setCalls((prev) =>
      prev.map((c) =>
        c.id === activeCall.id
          ? {
              ...c,
              notes: [
                {
                  id: Date.now(),
                  text: noteText.trim(),
                  time: now,
                  author: "Admin User",
                },
                ...c.notes,
              ],
              activities: [
                { text: "Call note saved by Admin", time: now, active: true },
                ...c.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : c,
      ),
    );
    setNoteText("");
    showToast("Call note saved!");
  };

  const handleStatusChange = (newStatus) => {
    if (!activeCall) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setCalls((prev) =>
      prev.map((c) =>
        c.id === activeCall.id
          ? {
              ...c,
              status: newStatus,
              activities: [
                {
                  text: `Status updated to ${newStatus}`,
                  time: now,
                  active: true,
                },
                ...c.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : c,
      ),
    );
    showToast(`Deal stage moved to ${newStatus}`);
  };

  const handleToggleAutomation = () => {
    if (!activeCall) return;
    const next = !activeCall.automationEnabled;
    setCalls((prev) =>
      prev.map((c) =>
        c.id === activeCall.id ? { ...c, automationEnabled: next } : c,
      ),
    );
    showToast(
      next
        ? "Missed-call callback automation enabled!"
        : "Callback automation paused",
    );
  };

  const handleSaveDealValue = (rawVal) => {
    if (!activeCall || !rawVal) return;
    const cleaned = String(rawVal).trim();
    const formatted = cleaned.startsWith("₹")
      ? cleaned
      : cleaned.toUpperCase().endsWith("L")
        ? `₹${cleaned.toUpperCase()}`
        : `₹${cleaned}L`;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setCalls((prev) =>
      prev.map((c) =>
        c.id === activeCall.id
          ? {
              ...c,
              value: formatted,
              activities: [
                {
                  text: `Deal value updated to ${formatted}`,
                  time: now,
                  active: true,
                },
                ...c.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : c,
      ),
    );
    setEditingDeal(false);
    setCustomValue("");
    showToast(`Deal value set to ${formatted}`);
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      showToast("Cloud Dialer call logs & recordings synced!");
    }, 900);
  };

  const openSetupWizard = () => {
    setSetupStep(1);
    setAuthLoading(false);
    setSetupOpen(true);
  };

  const handleVerifyProvider = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setSetupStep(3);
    }, 800);
  };

  const handleActivateDialer = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setConnectedDialer(
        `${phoneConfig.provider.split(" ")[0]} · ${phoneConfig.virtualNumber}`,
      );
      setSetupStep(4);
    }, 900);
  };

  const statusBadgeStyle = (status) => {
    if (status === "Callback")
      return "bg-rose-50 text-rose-700 border-rose-200";
    if (status === "Qualified")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (status === "Negotiation")
      return "bg-violet-50 text-violet-700 border-violet-200";
    return "bg-blue-50 text-blue-700 border-blue-200";
  };

  const wizardSteps = [
    { num: 1, title: "Telephony Provider", sub: phoneConfig.provider },
    { num: 2, title: "API & SIP Auth", sub: "SID & Voice Token" },
    { num: 3, title: "IVR & AI Rules", sub: "Recording & callbacks" },
    { num: 4, title: "Dialer Online", sub: "SIP trunk active" },
  ];

  const playProgressPct =
    activeCall && activeCall.durationSec > 0
      ? Math.min(100, Math.round((playSec / activeCall.durationSec) * 100))
      : 0;

  return (
    <div className="crm-shell min-h-screen bg-white text-slate-900">
      {/* Custom Smooth Animations */}
      <style>{`
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        @keyframes ringFill92 {
          from { stroke-dashoffset: 138; }
          to { stroke-dashoffset: 14; }
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes wavePulse {
          0%, 100% { transform: scaleY(0.65); }
          50% { transform: scaleY(1.15); }
        }
        .animate-shimmer { animation: shimmerSweep 2.8s ease-in-out infinite; }
        .animate-ring-92 { animation: ringFill92 1.4s ease-out forwards; }
        .animate-fade-up { animation: fadeUp 0.25s ease-out; }
        .wave-playing { animation: wavePulse 0.7s ease-in-out infinite; }
      `}</style>

      <Sidebar />

      <main
        className="crm-main phone-main flex-1 min-w-0 bg-white relative"
        style={{ overflowX: "clip" }}
      >
        {/* Subtle White Dot-Matrix Canvas */}
        <div
          className="pointer-events-none fixed inset-0 opacity-40 z-0"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Floating Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 animate-fade-up bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping" />
            {toast}
          </div>
        )}

        {/* STICKY / FIXED TOP HEADER */}
        <header className="sticky top-0 z-30 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-slate-200/90 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-violet-50 border border-violet-200/80 text-violet-600 flex items-center justify-center shadow-sm shrink-0">
              <PhoneIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-violet-700 bg-violet-50 border border-violet-200 px-2 py-0.5 rounded-full">
                  Connected Channel
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Dialer Online
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 mt-0.5 flex-wrap">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Phone Leads & Cloud Dialer
                </h1>
                <span className="text-xs font-semibold text-slate-500">
                  {connectedDialer}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDialpadOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-50 border border-violet-200 hover:bg-violet-100 text-xs font-bold text-violet-700 shadow-xs transition"
            >
              <span>#</span>
              <span>Dialpad</span>
            </button>

            <button
              type="button"
              onClick={handleSync}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 shadow-sm transition"
            >
              <svg
                className={`w-3.5 h-3.5 text-violet-600 ${syncing ? "animate-spin" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              {syncing ? "Syncing..." : "Sync Calls"}
            </button>

            <button
              type="button"
              onClick={openSetupWizard}
              className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white text-xs font-bold shadow-md shadow-violet-500/25 hover:opacity-95 transition active:scale-95"
            >
              <span className="relative z-10">+ Connect / Setup</span>
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-sm animate-shimmer" />
            </button>
          </div>
        </header>

        {/* SCROLLABLE BODY CONTENT */}
        <div className="relative z-10 p-4 sm:p-6 space-y-5">
          {/* ANIMATED KPI METRICS ROW */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-violet-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Leads Received
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <strong className="text-2xl font-black text-slate-900">
                    320
                  </strong>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    ↗ +11.2%
                  </span>
                </div>
                <small className="text-[11px] text-slate-400 font-medium">
                  Inbound + IVR calls
                </small>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-ping" />
                LIVE
              </span>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Avg. Response
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  1m 06s
                </strong>
                <small className="text-[11px] font-bold text-emerald-600">
                  ✓ Within SLA
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-indigo-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Calls Answered
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  91.8%
                </strong>
                <small className="text-[11px] text-slate-400 font-medium">
                  Last 24 hours
                </small>
              </div>
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-12 h-12 -rotate-90" viewBox="0 0 52 52">
                  <circle
                    cx="26"
                    cy="26"
                    r="22"
                    stroke="#E2E8F0"
                    strokeWidth="5"
                    fill="none"
                  />
                  <circle
                    cx="26"
                    cy="26"
                    r="22"
                    stroke="#7C3AED"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="138"
                    className="animate-ring-92"
                  />
                </svg>
                <span className="absolute text-[10px] font-extrabold text-violet-700">
                  92%
                </span>
              </div>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-rose-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Callbacks Due
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  12
                </strong>
                <small className="text-[11px] font-bold text-rose-600">
                  3 high priority missed
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center animate-pulse">
                <PhoneIcon className="w-5 h-5" />
              </div>
            </article>
          </section>

          {/* LIVE ACTIVE CALL SIMULATION BAR */}
          {liveCall && (
            <div className="animate-fade-up bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-4 rounded-2xl shadow-xl flex flex-wrap items-center justify-between gap-4 border border-indigo-500/30">
              <div className="flex items-center gap-3.5">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Cloud Call Connected · HD Voice
                  </p>
                  <strong className="text-sm font-extrabold">
                    {liveCall.name} ({liveCall.phone})
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-lg bg-white/10 font-mono text-sm font-bold">
                  {formatSeconds(liveCall.seconds)}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLiveCall({ ...liveCall, muted: !liveCall.muted })
                  }
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    liveCall.muted
                      ? "bg-amber-500 text-slate-900"
                      : "bg-white/15 hover:bg-white/25"
                  }`}
                >
                  {liveCall.muted ? "Unmute" : "Mute"}
                </button>
                <button
                  type="button"
                  onClick={endLiveCall}
                  className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md transition"
                >
                  End Call
                </button>
              </div>
            </div>
          )}

          {/* MAIN 3-PANEL CLOUD PHONE CRM WORKSPACE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* 1. LEFT PANEL: CALL INBOX (3 cols) */}
            <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              <div className="p-3.5 border-b border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-violet-600">
                      Call Inbox
                    </p>
                    <strong className="text-sm font-extrabold text-slate-900">
                      {visibleCalls.length} calls logged
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={openSetupWizard}
                    title="Dialer settings"
                    className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center justify-center text-xs transition"
                  >
                    ⚙
                  </button>
                </div>

                {/* Search */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </span>
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search caller or phone..."
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition"
                  />
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-1.5">
                  {["All", "Callback", "Qualified", "Negotiation"].map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFilter(item)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition ${
                          filter === item
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {item}
                      </button>
                    ),
                  )}
                </div>
              </div>

              {/* Call Rows */}
              <div className="flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[540px]">
                {visibleCalls.length > 0 ? (
                  visibleCalls.map((item) => {
                    const isSelected = activeCall && activeCall.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectCall(item.id)}
                        className={`w-full text-left p-3.5 transition-all flex items-start gap-3 ${
                          isSelected
                            ? "bg-violet-50/60 border-l-4 border-l-violet-600"
                            : "hover:bg-slate-50 border-l-4 border-l-transparent"
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.avatarGrad} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}
                        >
                          {item.initials}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <strong className="text-xs font-extrabold text-slate-900 truncate">
                              {item.name}
                            </strong>
                            <time className="text-[10px] font-semibold text-slate-400 shrink-0">
                              {item.time}
                            </time>
                          </div>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {item.type} · {item.duration}
                          </p>
                          <div className="flex items-center justify-between mt-1.5">
                            <span
                              className={`px-2 py-0.5 text-[9px] font-bold border rounded-full ${statusBadgeStyle(item.status)}`}
                            >
                              {item.status} · {item.value}
                            </span>
                            {item.recording && (
                              <span className="text-[10px] font-bold text-violet-600">
                                🎙 Rec
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-xs text-slate-400">
                    No calls match this filter.
                  </div>
                )}
              </div>
            </aside>

            {/* 2. CENTER PANEL: CALL CENTER, WAVEFORM PLAYER & AI SUMMARY (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              {activeCall ? (
                <>
                  {/* Call Center Header */}
                  <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50/40">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${activeCall.avatarGrad} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}
                      >
                        {activeCall.initials}
                      </div>
                      <div className="min-w-0">
                        <strong className="block text-sm font-extrabold text-slate-900 truncate">
                          {activeCall.name}
                        </strong>
                        <span className="text-[11px] text-slate-500 block">
                          {activeCall.phone} · {activeCall.company}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        startLiveCall(activeCall.name, activeCall.phone)
                      }
                      className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 transition active:scale-95 shrink-0"
                    >
                      <span>☎</span>
                      <span>Call Back</span>
                    </button>
                  </div>

                  {/* Call Summary & Interactive Waveform */}
                  <div className="p-5 flex-1 space-y-4 overflow-y-auto max-h-[540px]">
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                      <div>
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            activeCall.recording
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-rose-50 text-rose-700 border-rose-200"
                          }`}
                        >
                          {activeCall.recording
                            ? "🎙 Recorded Call"
                            : "⚠ Missed Call"}
                        </span>
                        <p className="text-xs font-semibold text-slate-500 mt-1.5">
                          {activeCall.type}
                        </p>
                      </div>
                      <div className="text-right">
                        <strong className="text-2xl font-black font-mono text-slate-900">
                          {activeCall.recording && isPlaying
                            ? formatSeconds(playSec)
                            : activeCall.duration}
                        </strong>
                        <p className="text-[10px] font-semibold text-slate-400">
                          {activeCall.recording
                            ? `Total ${activeCall.duration}`
                            : "Unanswered"}
                        </p>
                      </div>
                    </div>

                    {/* Interactive Audio Waveform Player */}
                    {activeCall.recording ? (
                      <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-50/80 via-indigo-50/70 to-blue-50/70 border border-violet-200/80 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-violet-700">
                            HD Call Recording
                          </span>
                          <span className="text-[11px] font-mono font-bold text-slate-600">
                            {formatSeconds(playSec)} / {activeCall.duration}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-10 h-10 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-bold flex items-center justify-center shadow-md transition shrink-0"
                          >
                            {isPlaying ? "❚❚" : "▶"}
                          </button>

                          <div className="flex-1 flex items-center justify-between gap-1 h-14">
                            {waveHeights.map((h, idx) => {
                              const barPct = (idx / waveHeights.length) * 100;
                              const isPassed =
                                barPct <= playProgressPct && playSec > 0;
                              return (
                                <span
                                  key={idx}
                                  style={{
                                    height: `${h}px`,
                                    animationDelay: `${idx * 40}ms`,
                                  }}
                                  className={`w-1.5 rounded-full transition-colors ${
                                    isPlaying ? "wave-playing" : ""
                                  } ${isPassed ? "bg-violet-600" : "bg-violet-300/80"}`}
                                />
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 flex items-center justify-between gap-3">
                        <div>
                          <strong className="block text-xs font-extrabold text-rose-800">
                            Missed Call Follow-up Required
                          </strong>
                          <span className="text-[11px] text-rose-600">
                            Caller dropped after 4 rings on IVR Sales Line.
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            startLiveCall(activeCall.name, activeCall.phone)
                          }
                          className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0"
                        >
                          Call Now
                        </button>
                      </div>
                    )}

                    {/* AI Call Summary Box */}
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
                          ✨ AI Call Summary
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold">
                          {activeCall.sentiment}
                        </span>
                      </div>
                      <h2 className="text-sm font-bold text-slate-900 leading-relaxed">
                        {activeCall.aiSummary}
                      </h2>
                      <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                          Intent:{" "}
                          <strong className="text-slate-900">
                            {activeCall.status}
                          </strong>
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                          Score:{" "}
                          <strong className="text-emerald-600">
                            {activeCall.leadScore}
                          </strong>
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 font-semibold">
                          Next: <strong>{activeCall.nextAction}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Working Call Notes */}
                    <form onSubmit={handleSaveNote} className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-extrabold text-slate-800">
                          Sales Call Notes
                        </p>
                        <button
                          type="submit"
                          className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold transition"
                        >
                          + Save Note
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Add call notes, pricing commitments, or callback time..."
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white resize-none transition"
                      />
                    </form>

                    {activeCall.notes.length > 0 && (
                      <div className="space-y-2">
                        {activeCall.notes.map((n) => (
                          <div
                            key={n.id}
                            className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs"
                          >
                            <div className="flex justify-between text-[10px] font-bold text-amber-800 mb-0.5">
                              <span>{n.author}</span>
                              <span>{n.time}</span>
                            </div>
                            <p className="text-slate-700">{n.text}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center p-10 text-xs text-slate-400">
                  Select a call from the inbox to view recording and AI summary.
                </div>
              )}
            </div>

            {/* 3. RIGHT PANEL: CRM LEAD INTELLIGENCE & CALLBACK AUTOMATION (4 cols) */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 space-y-4">
              {activeCall ? (
                <>
                  <div className="text-center pb-4 border-b border-slate-100">
                    <div
                      className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${activeCall.avatarGrad} text-white text-base font-black flex items-center justify-center shadow-md`}
                    >
                      {activeCall.initials}
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 mt-2.5">
                      {activeCall.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {activeCall.company}
                    </p>
                    <p className="text-[11px] text-violet-600 font-semibold mt-0.5">
                      {activeCall.phone}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            `Opened WhatsApp chat for ${activeCall.name}`,
                          )
                        }
                        className="py-1.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold transition"
                      >
                        💬 WhatsApp
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            `Opened Gmail thread for ${activeCall.name}`,
                          )
                        }
                        className="py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition"
                      >
                        ✉️ Gmail
                      </button>
                    </div>
                  </div>

                  {/* Lead Score */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Lead Score
                      </span>
                      <span className="text-xs font-extrabold text-violet-600">
                        {activeCall.leadScore}/100 🔥
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${activeCall.leadScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Lead Details + Calculator */}
                  <dl className="space-y-2.5 pt-1 text-xs">
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-500 font-medium">
                        Deal Status
                      </dt>
                      <dd>
                        <select
                          value={activeCall.status}
                          onChange={(e) => handleStatusChange(e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >
                          <option>Callback</option>
                          <option>Qualified</option>
                          <option>Proposal</option>
                          <option>Negotiation</option>
                          <option>Won</option>
                        </select>
                      </dd>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <dt className="text-slate-500 font-medium">
                          Deal Value
                        </dt>
                        <dd className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900">
                            {activeCall.value}
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditingDeal(!editingDeal)}
                            className="text-[10px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md hover:bg-violet-100 transition"
                          >
                            {editingDeal ? "Close" : "Edit / Calc"}
                          </button>
                        </dd>
                      </div>

                      {editingDeal && (
                        <div className="animate-fade-up p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-[11px]">
                          <div className="grid grid-cols-2 gap-2">
                            <label className="block">
                              <span className="text-slate-500 font-semibold">
                                Seats
                              </span>
                              <input
                                type="number"
                                min="1"
                                value={seats}
                                onChange={(e) =>
                                  setSeats(
                                    Math.max(1, Number(e.target.value) || 1),
                                  )
                                }
                                className="mt-0.5 w-full px-2 py-1 bg-white border border-slate-300 rounded-lg font-bold text-slate-800"
                              />
                            </label>
                            <label className="block">
                              <span className="text-slate-500 font-semibold">
                                Plan / mo
                              </span>
                              <select
                                value={planRate}
                                onChange={(e) =>
                                  setPlanRate(Number(e.target.value))
                                }
                                className="mt-0.5 w-full px-1.5 py-1 bg-white border border-slate-300 rounded-lg font-bold text-slate-800"
                              >
                                <option value={1500}>Starter (₹1.5k)</option>
                                <option value={2500}>Pro (₹2.5k)</option>
                                <option value={4000}>Enterprise (₹4k)</option>
                              </select>
                            </label>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-slate-600 font-semibold">
                              Est:{" "}
                              <strong className="text-slate-900">
                                ₹{calculatedLakhs}L
                              </strong>{" "}
                              /yr
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleSaveDealValue(calculatedLakhs)
                              }
                              className="px-2.5 py-1 rounded-lg bg-violet-600 text-white font-bold hover:bg-violet-700"
                            >
                              Apply
                            </button>
                          </div>

                          <div className="pt-1.5 border-t border-slate-200 flex items-center gap-1.5">
                            <input
                              type="text"
                              value={customValue}
                              onChange={(e) => setCustomValue(e.target.value)}
                              placeholder="Custom (e.g. 14.4)"
                              className="flex-1 px-2 py-1 bg-white border border-slate-300 rounded-lg text-[11px] font-semibold"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                customValue && handleSaveDealValue(customValue)
                              }
                              className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold"
                            >
                              Set
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <dt className="text-slate-500 font-medium">Source</dt>
                      <dd className="font-bold text-slate-700">Cloud Dialer</dd>
                    </div>
                  </dl>

                  {/* Callback Automation Toggle Card */}
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Callback Automation
                    </p>
                    <div className="p-3 rounded-2xl bg-violet-50/70 border border-violet-200/80 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            activeCall.automationEnabled
                              ? "bg-violet-600 animate-ping"
                              : "bg-slate-400"
                          }`}
                        />
                        <div className="min-w-0">
                          <strong className="block text-xs font-extrabold text-slate-900 truncate">
                            Missed Call Callback
                          </strong>
                          <span className="text-[10px] text-violet-700 font-semibold">
                            {activeCall.automationEnabled
                              ? "Auto-follow-up within 15 mins"
                              : "Automation paused"}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleToggleAutomation}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition shrink-0 ${
                          activeCall.automationEnabled
                            ? "bg-violet-600 text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {activeCall.automationEnabled ? "ON" : "OFF"}
                      </button>
                    </div>
                  </div>

                  {/* Call Activity Timeline */}
                  <div className="pt-2 border-t border-slate-100 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Call Activity
                    </p>
                    <ol className="space-y-2">
                      {activeCall.activities.slice(0, 3).map((act, i) => (
                        <li
                          key={i}
                          className="flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                act.active
                                  ? "bg-violet-600 animate-ping"
                                  : "bg-emerald-500"
                              }`}
                            />
                            <span className="text-slate-700 font-medium truncate">
                              {act.text}
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold text-slate-400 shrink-0 ml-2">
                            {act.time}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </>
              ) : (
                <div className="text-center text-xs text-slate-400 py-12">
                  Select a call to view CRM details.
                </div>
              )}
            </aside>
          </section>
        </div>

        {/* QUICK CLOUD DIALPAD MODAL */}
        {dialpadOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
            onMouseDown={(e) =>
              e.target === e.currentTarget && setDialpadOpen(false)
            }
          >
            <div className="animate-fade-up w-full max-w-xs bg-white rounded-3xl border border-slate-200 shadow-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-900">
                  Cloud Dialer Keypad
                </span>
                <button
                  type="button"
                  onClick={() => setDialpadOpen(false)}
                  className="text-slate-400 hover:text-slate-700 font-bold text-lg"
                >
                  ×
                </button>
              </div>
              <input
                value={dialInput}
                onChange={(e) => setDialInput(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-base font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <div className="grid grid-cols-3 gap-2">
                {[
                  "1",
                  "2",
                  "3",
                  "4",
                  "5",
                  "6",
                  "7",
                  "8",
                  "9",
                  "*",
                  "0",
                  "#",
                ].map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDialInput((prev) => prev + key)}
                    className="py-2.5 rounded-xl bg-slate-50 hover:bg-violet-50 border border-slate-200 text-sm font-extrabold text-slate-800 transition"
                  >
                    {key}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDialInput((prev) => prev.slice(0, -1))}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  ⌫
                </button>
                <button
                  type="button"
                  onClick={() => startLiveCall("Outbound Dial", dialInput)}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold shadow-md"
                >
                  ☎ Call Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GENUINE 4-STEP CLOUD PHONE PROVIDER WIZARD */}
        {setupOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
            onMouseDown={(e) =>
              e.target === e.currentTarget && setSetupOpen(false)
            }
          >
            <section
              role="dialog"
              className="animate-fade-up w-full max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-200/80 text-violet-600 flex items-center justify-center">
                    <PhoneIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-violet-700">
                        Cloud Telephony × LWE CRM
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold">
                        SIP / WebRTC Ready
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Connect Cloud Phone & IVR Dialer
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSetupOpen(false)}
                  className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 text-lg font-bold"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-1">
                {/* Left Stepper */}
                <aside className="md:col-span-4 bg-slate-50/80 p-5 space-y-5 border-r border-slate-100">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Dialer Setup
                  </p>
                  <div className="space-y-4">
                    {wizardSteps.map((st) => {
                      const isDone = setupStep > st.num;
                      const isActive = setupStep === st.num;
                      return (
                        <button
                          key={st.num}
                          type="button"
                          disabled={st.num > setupStep}
                          onClick={() =>
                            st.num < setupStep && setSetupStep(st.num)
                          }
                          className={`w-full flex items-start gap-3 text-left ${
                            st.num > setupStep
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-pointer"
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                              isDone
                                ? "bg-emerald-500 text-white"
                                : isActive
                                  ? "bg-violet-600 text-white ring-4 ring-violet-100"
                                  : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {isDone ? "✓" : st.num}
                          </span>
                          <div className="min-w-0">
                            <strong className="block text-xs font-bold text-slate-900">
                              {st.title}
                            </strong>
                            <span
                              className={`text-[11px] block truncate ${
                                isActive
                                  ? "text-violet-700 font-semibold"
                                  : "text-slate-500"
                              }`}
                            >
                              {st.sub}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-[10px] text-slate-500 space-y-1">
                    <strong className="text-slate-800 block">
                      AI Transcription
                    </strong>
                    <p>
                      Every recorded call is automatically transcribed &
                      summarized into CRM notes.
                    </p>
                  </div>
                </aside>

                {/* Right Step Content */}
                <div className="md:col-span-8 p-6 flex flex-col justify-between space-y-5">
                  {/* STEP 1 */}
                  {setupStep === 1 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-violet-600">
                          Step 1 of 3
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Select Cloud Telephony Provider & IVR Number
                        </h3>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        {["Exotel (India)", "Twilio Cloud", "Knowlarity"].map(
                          (prov) => (
                            <button
                              key={prov}
                              type="button"
                              onClick={() =>
                                setPhoneConfig({
                                  ...phoneConfig,
                                  provider: prov,
                                })
                              }
                              className={`p-3 rounded-2xl border text-left transition ${
                                phoneConfig.provider === prov
                                  ? "border-violet-500 bg-violet-50/50 ring-2 ring-violet-100"
                                  : "border-slate-200 hover:border-slate-300"
                              }`}
                            >
                              <strong className="block text-xs font-extrabold text-slate-900">
                                {prov}
                              </strong>
                              <span className="text-[10px] text-slate-500">
                                SIP & REST API
                              </span>
                            </button>
                          ),
                        )}
                      </div>

                      <div className="space-y-3 text-xs">
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Virtual / Toll-Free Number
                          </span>
                          <input
                            value={phoneConfig.virtualNumber}
                            onChange={(e) =>
                              setPhoneConfig({
                                ...phoneConfig,
                                virtualNumber: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl font-mono font-semibold"
                          />
                        </label>
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Voice Data Region
                          </span>
                          <select
                            value={phoneConfig.region}
                            onChange={(e) =>
                              setPhoneConfig({
                                ...phoneConfig,
                                region: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl bg-white font-semibold"
                          >
                            <option>Mumbai (ap-south-1)</option>
                            <option>Singapore (ap-southeast-1)</option>
                            <option>US East (us-east-1)</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* STEP 2 */}
                  {setupStep === 2 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-violet-600">
                          Step 2 of 3 · {phoneConfig.provider} Auth
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Enter API SID & Voice Webhook Secret
                        </h3>
                      </div>

                      <div className="space-y-3 text-xs">
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Account SID / API Key
                          </span>
                          <input
                            value={phoneConfig.accountSid}
                            onChange={(e) =>
                              setPhoneConfig({
                                ...phoneConfig,
                                accountSid: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-xl font-mono text-[11px]"
                          />
                        </label>
                        <label className="block">
                          <div className="flex justify-between">
                            <span className="font-bold text-slate-700">
                              API Auth Token
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowToken(!showToken)}
                              className="text-[11px] font-bold text-violet-600"
                            >
                              {showToken ? "Hide" : "Show"}
                            </button>
                          </div>
                          <input
                            type={showToken ? "text" : "password"}
                            value={phoneConfig.apiToken}
                            onChange={(e) =>
                              setPhoneConfig({
                                ...phoneConfig,
                                apiToken: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-xl font-mono text-[11px]"
                          />
                        </label>
                      </div>

                      <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-xs space-y-1">
                        <span className="text-[10px] font-bold uppercase text-emerald-700">
                          Voice Permissions
                        </span>
                        <div className="flex justify-between font-semibold text-slate-700">
                          <span>Inbound & Outbound Click-to-Call</span>
                          <span className="text-emerald-600">✓</span>
                        </div>
                        <div className="flex justify-between font-semibold text-slate-700">
                          <span>Cloud Call Recording & Storage</span>
                          <span className="text-emerald-600">✓</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3 */}
                  {setupStep === 3 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                          Step 3 of 3 · Telephony Token Verified ✓
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          IVR, Recording & Missed-Call CRM Rules
                        </h3>
                      </div>

                      <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-xs">
                        <label className="flex items-center justify-between cursor-pointer">
                          <div>
                            <strong className="block text-slate-800">
                              Auto-record & AI summarize calls
                            </strong>
                            <span className="text-[11px] text-slate-500">
                              Generates waveform + intent summary.
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={phoneConfig.autoRecord}
                            onChange={(e) =>
                              setPhoneConfig({
                                ...phoneConfig,
                                autoRecord: e.target.checked,
                              })
                            }
                            className="w-4 h-4 rounded text-violet-600"
                          />
                        </label>
                        <div className="h-px bg-slate-200" />
                        <label className="flex items-center justify-between cursor-pointer">
                          <div>
                            <strong className="block text-slate-800">
                              Create CRM Lead on Missed Call
                            </strong>
                            <span className="text-[11px] text-slate-500">
                              Flags priority callback task within 15 mins.
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={phoneConfig.missedCallLead}
                            onChange={(e) =>
                              setPhoneConfig({
                                ...phoneConfig,
                                missedCallLead: e.target.checked,
                              })
                            }
                            className="w-4 h-4 rounded text-violet-600"
                          />
                        </label>
                        <div className="h-px bg-slate-200" />
                        <label className="flex items-center justify-between cursor-pointer">
                          <div>
                            <strong className="block text-slate-800">
                              Auto-send WhatsApp on Missed Call
                            </strong>
                            <span className="text-[11px] text-slate-500">
                              Instant apology + demo booking link.
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={phoneConfig.missedCallWhatsApp}
                            onChange={(e) =>
                              setPhoneConfig({
                                ...phoneConfig,
                                missedCallWhatsApp: e.target.checked,
                              })
                            }
                            className="w-4 h-4 rounded text-violet-600"
                          />
                        </label>
                      </div>

                      <label className="block text-xs">
                        <span className="font-bold text-slate-700">
                          IVR Ring Routing
                        </span>
                        <select
                          value={phoneConfig.assignTo}
                          onChange={(e) =>
                            setPhoneConfig({
                              ...phoneConfig,
                              assignTo: e.target.value,
                            })
                          }
                          className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-xl bg-white font-semibold"
                        >
                          <option>Round Robin (Sales Team)</option>
                          <option>Simultaneous Ring (All Agents)</option>
                          <option>Admin User Only</option>
                        </select>
                      </label>
                    </div>
                  )}

                  {/* STEP 4 */}
                  {setupStep === 4 && (
                    <div className="animate-fade-up text-center py-4 space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 border-2 border-emerald-400 text-emerald-600 flex items-center justify-center text-2xl font-black shadow-md">
                        ✓
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900">
                          Cloud Dialer Connected to LWE CRM!
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          SIP trunk & voice webhook verified. Inbound calls,
                          recordings & missed-call leads are live.
                        </p>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Provider</span>
                          <strong className="text-slate-900">
                            {phoneConfig.provider}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">IVR Number</span>
                          <strong className="text-violet-600 font-mono">
                            {phoneConfig.virtualNumber}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">
                            Recording & AI Summary
                          </span>
                          <strong className="text-emerald-600">
                            {phoneConfig.autoRecord ? "Enabled" : "Disabled"}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">SIP Status</span>
                          <strong className="text-emerald-600">
                            200 OK · Registered
                          </strong>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Footer Wizard Buttons */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    {setupStep > 1 && setupStep < 4 ? (
                      <button
                        type="button"
                        onClick={() => setSetupStep(setupStep - 1)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                      >
                        ← Back
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-medium">
                        {setupStep === 4
                          ? "Ready for HD calls"
                          : "WebRTC & SIP 2.0"}
                      </span>
                    )}

                    {setupStep === 1 && (
                      <button
                        type="button"
                        onClick={() => setSetupStep(2)}
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md"
                      >
                        Continue to API Auth →
                      </button>
                    )}

                    {setupStep === 2 && (
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleVerifyProvider}
                        className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md disabled:opacity-70"
                      >
                        {authLoading
                          ? "Verifying Account SID..."
                          : "Verify & Continue →"}
                      </button>
                    )}

                    {setupStep === 3 && (
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleActivateDialer}
                        className="relative overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white text-xs font-bold shadow-md disabled:opacity-70"
                      >
                        <span className="relative z-10">
                          {authLoading
                            ? "Registering SIP Trunk..."
                            : "Activate Cloud Dialer →"}
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-sm animate-shimmer" />
                      </button>
                    )}

                    {setupStep === 4 && (
                      <button
                        type="button"
                        onClick={() => {
                          setSetupOpen(false);
                          showToast(
                            `${phoneConfig.provider} Dialer connected & live!`,
                          );
                        }}
                        className="w-full py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md"
                      >
                        Done & Open Call Inbox →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default PhoneLeadsPage;
