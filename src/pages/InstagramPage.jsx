import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const initialConversations = [
  {
    id: 1,
    initials: "NK",
    name: "Neha Kapoor",
    handle: "@nehakapoor",
    followers: "14.2K followers",
    source: "Story reply",
    contextTag: "Replied to Story: 'LWE Omnichannel Demo'",
    detail: "Can your CRM auto-assign Instagram DMs?",
    value: "₹4.8L",
    status: "Qualified",
    leadScore: 89,
    time: "4m",
    unread: 2,
    avatarGrad: "from-amber-500 via-pink-500 to-purple-600",
    automationEnabled: true,
    messages: [
      {
        id: 1,
        sender: "in",
        text: "Can your CRM auto-assign Instagram DMs to our sales reps?",
        time: "10:24 AM",
        meta: "Story reply",
      },
      {
        id: 2,
        sender: "out",
        text: "Hi Neha! Yes, LWE CRM routes DMs, Story replies & Reel comments automatically via round-robin.",
        time: "10:26 AM",
        status: "Seen",
      },
    ],
    storyInteractions: [
      {
        id: 1,
        type: "Story Reply",
        media: "Product Launch Teaser",
        text: "Can your CRM auto-assign Instagram DMs?",
        time: "10:24 AM",
      },
      {
        id: 2,
        type: "Story Mention",
        media: "@lwecrm tagged in Story",
        text: "Checking out LWE CRM today!",
        time: "Yesterday",
      },
    ],
    activities: [
      { text: "Story reply captured as Lead", time: "10:24 AM", active: true },
      { text: "Auto-DM response delivered", time: "10:26 AM", active: false },
      { text: "Assigned to Sales Team", time: "10:27 AM", active: false },
    ],
  },
  {
    id: 2,
    initials: "KS",
    name: "Kabir Singh",
    handle: "@kabir.s",
    followers: "8.5K followers",
    source: "Direct message",
    contextTag: "Direct Message via IG Profile",
    detail: "Need details for the annual plan",
    value: "₹9.1L",
    status: "Proposal",
    leadScore: 84,
    time: "16m",
    unread: 1,
    avatarGrad: "from-pink-500 to-rose-600",
    automationEnabled: true,
    messages: [
      {
        id: 1,
        sender: "in",
        text: "Hey! Need pricing details for the annual 30-seat plan.",
        time: "10:12 AM",
        meta: "Direct message",
      },
    ],
    storyInteractions: [
      {
        id: 1,
        type: "DM Link Click",
        media: "Bio Link → Pricing",
        text: "Clicked pricing page link",
        time: "10:10 AM",
      },
    ],
    activities: [
      { text: "Inbound DM received", time: "10:12 AM", active: true },
      { text: "Proposal stage selected", time: "10:14 AM", active: false },
    ],
  },
  {
    id: 3,
    initials: "SM",
    name: "Shreya Malhotra",
    handle: "@shreyam",
    followers: "22.1K followers",
    source: "Reel comment",
    contextTag: "Commented 'PRICE' on Reel #14",
    detail: "Please share your pricing",
    value: "₹2.9L",
    status: "New",
    leadScore: 76,
    time: "23m",
    unread: 0,
    avatarGrad: "from-purple-600 to-indigo-600",
    automationEnabled: true,
    messages: [
      {
        id: 1,
        sender: "in",
        text: "Commented on Reel: Please share your pricing!",
        time: "09:58 AM",
        meta: "Reel comment",
      },
      {
        id: 2,
        sender: "out",
        text: "Hey Shreya! Just dropped our starter & pro plans in your DM.",
        time: "09:59 AM",
        status: "Seen",
      },
    ],
    storyInteractions: [
      {
        id: 1,
        type: "Reel Comment",
        media: "Reel: 3x Sales Automation",
        text: "Please share your pricing",
        time: "09:58 AM",
      },
    ],
    activities: [
      { text: "Reel keyword 'PRICE' matched", time: "09:58 AM", active: true },
      { text: "Instant Auto-DM sent", time: "09:59 AM", active: false },
    ],
  },
];

