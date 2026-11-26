import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const ChannelIcon = ({ channel, className = "w-4 h-4" }) => {
  switch (channel) {
    case "WhatsApp":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#25D366">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.46 15.7C17.23 16.35 16.12 16.95 15.58 17.03C15.08 17.1 14.44 17.13 13.73 16.91C13.3 16.77 12.75 16.59 12.05 16.29C9.1 15.02 7.18 12.04 7.03 11.85C6.88 11.65 5.83 10.26 5.83 8.81C5.83 7.36 6.59 6.65 6.86 6.36C7.13 6.06 7.45 5.99 7.65 5.99H8.22C8.4 5.99 8.65 5.92 8.89 6.5C9.14 7.09 9.73 8.54 9.8 8.69C9.88 8.84 9.93 9.02 9.83 9.21C9.73 9.41 9.68 9.53 9.53 9.7C9.38 9.88 9.22 10.1 9.09 10.23C8.94 10.38 8.79 10.54 8.96 10.84C9.13 11.13 9.73 12.11 10.61 12.89C11.74 13.9 12.7 14.21 12.99 14.36C13.29 14.51 13.46 14.48 13.63 14.28C13.81 14.08 14.38 13.41 14.58 13.11C14.78 12.81 14.98 12.86 15.25 12.96C15.52 13.06 16.98 13.78 17.28 13.93C17.58 14.08 17.78 14.15 17.85 14.28C17.93 14.41 17.93 15.05 17.46 15.7Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient
              id="ig-inbox"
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
            stroke="url(#ig-inbox)"
            strokeWidth="2.2"
          />
          <circle
            cx="12"
            cy="12"
            r="4.2"
            stroke="url(#ig-inbox)"
            strokeWidth="2.2"
          />
          <circle cx="17.5" cy="6.5" r="1.3" fill="url(#ig-inbox)" />
        </svg>
      );
    case "Facebook":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#1877F2">
          <path d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z" />
        </svg>
      );
    case "Gmail":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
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
      );
    default:
      return (
        <svg
          className={`${className} text-violet-600`}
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
      );
  }
};

const initialInboxRows = [
  {
    id: 1,
    initials: "AS",
    name: "Aarav Sharma",
    company: "Apex FinTech",
    contact: "+91 98765 43210",
    channel: "WhatsApp",
    snippet: "Please share the enterprise plan for 45 seats.",
    time: "12:42 PM",
    value: "₹12.4L",
    status: "New",
    owner: "Admin User",
    unread: true,
    avatarGrad: "from-emerald-500 to-teal-600",
    thread: [
      {
        sender: "in",
        text: "Hi LWE team! Please share the enterprise plan for 45 seats.",
        time: "12:42 PM",
      },
    ],
  },
  {
    id: 2,
    initials: "NK",
    name: "Neha Kapoor",
    company: "Velvet Retail",
    contact: "@nehakapoor · +91 98201 44128",
    channel: "Facebook",
    snippet: "I submitted the lead form for a product demo.",
    time: "12:38 PM",
    value: "₹4.8L",
    status: "Qualified",
    owner: "Riya Sharma",
    unread: true,
    avatarGrad: "from-blue-600 to-indigo-600",
    thread: [
      {
        sender: "in",
        text: "Submitted Meta Lead Ad Form: Looking for an omnichannel CRM demo this week.",
        time: "12:38 PM",
      },
      {
        sender: "out",
        text: "Hi Neha! Thanks for submitting the form. Sending available slots now.",
        time: "12:39 PM",
      },
    ],
  },
  {
    id: 3,
    initials: "EV",
    name: "Elena Vance",
    company: "Northstar Logistics",
    contact: "elena@northstar.in",
    channel: "Gmail",
    snippet: "Revised proposal and commercial terms are attached.",
    time: "12:31 PM",
    value: "₹19.5L",
    status: "Proposal",
    owner: "Admin User",
    unread: false,
    avatarGrad: "from-rose-500 to-orange-500",
    thread: [
      {
        sender: "in",
        text: "Thank you for sharing the proposal. We reviewed the annual terms and are ready for final commercial sign-off.",
        time: "12:31 PM",
      },
    ],
  },
  {
    id: 4,
    initials: "KS",
    name: "Kabir Singh",
    company: "Studio K",
    contact: "@kabir.s",
    channel: "Instagram",
    snippet: "Replied to Story: Can we get annual pricing for 25 reps?",
    time: "12:27 PM",
    value: "₹6.5L",
    status: "New",
    owner: "Unassigned",
    unread: true,
    avatarGrad: "from-amber-500 via-pink-500 to-purple-600",
    thread: [
      {
        sender: "in",
        text: "Replied to your Story: Can we get annual pricing for 25 sales reps?",
        time: "12:27 PM",
      },
    ],
  },
  {
    id: 5,
    initials: "PI",
    name: "Priya Iyer",
    company: "Iyer MedTech",
    contact: "+91 98201 44320",
    channel: "Phone",
    snippet: "Missed call · callback requested for tomorrow.",
    time: "12:24 PM",
    value: "₹4.2L",
    status: "Follow-up",
    owner: "Karan Patel",
    unread: false,
    avatarGrad: "from-violet-600 to-purple-600",
    thread: [
      {
        sender: "in",
        text: "Missed inbound call on IVR Sales Line (Press 1). Auto-SMS sent for callback.",
        time: "12:24 PM",
      },
    ],
  },
];