const quickReplyTemplates = [
  {
    label: "Send Pricing",
    text: "Hi! Here is our LWE CRM pricing breakdown — starts at ₹1,500/seat/mo with full IG + WhatsApp sync.",
  },
  {
    label: "Book 1:1 Demo",
    text: "Would love to show you a live walkthrough! Are you free tomorrow at 3:00 PM IST?",
  },
  {
    label: "Ask Email / Phone",
    text: "Could you please share your work email or WhatsApp number so I can send the proposal PDF?",
  },
];

const InstagramLogoIcon = ({
  className = "w-6 h-6",
  gradId = "ig-logo-main",
}) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient
        id={gradId}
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
      stroke={`url(#${gradId})`}
      strokeWidth="2.2"
    />
    <circle
      cx="12"
      cy="12"
      r="4.2"
      stroke={`url(#${gradId})`}
      strokeWidth="2.2"
    />
    <circle cx="17.5" cy="6.5" r="1.3" fill={`url(#${gradId})`} />
  </svg>
);

const MetaIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="#1877F2">
    <path d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z" />
  </svg>
);

const InstagramPage = () => {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(1);
  const [filterTab, setFilterTab] = useState("All"); // 'All' | 'DM' | 'Comments' | 'Qualified'
  const [chatTab, setChatTab] = useState("Messages"); // 'Messages' | 'Story replies' | 'Activity'
  const [search, setSearch] = useState("");
  const [reply, setReply] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [showNoteBox, setShowNoteBox] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");

  // Deal Value Calculator
  const [editingDeal, setEditingDeal] = useState(false);
  const [seats, setSeats] = useState(25);
  const [planRate, setPlanRate] = useState(2500);
  const [customValue, setCustomValue] = useState("");

  // 4-Step Instagram Graph API Connection Wizard
  const [setupOpen, setSetupOpen] = useState(false);
  const [setupStep, setSetupStep] = useState(1);
  const [authLoading, setAuthLoading] = useState(false);
  const [connectedHandle, setConnectedHandle] = useState(
    "LWE Official · @lwecrm",
  );
  const [igConfig, setIgConfig] = useState({
    accountType: "business", // 'business' | 'creator'
    handle: "@lwecrm",
    pageName: "LWE Official Page",
    pageId: "LWE_OFFICIAL_PAGE_9182",
    scopes: { messages: true, comments: true, stories: true },
    reelKeywords: ["PRICE", "DEMO", "CRM"],
    autoCaptureStories: true,
    assignTo: "Round Robin (Sales Team)",
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  // Filter conversations
  const visibleLeads = conversations.filter((item) => {
    const matchesTab =
      filterTab === "All" ||
      (filterTab === "DM" &&
        (item.source === "Direct message" || item.source === "Story reply")) ||
      (filterTab === "Comments" && item.source === "Reel comment") ||
      (filterTab === "Qualified" && item.status === "Qualified");
    const matchesSearch =
      `${item.name} ${item.handle} ${item.source} ${item.detail}`
        .toLowerCase()
        .includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const activeLead =
    visibleLeads.find((c) => c.id === selectedId) || visibleLeads[0] || null;
  const calculatedLakhs = ((seats * planRate * 12) / 100000).toFixed(1);

  const handleSelectLead = (id) => {
    setSelectedId(id);
    setEditingDeal(false);
    setCustomValue("");
    setShowQuickReplies(false);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)),
    );
  };

  const handleSend = () => {
    if (!reply.trim() || !activeLead) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeLead.id
          ? {
              ...c,
              detail: reply.trim(),
              time: "Now",
              leadScore: Math.min(100, c.leadScore + 3),
              messages: [
                ...c.messages,
                {
                  id: Date.now(),
                  sender: "out",
                  text: reply.trim(),
                  time: now,
                  status: "Delivered",
                },
              ],
              activities: [
                { text: "DM reply sent from LWE CRM", time: now, active: true },
                ...c.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : c,
      ),
    );
    setReply("");
    setShowQuickReplies(false);
    showToast(`DM sent to ${activeLead.handle}`);
  };

  const handleStatusChange = (newStatus) => {
    if (!activeLead) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeLead.id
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
    showToast(`Lead stage changed to ${newStatus}`);
  };

  const handleToggleAutomation = () => {
    if (!activeLead) return;
    const next = !activeLead.automationEnabled;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeLead.id ? { ...c, automationEnabled: next } : c,
      ),
    );
    showToast(
      next ? "Story & Reel Auto-DM enabled!" : "Auto-DM paused for this lead",
    );
  };

  const handleSaveDealValue = (rawVal) => {
    if (!activeLead || !rawVal) return;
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

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeLead.id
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

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim() || !activeLead) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeLead.id
          ? {
              ...c,
              activities: [
                { text: `Note: ${noteInput.trim()}`, time: now, active: true },
                ...c.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : c,
      ),
    );
    setNoteInput("");
    setShowNoteBox(false);
    setChatTab("Activity");
    showToast("Internal note added to activity!");
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      showToast("Instagram DMs, Stories & Reel comments synced!");
    }, 900);
  };

  const openSetupWizard = () => {
    setSetupStep(1);
    setAuthLoading(false);
    setSetupOpen(true);
  };

  const toggleKeyword = (kw) => {
    setIgConfig((prev) => ({
      ...prev,
      reelKeywords: prev.reelKeywords.includes(kw)
        ? prev.reelKeywords.filter((k) => k !== kw)
        : [...prev.reelKeywords, kw],
    }));
  };

  const handleMetaAuthorize = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setSetupStep(3);
    }, 800);
  };

  const handleActivateIG = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setConnectedHandle(`LWE Official · ${igConfig.handle}`);
      setSetupStep(4);
    }, 900);
  };

  const sourcePillClass = (src) => {
    if (src === "Story reply")
      return "bg-pink-50 text-pink-700 border-pink-200";
    if (src === "Reel comment")
      return "bg-purple-50 text-purple-700 border-purple-200";
    return "bg-amber-50 text-amber-700 border-amber-200";
  };

  const wizardSteps = [
    { num: 1, title: "Instagram Account", sub: igConfig.handle },
    { num: 2, title: "Meta Graph OAuth", sub: "Page & DM permissions" },
    { num: 3, title: "DM & Reel Rules", sub: "Keyword triggers" },
    { num: 4, title: "Live Sync Active", sub: "Webhook verified" },
  ];

  return (
    <div className="crm-shell min-h-screen bg-white text-slate-900">
      {/* Custom Smooth Animations */}
      <style>{`
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        @keyframes ringFill98 {
          from { stroke-dashoffset: 138; }
          to { stroke-dashoffset: 8; }
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-shimmer { animation: shimmerSweep 2.8s ease-in-out infinite; }
        .animate-ring-98 { animation: ringFill98 1.4s ease-out forwards; }
        .animate-fade-up { animation: fadeUp 0.25s ease-out; }
      `}</style>

      <Sidebar />

      <main
        className="crm-main instagram-main flex-1 min-w-0 bg-white relative"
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
            <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
            {toast}
          </div>
        )}

        {/* STICKY / FIXED TOP HEADER */}
        <header className="sticky top-0 z-30 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-slate-200/90 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-50 via-pink-50 to-purple-50 border border-pink-200/80 flex items-center justify-center shadow-sm shrink-0">
              <InstagramLogoIcon className="w-6 h-6" gradId="ig-header-grad" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-pink-700 bg-pink-50 border border-pink-200 px-2 py-0.5 rounded-full">
                  Connected Channel
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Meta Graph API Live
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 mt-0.5 flex-wrap">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Instagram Business
                </h1>
                <span className="text-xs font-semibold text-slate-500">
                  {connectedHandle}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSync}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 shadow-sm transition"
            >
              <svg
                className={`w-3.5 h-3.5 text-pink-600 ${syncing ? "animate-spin" : ""}`}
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
              {syncing ? "Syncing..." : "Sync Now"}
            </button>

            <button
              type="button"
              onClick={openSetupWizard}
              className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 text-white text-xs font-bold shadow-md shadow-pink-500/25 hover:opacity-95 transition active:scale-95"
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
            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-pink-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Leads Received
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <strong className="text-2xl font-black text-slate-900">
                    1,210
                  </strong>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    ↗ +14.2%
                  </span>
                </div>
                <small className="text-[11px] text-slate-400 font-medium">
                  DMs, Stories & Reels
                </small>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-pink-50 border border-pink-200 text-pink-600 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-ping" />
                LIVE
              </span>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Avg. Response
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  2m 04s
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

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-purple-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  DM Delivery
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  98.1%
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
                    stroke="#DB2777"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="138"
                    className="animate-ring-98"
                  />
                </svg>
                <span className="absolute text-[10px] font-extrabold text-pink-700">
                  98%
                </span>
              </div>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-amber-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Active Flows
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  06
                </strong>
                <small className="text-[11px] font-bold text-purple-600">
                  Story + Reel automation
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-50 to-pink-50 border border-pink-100 text-pink-600 flex items-center justify-center">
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
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </article>
          </section>

          {/* MAIN 3-PANEL INSTAGRAM CRM WORKSPACE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* 1. LEFT PANEL: INSTAGRAM INBOX LIST (3 cols) */}
            <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              <div className="p-3.5 border-b border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-pink-600">
                      Instagram Messages
                    </p>
                    <strong className="text-sm font-extrabold text-slate-900">
                      {visibleLeads.length} conversations
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={openSetupWizard}
                    title="Instagram settings"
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
                    placeholder="Search DMs & comments..."
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white transition"
                  />
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-1.5">
                  {["All", "DM", "Comments", "Qualified"].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilterTab(tab)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition ${
                        filterTab === tab
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Conversation Rows */}
              <div className="flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[540px]">
                {visibleLeads.length > 0 ? (
                  visibleLeads.map((item) => {
                    const isSelected = activeLead && activeLead.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectLead(item.id)}
                        className={`w-full text-left p-3.5 transition-all flex items-start gap-3 ${
                          isSelected
                            ? "bg-pink-50/60 border-l-4 border-l-pink-500"
                            : "hover:bg-slate-50 border-l-4 border-l-transparent"
                        }`}
                      >
                        {/* Instagram Gradient Story Ring Avatar */}
                        <div className="p-0.5 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 shrink-0">
                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${item.avatarGrad} text-white text-xs font-bold flex items-center justify-center ring-2 ring-white`}
                          >
                            {item.initials}
                          </div>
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
                            {item.detail}
                          </p>
                          <div className="flex items-center justify-between mt-1.5">
                            <span
                              className={`px-2 py-0.5 text-[9px] font-bold border rounded-full ${sourcePillClass(item.source)}`}
                            >
                              {item.source} · {item.value}
                            </span>
                            {item.unread > 0 && (
                              <span className="w-4 h-4 rounded-full bg-pink-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                                {item.unread}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-xs text-slate-400">
                    No Instagram messages match this filter.
                  </div>
                )}
              </div>
            </aside>

            {/* 2. CENTER PANEL: LIVE INSTAGRAM DM WORKSPACE (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              {activeLead ? (
                <>
                  {/* Chat Header */}
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-3 bg-white">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-0.5 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 shrink-0">
                        <div
                          className={`w-9 h-9 rounded-full bg-gradient-to-br ${activeLead.avatarGrad} text-white text-xs font-bold flex items-center justify-center ring-2 ring-white`}
                        >
                          {activeLead.initials}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <strong className="block text-sm font-extrabold text-slate-900 truncate">
                          {activeLead.name}
                        </strong>
                        <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
                          <span className="text-pink-600 font-semibold">
                            {activeLead.handle}
                          </span>
                          <span>·</span>
                          <span>{activeLead.source}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            `Opened ${activeLead.handle} Instagram profile`,
                          )
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 text-xs font-bold transition"
                      >
                        View Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowNoteBox(!showNoteBox)}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition"
                      >
                        + Note
                      </button>
                    </div>
                  </div>

                  {/* Quick Inline Note Drawer */}
                  {showNoteBox && (
                    <form
                      onSubmit={handleSaveNote}
                      className="animate-fade-up px-4 py-2.5 bg-amber-50/70 border-b border-amber-200 flex items-center gap-2"
                    >
                      <input
                        value={noteInput}
                        onChange={(e) => setNoteInput(e.target.value)}
                        placeholder={`Add private CRM note for ${activeLead.name}...`}
                        className="flex-1 px-3 py-1.5 bg-white border border-amber-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-amber-400"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold"
                      >
                        Save
                      </button>
                    </form>
                  )}

                  {/* Tabs */}
                  <div className="px-4 pt-2 border-b border-slate-100 flex items-center gap-4 bg-slate-50/40">
                    {["Messages", "Story replies", "Activity"].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setChatTab(tab)}
                        className={`pb-2.5 text-xs font-bold border-b-2 transition ${
                          chatTab === tab
                            ? "border-pink-500 text-pink-700"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* TAB 1: MESSAGES */}
                  {chatTab === "Messages" && (
                    <>
                      <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[400px] bg-slate-50/60">
                        {/* Context Card (Reel/Story Origin) */}
                        <div className="mx-auto max-w-xs p-2.5 rounded-xl bg-white border border-pink-200/70 shadow-xs text-center space-y-0.5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-pink-600">
                            {activeLead.source}
                          </span>
                          <p className="text-[11px] font-semibold text-slate-700">
                            {activeLead.contextTag}
                          </p>
                        </div>

                        {activeLead.messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`animate-fade-up flex ${
                              msg.sender === "out"
                                ? "justify-end"
                                : "justify-start"
                            }`}
                          >
                            <div
                              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                                msg.sender === "out"
                                  ? "bg-gradient-to-r from-pink-500 via-fuchsia-600 to-purple-600 text-white rounded-br-sm"
                                  : "bg-white border border-slate-200/90 text-slate-800 rounded-bl-sm"
                              }`}
                            >
                              <p>{msg.text}</p>
                              <div
                                className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
                                  msg.sender === "out"
                                    ? "text-pink-100"
                                    : "text-slate-400"
                                }`}
                              >
                                <time>{msg.time}</time>
                                {msg.sender === "out" && (
                                  <span>· {msg.status}</span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Quick Reply Chips Drawer */}
                      {showQuickReplies && (
                        <div className="animate-fade-up px-4 py-2.5 bg-pink-50/70 border-t border-pink-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-pink-700">
                              Instagram Quick Replies
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowQuickReplies(false)}
                              className="text-xs font-bold text-slate-500"
                            >
                              ×
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {quickReplyTemplates.map((tpl) => (
                              <button
                                key={tpl.label}
                                type="button"
                                onClick={() => {
                                  setReply(tpl.text);
                                  setShowQuickReplies(false);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-white border border-pink-200 hover:bg-pink-600 hover:text-white text-[11px] font-bold text-pink-700 transition shadow-xs"
                              >
                                + {tpl.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Composer */}
                      <div className="p-3 border-t border-slate-100 bg-white flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            showToast("Media & heart reaction picker opened")
                          }
                          className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold flex items-center justify-center shrink-0 transition"
                        >
                          ＋
                        </button>
                        <input
                          value={reply}
                          onChange={(e) => setReply(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleSend()}
                          placeholder={`Reply to ${activeLead.handle}...`}
                          className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white transition"
                        />
                        <button
                          type="button"
                          onClick={() => setShowQuickReplies(!showQuickReplies)}
                          className={`px-3 py-2 rounded-xl border text-xs font-bold transition ${
                            showQuickReplies
                              ? "bg-pink-50 border-pink-300 text-pink-700"
                              : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          Quick reply
                        </button>
                        <button
                          type="button"
                          onClick={handleSend}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 hover:opacity-95 text-white text-xs font-bold shadow-sm transition active:scale-95"
                        >
                          Send ↗
                        </button>
                      </div>
                    </>
                  )}

                  {/* TAB 2: STORY & REEL REPLIES */}
                  {chatTab === "Story replies" && (
                    <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[470px]">
                      {activeLead.storyInteractions.map((st) => (
                        <div
                          key={st.id}
                          className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50/60 via-pink-50/60 to-purple-50/60 border border-pink-200/70 space-y-1.5"
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-extrabold uppercase tracking-wider text-pink-700">
                              {st.type} · {st.media}
                            </span>
                            <span className="text-slate-400 font-semibold">
                              {st.time}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-800">
                            "{st.text}"
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setChatTab("Messages");
                              setReply(
                                `Thanks for your ${st.type.toLowerCase()}! `,
                              );
                            }}
                            className="text-[11px] font-bold text-pink-600 hover:underline pt-1"
                          >
                            Reply in DM →
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* TAB 3: ACTIVITY */}
                  {chatTab === "Activity" && (
                    <div className="flex-1 p-5 overflow-y-auto max-h-[470px]">
                      <ol className="space-y-3">
                        {activeLead.activities.map((act, i) => (
                          <li
                            key={i}
                            className="flex items-center justify-between text-xs p-3 rounded-xl bg-slate-50 border border-slate-200/70"
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`w-2.5 h-2.5 rounded-full ${
                                  act.active
                                    ? "bg-pink-500 animate-ping"
                                    : "bg-blue-500"
                                }`}
                              />
                              <span className="font-semibold text-slate-800">
                                {act.text}
                              </span>
                            </div>
                            <span className="text-[11px] font-semibold text-slate-400">
                              {act.time}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center p-10 text-xs text-slate-400">
                  Select an Instagram conversation to view messages.
                </div>
              )}
            </div>

            {/* 3. RIGHT PANEL: CRM LEAD INTELLIGENCE & AUTOMATION (4 cols) */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 space-y-4">
              {activeLead ? (
                <>
                  <div className="text-center pb-4 border-b border-slate-100">
                    <div className="p-0.5 rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 inline-block shadow-md">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeLead.avatarGrad} text-white text-base font-black flex items-center justify-center ring-2 ring-white`}
                      >
                        {activeLead.initials}
                      </div>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 mt-2.5">
                      {activeLead.name}
                    </h3>
                    <p className="text-xs font-semibold text-pink-600">
                      {activeLead.handle}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {activeLead.followers}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            `Calling ${activeLead.name} via Cloud Phone...`,
                          )
                        }
                        className="py-1.5 px-3 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 text-xs font-bold transition"
                      >
                        📞 Call
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            `Opening WhatsApp chat for ${activeLead.name}`,
                          )
                        }
                        className="py-1.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold transition"
                      >
                        💬 WhatsApp
                      </button>
                    </div>
                  </div>

                  {/* Lead Score */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Lead Score
                      </span>
                      <span className="text-xs font-extrabold text-pink-600">
                        {activeLead.leadScore}/100 🔥
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 rounded-full transition-all duration-500"
                        style={{ width: `${activeLead.leadScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Lead Details + Deal Calculator */}
                  <dl className="space-y-2.5 pt-1 text-xs">
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-500 font-medium">Source</dt>
                      <dd
                        className={`px-2 py-0.5 text-[10px] font-bold border rounded-full ${sourcePillClass(activeLead.source)}`}
                      >
                        {activeLead.source}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between">
                      <dt className="text-slate-500 font-medium">
                        Deal Status
                      </dt>
                      <dd>
                        <select
                          value={activeLead.status}
                          onChange={(e) => handleStatusChange(e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
                        >
                          <option>New</option>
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
                            {activeLead.value}
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditingDeal(!editingDeal)}
                            className="text-[10px] font-bold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-md hover:bg-pink-100 transition"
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
                              className="px-2.5 py-1 rounded-lg bg-pink-600 text-white font-bold hover:bg-pink-700"
                            >
                              Apply
                            </button>
                          </div>

                          <div className="pt-1.5 border-t border-slate-200 flex items-center gap-1.5">
                            <input
                              type="text"
                              value={customValue}
                              onChange={(e) => setCustomValue(e.target.value)}
                              placeholder="Custom (e.g. 4.8)"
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
                  </dl>

                  {/* Story & Reel Automation Card */}
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Instagram Automation
                    </p>
                    <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-50/70 via-pink-50/70 to-purple-50/70 border border-pink-200/80 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            activeLead.automationEnabled
                              ? "bg-pink-500 animate-ping"
                              : "bg-slate-400"
                          }`}
                        />
                        <div className="min-w-0">
                          <strong className="block text-xs font-extrabold text-slate-900 truncate">
                            Story Lead Follow-up
                          </strong>
                          <span className="text-[10px] text-pink-700 font-semibold">
                            {activeLead.automationEnabled
                              ? "Auto response + owner assignment"
                              : "Automation paused"}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleToggleAutomation}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition shrink-0 ${
                          activeLead.automationEnabled
                            ? "bg-pink-600 text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {activeLead.automationEnabled ? "ON" : "OFF"}
                      </button>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="pt-2 border-t border-slate-100 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Recent Activity
                    </p>
                    <ol className="space-y-2">
                      {activeLead.activities.slice(0, 3).map((act, i) => (
                        <li
                          key={i}
                          className="flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                act.active
                                  ? "bg-pink-500 animate-ping"
                                  : "bg-blue-500"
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
                  Select a lead to view CRM details.
                </div>
              )}
            </aside>
          </section>
        </div>

        {/* REALISTIC 4-STEP INSTAGRAM GRAPH API CONNECTION WIZARD */}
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
                  <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-200/80 flex items-center justify-center relative">
                    <InstagramLogoIcon
                      className="w-5 h-5"
                      gradId="ig-modal-grad"
                    />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                      <MetaIcon className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-pink-700">
                        Instagram × LWE CRM Integration
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[9px] font-bold">
                        Meta Graph API
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Connect Instagram Professional to CRM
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
                    Connection Flow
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
                                  ? "bg-pink-600 text-white ring-4 ring-pink-100"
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
                                  ? "text-pink-700 font-semibold"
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
                      Requirement
                    </strong>
                    <p>
                      Instagram must be a Professional (Business or Creator)
                      account linked to a Facebook Page.
                    </p>
                  </div>
                </aside>

                {/* Right Step Content */}
                <div className="md:col-span-8 p-6 flex flex-col justify-between space-y-5">
                  {/* STEP 1 */}
                  {setupStep === 1 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-pink-600">
                          Step 1 of 3
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Select Professional Account & Linked Page
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setIgConfig({
                              ...igConfig,
                              accountType: "business",
                            })
                          }
                          className={`p-3.5 rounded-2xl border text-left transition ${
                            igConfig.accountType === "business"
                              ? "border-pink-500 bg-pink-50/40 ring-2 ring-pink-100"
                              : "border-slate-200"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <InstagramLogoIcon
                              className="w-5 h-5"
                              gradId="ig-step-1"
                            />
                            <span className="text-[10px] font-bold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-full">
                              Recommended
                            </span>
                          </div>
                          <strong className="block text-xs font-extrabold text-slate-900 mt-2">
                            Business Account
                          </strong>
                          <span className="text-[11px] text-slate-500">
                            Full DM, Story & Ad API
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setIgConfig({ ...igConfig, accountType: "creator" })
                          }
                          className={`p-3.5 rounded-2xl border text-left transition ${
                            igConfig.accountType === "creator"
                              ? "border-purple-500 bg-purple-50/40 ring-2 ring-purple-100"
                              : "border-slate-200"
                          }`}
                        >
                          <MetaIcon className="w-5 h-5" />
                          <strong className="block text-xs font-extrabold text-slate-900 mt-2">
                            Creator Account
                          </strong>
                          <span className="text-[11px] text-slate-500">
                            DM & Reel comment sync
                          </span>
                        </button>
                      </div>

                      <div className="space-y-3 text-xs">
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Instagram Handle
                          </span>
                          <input
                            value={igConfig.handle}
                            onChange={(e) =>
                              setIgConfig({
                                ...igConfig,
                                handle: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 font-medium"
                          />
                        </label>
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Linked Facebook Page Name
                          </span>
                          <input
                            value={igConfig.pageName}
                            onChange={(e) =>
                              setIgConfig({
                                ...igConfig,
                                pageName: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 font-medium"
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  {/* STEP 2 */}
                  {setupStep === 2 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          Step 2 of 3 · Meta Business Login
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Authorize Instagram Messaging Permissions
                        </h3>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <MetaIcon className="w-4 h-4" />
                            <span className="text-xs font-bold text-slate-700">
                              Continue with Facebook / Meta
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold text-slate-500">
                            graph.facebook.com
                          </span>
                        </div>

                        <div className="p-4 space-y-3 text-xs">
                          <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                            <div>
                              <strong className="block text-slate-900">
                                {igConfig.handle} ↔ {igConfig.pageName}
                              </strong>
                              <span className="text-[11px] text-slate-500 font-mono">
                                Page ID: {igConfig.pageId}
                              </span>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                              Linked
                            </span>
                          </div>

                          <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={igConfig.scopes.messages}
                              onChange={(e) =>
                                setIgConfig({
                                  ...igConfig,
                                  scopes: {
                                    ...igConfig.scopes,
                                    messages: e.target.checked,
                                  },
                                })
                              }
                              className="mt-0.5 rounded text-pink-600"
                            />
                            <div>
                              <strong className="block text-slate-800">
                                Manage & respond to DMs
                                (instagram_manage_messages)
                              </strong>
                              <span className="text-[11px] text-slate-500">
                                Syncs all incoming DMs & Story replies into LWE
                                CRM.
                              </span>
                            </div>
                          </label>

                          <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={igConfig.scopes.comments}
                              onChange={(e) =>
                                setIgConfig({
                                  ...igConfig,
                                  scopes: {
                                    ...igConfig.scopes,
                                    comments: e.target.checked,
                                  },
                                })
                              }
                              className="mt-0.5 rounded text-pink-600"
                            />
                            <div>
                              <strong className="block text-slate-800">
                                Read & reply to Reel comments
                                (instagram_manage_comments)
                              </strong>
                              <span className="text-[11px] text-slate-500">
                                Triggers automatic DM replies on Reel keywords.
                              </span>
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3 */}
                  {setupStep === 3 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                          Step 3 of 3 · Meta Token Verified ✓
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Reel Keyword Triggers & Lead Capture Rules
                        </h3>
                      </div>

                      <div>
                        <span className="block text-xs font-bold text-slate-700 mb-1.5">
                          Auto-DM when users comment these keywords on
                          Reels/Posts:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {["PRICE", "DEMO", "CRM", "LINK", "DETAILS"].map(
                            (kw) => {
                              const active = igConfig.reelKeywords.includes(kw);
                              return (
                                <button
                                  key={kw}
                                  type="button"
                                  onClick={() => toggleKeyword(kw)}
                                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                                    active
                                      ? "bg-pink-600 text-white border-pink-600 shadow-xs"
                                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                  }`}
                                >
                                  {active ? `✓ ${kw}` : kw}
                                </button>
                              );
                            },
                          )}
                        </div>
                      </div>

                      <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-xs">
                        <label className="flex items-center justify-between cursor-pointer">
                          <div>
                            <strong className="block text-slate-800">
                              Capture Story replies & mentions as Leads
                            </strong>
                            <span className="text-[11px] text-slate-500">
                              Every Story interaction creates a CRM lead card.
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={igConfig.autoCaptureStories}
                            onChange={(e) =>
                              setIgConfig({
                                ...igConfig,
                                autoCaptureStories: e.target.checked,
                              })
                            }
                            className="w-4 h-4 rounded text-pink-600"
                          />
                        </label>
                      </div>

                      <label className="block text-xs">
                        <span className="font-bold text-slate-700">
                          Auto-Assign New IG Leads To
                        </span>
                        <select
                          value={igConfig.assignTo}
                          onChange={(e) =>
                            setIgConfig({
                              ...igConfig,
                              assignTo: e.target.value,
                            })
                          }
                          className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-xl bg-white font-semibold"
                        >
                          <option>Round Robin (Sales Team)</option>
                          <option>Admin User</option>
                          <option>Social Media Desk</option>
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
                          Instagram Connected to LWE CRM!
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          DMs, Story replies, and Reel comment triggers are now
                          syncing in real time.
                        </p>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-500">
                            Instagram Handle
                          </span>
                          <strong className="text-pink-600">
                            {igConfig.handle}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Linked FB Page</span>
                          <strong className="text-slate-900">
                            {igConfig.pageName}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">
                            Reel Auto-DM Keywords
                          </span>
                          <strong className="text-slate-900">
                            {igConfig.reelKeywords.join(", ") || "None"}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Webhook Status</span>
                          <strong className="text-emerald-600">
                            200 OK · Live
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
                          ? "Ready to capture leads"
                          : "Meta Graph API v21.0"}
                      </span>
                    )}

                    {setupStep === 1 && (
                      <button
                        type="button"
                        onClick={() => setSetupStep(2)}
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md"
                      >
                        Continue with Meta →
                      </button>
                    )}

                    {setupStep === 2 && (
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleMetaAuthorize}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md disabled:opacity-70"
                      >
                        {authLoading
                          ? "Authorizing via Meta..."
                          : "Allow & Authorize Page →"}
                      </button>
                    )}

                    {setupStep === 3 && (
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleActivateIG}
                        className="relative overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 text-white text-xs font-bold shadow-md disabled:opacity-70"
                      >
                        <span className="relative z-10">
                          {authLoading
                            ? "Subscribing Webhook..."
                            : "Verify & Activate Sync →"}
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
                            `${igConfig.handle} connected & syncing live!`,
                          );
                        }}
                        className="w-full py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md"
                      >
                        Done & Open Instagram Inbox →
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

export default InstagramPage;