const aiQuickReplies = [
  "Hi! Sharing the customized LWE CRM proposal & pricing sheet right away.",
  "Sure! Would tomorrow at 11:30 AM IST work for a quick 15-min live demo?",
  "Thanks for reaching out! I've assigned a dedicated specialist to assist you.",
];

const InboxPage = () => {
  const [rows, setRows] = useState(initialInboxRows);
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFiltersBar, setShowFiltersBar] = useState(false);
  const [checkedIds, setCheckedIds] = useState([]);
  const [replyText, setReplyText] = useState("");
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [assignTargetOwner, setAssignTargetOwner] = useState("Riya Sharma");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2700);
  };

  const visibleRows = rows.filter((row) => {
    const matchesSearch =
      `${row.name} ${row.company} ${row.channel} ${row.snippet} ${row.status}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchesChannel =
      channelFilter === "All" || row.channel === channelFilter;
    const matchesStatus = statusFilter === "All" || row.status === statusFilter;
    return matchesSearch && matchesChannel && matchesStatus;
  });

  const activeRow =
    visibleRows.find((r) => r.id === selectedId) || visibleRows[0] || null;
  const unreadTotal = rows.filter((r) => r.unread).length;
  const waitingTotal = rows.filter(
    (r) => r.status === "New" || r.status === "Follow-up",
  ).length;

  const handleSelectRow = (id) => {
    setSelectedId(id);
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, unread: false } : r)),
    );
  };

  const toggleCheck = (id, e) => {
    e.stopPropagation();
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleSendReply = () => {
    if (!replyText.trim() || !activeRow) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setRows((prev) =>
      prev.map((r) =>
        r.id === activeRow.id
          ? {
              ...r,
              snippet: replyText.trim(),
              time: now,
              status: r.status === "New" ? "Qualified" : r.status,
              thread: [
                ...r.thread,
                { sender: "out", text: replyText.trim(), time: now },
              ],
            }
          : r,
      ),
    );
    showToast(`Reply sent via ${activeRow.channel} to ${activeRow.name}!`);
    setReplyText("");
  };

  const handleUpdateField = (id, field, val) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: val } : r)),
    );
    showToast(`Updated ${field} to ${val}`);
  };

  const handleBulkAssign = (e) => {
    e.preventDefault();
    const targetIds =
      checkedIds.length > 0 ? checkedIds : activeRow ? [activeRow.id] : [];
    if (!targetIds.length) {
      setAssignModalOpen(false);
      return;
    }
    setRows((prev) =>
      prev.map((r) =>
        targetIds.includes(r.id) ? { ...r, owner: assignTargetOwner } : r,
      ),
    );
    setCheckedIds([]);
    setAssignModalOpen(false);
    showToast(`Assigned ${targetIds.length} lead(s) to ${assignTargetOwner}!`);
  };

  const statusPillClass = (status) => {
    if (status === "New")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (status === "Qualified")
      return "bg-blue-50 text-blue-700 border-blue-200";
    if (status === "Proposal")
      return "bg-rose-50 text-rose-700 border-rose-200";
    if (status === "Won") return "bg-teal-50 text-teal-700 border-teal-200";
    return "bg-violet-50 text-violet-700 border-violet-200";
  };

  const channelActionBg = (channel) => {
    if (channel === "WhatsApp") return "from-emerald-500 to-teal-600";
    if (channel === "Instagram")
      return "from-amber-500 via-pink-500 to-purple-600";
    if (channel === "Facebook") return "from-blue-600 to-indigo-600";
    if (channel === "Gmail") return "from-rose-500 to-orange-500";
    return "from-violet-600 to-indigo-600";
  };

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
          to { stroke-dashoffset: 6; }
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
        className="crm-main inbox-main flex-1 min-w-0 bg-white relative"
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
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {toast}
          </div>
        )}

        {/* STICKY / FIXED TOP HEADER */}
        <header className="sticky top-0 z-30 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-slate-200/90 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-50 via-indigo-50 to-fuchsia-50 border border-indigo-200/80 flex items-center justify-center shadow-sm shrink-0">
              <svg
                className="w-6 h-6 text-indigo-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
                  All Channels · Live Sync
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  5 Channels Connected
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 mt-0.5 flex-wrap">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Unified Inbox
                </h1>
                <span className="text-xs font-semibold text-slate-500">
                  {unreadTotal} unread across WhatsApp, IG, Meta, Gmail & Phone
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowFiltersBar(!showFiltersBar)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold shadow-sm transition ${
                showFiltersBar
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
              }`}
            >
              <span>⚙</span>
              <span>Filters</span>
            </button>

            <button
              type="button"
              onClick={() => setAssignModalOpen(true)}
              className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-600 text-white text-xs font-bold shadow-md shadow-indigo-500/25 hover:opacity-95 transition active:scale-95"
            >
              <span className="relative z-10">
                + Assign Leads{" "}
                {checkedIds.length > 0 ? `(${checkedIds.length})` : ""}
              </span>
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-sm animate-shimmer" />
            </button>
          </div>
        </header>

        {/* SCROLLABLE BODY CONTENT */}
        <div className="relative z-10 p-4 sm:p-6 space-y-5">
          {/* ANIMATED KPI METRICS ROW */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Leads Received
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <strong className="text-2xl font-black text-slate-900">
                    18
                  </strong>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    ↗ +12.4% today
                  </span>
                </div>
                <small className="text-[11px] text-slate-400 font-medium">
                  Real-time priority queue
                </small>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" />
                LIVE
              </span>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-amber-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Waiting for Reply
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  {waitingTotal}
                </strong>
                <small className="text-[11px] font-bold text-amber-600">
                  ⚠ Needs immediate attention
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center animate-pulse">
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
                  Assigned to Me
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  11
                </strong>
                <small className="text-[11px] text-slate-400 font-medium">
                  Across 5 live channels
                </small>
              </div>
              <div className="flex -space-x-1.5">
                {["WhatsApp", "Instagram", "Facebook", "Gmail", "Phone"].map(
                  (ch) => (
                    <span
                      key={ch}
                      className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xs"
                    >
                      <ChannelIcon channel={ch} className="w-3.5 h-3.5" />
                    </span>
                  ),
                )}
              </div>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Closed Today
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  24
                </strong>
                <small className="text-[11px] font-bold text-emerald-600">
                  98% CSAT satisfaction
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
                    stroke="#10B981"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="138"
                    className="animate-ring-98"
                  />
                </svg>
                <span className="absolute text-[10px] font-extrabold text-emerald-700">
                  98%
                </span>
              </div>
            </article>
          </section>

          {/* OPTIONAL EXTRA STATUS FILTER BAR */}
          {showFiltersBar && (
            <div className="animate-fade-up bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 mr-1">
                  Filter by Stage:
                </span>
                {[
                  "All",
                  "New",
                  "Qualified",
                  "Proposal",
                  "Follow-up",
                  "Won",
                ].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                      statusFilter === st
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter("All");
                  setChannelFilter("All");
                  setSearch("");
                }}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* MAIN SPLIT-VIEW UNIFIED INBOX WORKSPACE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* LEFT 6 COLS: PRIORITY OMNICHANNEL QUEUE */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              <div className="p-4 border-b border-slate-100 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      Priority Queue
                    </p>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Customer Conversations ({visibleRows.length})
                    </h2>
                  </div>

                  {/* Search */}
                  <div className="relative flex-1 sm:flex-initial">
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
                      placeholder="Search name, channel, stage..."
                      className="w-full sm:w-56 pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                    />
                  </div>
                </div>

                {/* Channel Filter Tabs with Icons */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "All",
                    "WhatsApp",
                    "Instagram",
                    "Facebook",
                    "Gmail",
                    "Phone",
                  ].map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setChannelFilter(ch)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                        channelFilter === ch
                          ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {ch !== "All" && (
                        <ChannelIcon channel={ch} className="w-3.5 h-3.5" />
                      )}
                      <span>{ch}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Conversation Queue List */}
              <div className="flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[540px]">
                {visibleRows.length > 0 ? (
                  visibleRows.map((row) => {
                    const isSelected = activeRow && activeRow.id === row.id;
                    return (
                      <div
                        key={row.id}
                        onClick={() => handleSelectRow(row.id)}
                        className={`p-3.5 cursor-pointer transition-all flex items-center gap-3 ${
                          isSelected
                            ? "bg-indigo-50/60 border-l-4 border-l-indigo-600"
                            : "hover:bg-slate-50 border-l-4 border-l-transparent"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checkedIds.includes(row.id)}
                          onChange={(e) => toggleCheck(row.id, e)}
                          onClick={(e) => e.stopPropagation()}
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 shrink-0"
                        />

                        <div className="relative shrink-0">
                          <div
                            className={`w-10 h-10 rounded-full bg-gradient-to-br ${row.avatarGrad} text-white text-xs font-bold flex items-center justify-center shadow-sm`}
                          >
                            {row.initials}
                          </div>
                          <span className="absolute -bottom-1 -right-1 w-4.5 h-4.5 w-[18px] h-[18px] rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                            <ChannelIcon
                              channel={row.channel}
                              className="w-3 h-3"
                            />
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <strong className="text-xs font-extrabold text-slate-900 truncate">
                                {row.name}
                              </strong>
                              <span className="text-[10px] font-semibold text-slate-400 truncate hidden sm:inline">
                                · {row.channel}
                              </span>
                            </div>
                            <time className="text-[10px] font-semibold text-slate-400 shrink-0">
                              {row.time}
                            </time>
                          </div>

                          <p className="text-xs text-slate-600 truncate mt-0.5">
                            {row.snippet}
                          </p>

                          <div className="flex items-center justify-between gap-2 mt-1.5">
                            <div className="flex items-center gap-2">
                              <span
                                className={`px-2 py-0.5 text-[9px] font-bold border rounded-full ${statusPillClass(row.status)}`}
                              >
                                {row.status}
                              </span>
                              <span className="text-[10px] font-semibold text-slate-400">
                                Owner:{" "}
                                <strong className="text-slate-600">
                                  {row.owner}
                                </strong>
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <strong className="text-xs font-extrabold text-slate-900">
                                {row.value}
                              </strong>
                              {row.unread && (
                                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-10 text-center text-xs text-slate-400">
                    No conversations match your search or channel filter.
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT 6 COLS: LIVE ACTIVE CONVERSATION & ASSIGNMENT PANEL */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              {activeRow ? (
                <>
                  {/* Active Lead Header */}
                  <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/40">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${activeRow.avatarGrad} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}
                      >
                        {activeRow.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <strong className="text-sm font-extrabold text-slate-900 truncate">
                            {activeRow.name}
                          </strong>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-700">
                            <ChannelIcon
                              channel={activeRow.channel}
                              className="w-3 h-3"
                            />
                            {activeRow.channel}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          {activeRow.company} · {activeRow.contact}
                        </p>
                      </div>
                    </div>

                    {/* Inline Stage & Owner Selectors */}
                    <div className="flex items-center gap-2">
                      <select
                        value={activeRow.status}
                        onChange={(e) =>
                          handleUpdateField(
                            activeRow.id,
                            "status",
                            e.target.value,
                          )
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option>New</option>
                        <option>Qualified</option>
                        <option>Proposal</option>
                        <option>Follow-up</option>
                        <option>Won</option>
                      </select>
                      <select
                        value={activeRow.owner}
                        onChange={(e) =>
                          handleUpdateField(
                            activeRow.id,
                            "owner",
                            e.target.value,
                          )
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option>Admin User</option>
                        <option>Riya Sharma</option>
                        <option>Karan Patel</option>
                        <option>Unassigned</option>
                      </select>
                    </div>
                  </div>

                  {/* Conversation Thread */}
                  <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[340px] bg-slate-50/60">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 px-1">
                      <span>
                        CONNECTED VIA {activeRow.channel.toUpperCase()}
                      </span>
                      <span>DEAL VALUE: {activeRow.value}</span>
                    </div>

                    {activeRow.thread.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`animate-fade-up flex ${
                          msg.sender === "out" ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                            msg.sender === "out"
                              ? `bg-gradient-to-r ${channelActionBg(activeRow.channel)} text-white rounded-br-sm`
                              : "bg-white border border-slate-200/90 text-slate-800 rounded-bl-sm"
                          }`}
                        >
                          <p>{msg.text}</p>
                          <time
                            className={`block text-right mt-1 text-[10px] ${
                              msg.sender === "out"
                                ? "text-white/80"
                                : "text-slate-400"
                            }`}
                          >
                            {msg.time}
                          </time>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* AI Smart Replies + Omnichannel Reply Composer */}
                  <div className="p-4 border-t border-slate-100 bg-white space-y-3">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
                        ✨ AI Smart Replies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {aiQuickReplies.map((qr, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setReplyText(qr)}
                            className="px-2.5 py-1 rounded-lg bg-indigo-50/70 hover:bg-indigo-100 border border-indigo-200/70 text-[11px] font-semibold text-indigo-700 transition text-left"
                          >
                            {qr.slice(0, 42)}...
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3 space-y-2 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:bg-white transition">
                      <textarea
                        rows={2}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSendReply();
                          }
                        }}
                        placeholder={`Reply to ${activeRow.name} via ${activeRow.channel}...`}
                        className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none resize-none"
                      />
                      <div className="flex items-center justify-between pt-1.5 border-t border-slate-200/60">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              showToast(
                                `Calling ${activeRow.name} via Cloud Phone...`,
                              )
                            }
                            className="px-2.5 py-1 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-700 text-[11px] font-bold transition"
                          >
                            ☎ Call
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              showToast("Attachment picker opened")
                            }
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold transition"
                          >
                            📎 Attach
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={handleSendReply}
                          className={`px-4 py-1.5 rounded-xl bg-gradient-to-r ${channelActionBg(activeRow.channel)} text-white text-xs font-bold shadow-sm transition active:scale-95`}
                        >
                          Send via {activeRow.channel} ↗
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center p-10 text-xs text-slate-400">
                  Select a conversation from the Priority Queue to respond.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* ASSIGN LEADS MODAL */}
        {assignModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
            onMouseDown={(e) =>
              e.target === e.currentTarget && setAssignModalOpen(false)
            }
          >
            <form
              onSubmit={handleBulkAssign}
              className="animate-fade-up w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-600 text-white flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold">
                    Assign Omnichannel Leads
                  </h3>
                  <p className="text-[11px] text-white/80">
                    {checkedIds.length > 0
                      ? `${checkedIds.length} selected conversations`
                      : activeRow
                        ? `Assigning ${activeRow.name} (${activeRow.channel})`
                        : "Assign selected lead"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAssignModalOpen(false)}
                  className="text-white/80 hover:text-white text-lg font-bold"
                >
                  ×
                </button>
              </div>

              <div className="p-6 space-y-4 text-xs">
                <label className="block">
                  <span className="font-bold text-slate-700">
                    Select Sales Representative
                  </span>
                  <select
                    value={assignTargetOwner}
                    onChange={(e) => setAssignTargetOwner(e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>Riya Sharma</option>
                    <option>Karan Patel</option>
                    <option>Admin User</option>
                    <option>Round Robin (Auto-Balance)</option>
                  </select>
                </label>

                <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200/80 text-[11px] text-indigo-800">
                  Selected rep will receive instant push & Gmail alerts with
                  full chat history.
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setAssignModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md"
                  >
                    Assign & Notify →
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
};

export default InboxPage;
