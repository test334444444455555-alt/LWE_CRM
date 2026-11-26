import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const initialCampaigns = [
  {
    id: 1,
    name: "Enterprise Demo — India",
    leads: 284,
    spent: "₹42,800",
    cpl: "₹151",
    status: "Active",
    roas: "4.8x",
  },
  {
    id: 2,
    name: "Growth Plan Retargeting",
    leads: 196,
    spent: "₹28,400",
    cpl: "₹145",
    status: "Active",
    roas: "3.6x",
  },
  {
    id: 3,
    name: "Annual CRM Leads",
    leads: 120,
    spent: "₹19,200",
    cpl: "₹160",
    status: "Paused",
    roas: "2.9x",
  },
];

const initialLeads = [
  {
    id: 1,
    initials: "NK",
    name: "Neha Kapoor",
    company: "Velvet Retail Pvt Ltd",
    phone: "+91 98201 44128",
    email: "neha.kapoor@velvetretail.in",
    form: "Enterprise Demo",
    campaign: "Enterprise Demo — India",
    adCreative: "Carousel Ad #04 (Omnichannel Video)",
    detail: "Submitted on Carousel Ad",
    seatsRequested: "30 seats",
    value: "₹4.8L",
    status: "Qualified",
    leadScore: 86,
    time: "4m",
    isNew: false,
    avatarGrad: "from-blue-600 to-indigo-600",
    activities: [
      { text: "Meta Webhook delivered (1.2s)", time: "4m ago", active: true },
      { text: "Lead scored 86 (High Intent)", time: "3m ago", active: false },
      { text: "Auto-assigned to Admin User", time: "3m ago", active: false },
    ],
  },
  {
    id: 2,
    initials: "RV",
    name: "Rohan Verma",
    company: "Verma FinServe",
    phone: "+91 98112 77890",
    email: "rohan.verma@vermafinserve.com",
    form: "Growth Plan",
    campaign: "Growth Plan Retargeting",
    adCreative: "Lead Ad — 14-Day Free Trial",
    detail: "Submitted on Lead Ad",
    seatsRequested: "45 seats",
    value: "₹8.2L",
    status: "Proposal",
    leadScore: 91,
    time: "11m",
    isNew: true,
    avatarGrad: "from-sky-500 to-blue-600",
    activities: [
      {
        text: "Submitted Growth Plan Lead Form",
        time: "11m ago",
        active: true,
      },
      {
        text: "Proposal email queued via Gmail",
        time: "9m ago",
        active: false,
      },
    ],
  },
  {
    id: 3,
    initials: "SK",
    name: "Sneha Khanna",
    company: "Khanna Media Studio",
    phone: "+91 99104 33521",
    email: "sneha@khannamedia.co",
    form: "CRM Webinar",
    campaign: "Annual CRM Leads",
    adCreative: "Instagram + FB Story Ad",
    detail: "Submitted on Story Ad",
    seatsRequested: "15 seats",
    value: "₹2.6L",
    status: "New",
    leadScore: 74,
    time: "19m",
    isNew: true,
    avatarGrad: "from-indigo-500 to-purple-600",
    activities: [
      { text: "Captured from FB Story Lead Ad", time: "19m ago", active: true },
    ],
  },
];

const initialForms = [
  {
    id: "form_1",
    name: "Enterprise Demo — India",
    formId: "FB_FORM_884120",
    submissions: 284,
    status: "Active",
    fields: [
      "full_name → Lead Name",
      "email → Work Email",
      "phone_number → Mobile",
      "team_size → Seats",
    ],
  },
  {
    id: "form_2",
    name: "Growth Plan Retargeting",
    formId: "FB_FORM_884295",
    submissions: 196,
    status: "Active",
    fields: [
      "full_name → Lead Name",
      "phone_number → Mobile",
      "monthly_budget → Deal Value",
    ],
  },
  {
    id: "form_3",
    name: "CRM Automation Webinar",
    formId: "FB_FORM_884510",
    submissions: 120,
    status: "Active",
    fields: [
      "full_name → Lead Name",
      "email → Work Email",
      "company_name → Company",
    ],
  },
];

const FacebookLogoIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="#1877F2">
    <path d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z" />
  </svg>
);

const FacebookPage = () => {
  const [leads, setLeads] = useState(initialLeads);
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [selectedId, setSelectedId] = useState(1);
  const [tab, setTab] = useState("Leads"); // 'Leads' | 'Campaigns' | 'Forms'
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");

  // Deal Value Calculator
  const [editingDeal, setEditingDeal] = useState(false);
  const [seats, setSeats] = useState(30);
  const [planRate, setPlanRate] = useState(2500);
  const [customValue, setCustomValue] = useState("");

  // Genuine 4-Step Meta Lead Ads Connection Wizard
  const [setupOpen, setSetupOpen] = useState(false);
  const [setupStep, setSetupStep] = useState(1);
  const [authLoading, setAuthLoading] = useState(false);
  const [connectedPage, setConnectedPage] = useState("LWE Business · Lead Ads");
  const [fbConfig, setFbConfig] = useState({
    businessManager: "LWE Technologies Pvt Ltd",
    pageName: "LWE Sales & Support",
    pageId: "10928374651029",
    formName: "Enterprise Demo — India",
    scopes: { leadsRetrieval: true, pagesManageAds: true, crmAccess: true },
    fieldMap: {
      full_name: "Contact Full Name",
      email: "Work Email",
      phone_number: "Mobile Number",
      team_size: "Seats / Deal Value",
    },
    autoWhatsAppWelcome: true,
    assignTo: "Round Robin (Sales Team)",
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  // Filtered leads
  const visibleLeads = leads.filter((item) => {
    const matchesFilter =
      statusFilter === "All" || item.status === statusFilter;
    const matchesSearch =
      `${item.name} ${item.company} ${item.form} ${item.campaign}`
        .toLowerCase()
        .includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const activeLead =
    visibleLeads.find((l) => l.id === selectedId) || visibleLeads[0] || null;
  const calculatedLakhs = ((seats * planRate * 12) / 100000).toFixed(1);

  const handleSelectLead = (id) => {
    setSelectedId(id);
    setEditingDeal(false);
    setCustomValue("");
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, isNew: false } : l)),
    );
  };

  const handleConvertLead = () => {
    if (!activeLead) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setLeads((prev) =>
      prev.map((l) =>
        l.id === activeLead.id
          ? {
              ...l,
              status: "Qualified",
              leadScore: Math.min(100, l.leadScore + 6),
              activities: [
                {
                  text: "Lead converted to Qualified Deal",
                  time: now,
                  active: true,
                },
                ...l.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : l,
      ),
    );
    showToast(`${activeLead.name} converted to Qualified CRM Deal!`);
  };

  const handleStatusChange = (newStatus) => {
    if (!activeLead) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setLeads((prev) =>
      prev.map((l) =>
        l.id === activeLead.id
          ? {
              ...l,
              status: newStatus,
              activities: [
                {
                  text: `Status updated to ${newStatus}`,
                  time: now,
                  active: true,
                },
                ...l.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : l,
      ),
    );
    showToast(`Deal stage updated to ${newStatus}`);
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

    setLeads((prev) =>
      prev.map((l) =>
        l.id === activeLead.id
          ? {
              ...l,
              value: formatted,
              activities: [
                {
                  text: `Deal value set to ${formatted}`,
                  time: now,
                  active: true,
                },
                ...l.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : l,
      ),
    );
    setEditingDeal(false);
    setCustomValue("");
    showToast(`Deal value updated to ${formatted}`);
  };

  const toggleCampaignStatus = (id) => {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextStatus = c.status === "Active" ? "Paused" : "Active";
        showToast(`${c.name} is now ${nextStatus}`);
        return { ...c, status: nextStatus };
      }),
    );
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      showToast("Meta Lead Ads synced — all 12 forms up to date!");
    }, 900);
  };

  const openSetupWizard = (startStep = 1) => {
    setSetupStep(startStep);
    setAuthLoading(false);
    setSetupOpen(true);
  };

  const handleMetaAuthorize = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setSetupStep(3);
    }, 800);
  };

  const handleTestWebhook = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setConnectedPage(`${fbConfig.pageName} · Lead Ads`);
      setSetupStep(4);
    }, 900);
  };

  const statusBadgeStyle = (status) => {
    if (status === "Qualified")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (status === "Proposal")
      return "bg-blue-50 text-blue-700 border-blue-200";
    if (status === "Won") return "bg-teal-50 text-teal-700 border-teal-200";
    return "bg-amber-50 text-amber-700 border-amber-200";
  };

  const wizardSteps = [
    { num: 1, title: "Meta Page & Form", sub: fbConfig.pageName },
    { num: 2, title: "Lead Access OAuth", sub: "leads_retrieval API" },
    { num: 3, title: "Field Mapping", sub: "Meta → CRM fields" },
    { num: 4, title: "Webhook Live", sub: "Test lead verified" },
  ];

  return (
    <div className="crm-shell min-h-screen bg-white text-slate-900">
      {/* Custom Smooth Animations */}
      <style>{`
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        @keyframes ringFill32 {
          from { stroke-dashoffset: 138; }
          to { stroke-dashoffset: 94; }
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-shimmer { animation: shimmerSweep 2.8s ease-in-out infinite; }
        .animate-ring-32 { animation: ringFill32 1.4s ease-out forwards; }
        .animate-fade-up { animation: fadeUp 0.25s ease-out; }
      `}</style>

      <Sidebar />

      <main
        className="crm-main facebook-main flex-1 min-w-0 bg-white relative"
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
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
            {toast}
          </div>
        )}

        {/* STICKY / FIXED TOP HEADER */}
        <header className="sticky top-0 z-30 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-slate-200/90 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-200/80 flex items-center justify-center shadow-sm shrink-0">
              <FacebookLogoIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                  Connected Channel
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Leadgen Webhook Live
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 mt-0.5 flex-wrap">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Facebook Lead Ads
                </h1>
                <span className="text-xs font-semibold text-slate-500">
                  {connectedPage}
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
                className={`w-3.5 h-3.5 text-blue-600 ${syncing ? "animate-spin" : ""}`}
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
              {syncing ? "Syncing..." : "Sync Leads"}
            </button>

            <button
              type="button"
              onClick={() => openSetupWizard(1)}
              className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 text-white text-xs font-bold shadow-md shadow-blue-500/25 hover:opacity-95 transition active:scale-95"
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
            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Leads Received
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <strong className="text-2xl font-black text-slate-900">
                    980
                  </strong>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    ↗ +18.4%
                  </span>
                </div>
                <small className="text-[11px] text-slate-400 font-medium">
                  Instant Meta Forms
                </small>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" />
                LIVE
              </span>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Cost Per Lead
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  ₹186
                </strong>
                <small className="text-[11px] font-bold text-emerald-600">
                  ↓ 8.2% lower CPL
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center font-black text-sm">
                ₹
              </div>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-indigo-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Lead Forms
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  12
                </strong>
                <small className="text-[11px] font-bold text-indigo-600">
                  ✓ All forms mapped
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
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
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-sky-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Conversion Rate
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  31.8%
                </strong>
                <small className="text-[11px] text-slate-400 font-medium">
                  Lead to qualified deal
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
                    stroke="#1877F2"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="138"
                    className="animate-ring-32"
                  />
                </svg>
                <span className="absolute text-[10px] font-extrabold text-blue-700">
                  32%
                </span>
              </div>
            </article>
          </section>

          {/* WORKSPACE SWITCHER TABS (LEADS | CAMPAIGNS | LEAD FORMS) */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200/80">
              {[
                { key: "Leads", label: `Lead Submissions (${leads.length})` },
                {
                  key: "Campaigns",
                  label: `Ad Campaigns (${campaigns.length})`,
                },
                {
                  key: "Forms",
                  label: `Instant Forms (${initialForms.length})`,
                },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                    tab === t.key
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <span className="text-[11px] font-semibold text-slate-500">
              Sync latency:{" "}
              <strong className="text-emerald-600">~1.2 sec</strong> via Graph
              API v21.0
            </span>
          </div>

          {/* TAB 1: LEADS 3-PANEL WORKSPACE */}
          {tab === "Leads" && (
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch animate-fade-up">
              {/* 1. LEFT PANEL: LEAD AD SUBMISSIONS (3 cols) */}
              <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
                <div className="p-3.5 border-b border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                        Lead Ad Submissions
                      </p>
                      <strong className="text-sm font-extrabold text-slate-900">
                        {visibleLeads.length} leads captured
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => openSetupWizard(3)}
                      title="Edit field mapping"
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
                      placeholder="Search leads or forms..."
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                    />
                  </div>

                  {/* Status Filters */}
                  <div className="flex flex-wrap gap-1.5">
                    {["All", "New", "Qualified", "Proposal"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition ${
                          statusFilter === st
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Lead Rows */}
                <div className="flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[540px]">
                  {visibleLeads.length > 0 ? (
                    visibleLeads.map((item) => {
                      const isSelected =
                        activeLead && activeLead.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectLead(item.id)}
                          className={`w-full text-left p-3.5 transition-all flex items-start gap-3 ${
                            isSelected
                              ? "bg-blue-50/60 border-l-4 border-l-blue-600"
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
                              {item.form} · {item.detail}
                            </p>
                            <div className="flex items-center justify-between mt-1.5">
                              <span
                                className={`px-2 py-0.5 text-[9px] font-bold border rounded-full ${statusBadgeStyle(item.status)}`}
                              >
                                {item.status} · {item.value}
                              </span>
                              {item.isNew && (
                                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="p-8 text-center text-xs text-slate-400">
                      No leads found for this filter.
                    </div>
                  )}
                </div>
              </aside>

              {/* 2. CENTER PANEL: LEAD FORM SUBMISSION INSPECTOR (5 cols) */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
                {activeLead ? (
                  <>
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50/40">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${activeLead.avatarGrad} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}
                        >
                          {activeLead.initials}
                        </div>
                        <div className="min-w-0">
                          <strong className="block text-sm font-extrabold text-slate-900 truncate">
                            {activeLead.name}
                          </strong>
                          <span className="text-[11px] text-slate-500 truncate block">
                            {activeLead.detail} · {activeLead.company}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleConvertLead}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-sm transition active:scale-95 shrink-0"
                      >
                        ✓ Convert Lead
                      </button>
                    </div>

                    <div className="p-5 flex-1 space-y-5">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600">
                          Meta Instant Form Payload
                        </span>
                        <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">
                          {activeLead.form}
                        </h2>
                      </div>

                      <dl className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-slate-50/40 px-4 text-xs">
                        <div className="py-3 flex justify-between gap-3">
                          <dt className="text-slate-500 font-medium">
                            Full Name
                          </dt>
                          <dd className="font-bold text-slate-900">
                            {activeLead.name}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between gap-3">
                          <dt className="text-slate-500 font-medium">
                            Company
                          </dt>
                          <dd className="font-bold text-slate-900">
                            {activeLead.company}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between gap-3">
                          <dt className="text-slate-500 font-medium">
                            Phone Number
                          </dt>
                          <dd className="font-bold text-slate-900">
                            {activeLead.phone}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between gap-3">
                          <dt className="text-slate-500 font-medium">
                            Work Email
                          </dt>
                          <dd className="font-bold text-blue-600 truncate">
                            {activeLead.email}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between gap-3">
                          <dt className="text-slate-500 font-medium">
                            Team Size Field
                          </dt>
                          <dd className="font-bold text-slate-900">
                            {activeLead.seatsRequested}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between gap-3">
                          <dt className="text-slate-500 font-medium">
                            Ad Campaign
                          </dt>
                          <dd className="font-bold text-slate-900 text-right">
                            {activeLead.campaign}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between gap-3">
                          <dt className="text-slate-500 font-medium">
                            Ad Creative
                          </dt>
                          <dd className="font-semibold text-slate-700 text-right">
                            {activeLead.adCreative}
                          </dd>
                        </div>
                        <div className="py-3 flex justify-between gap-3">
                          <dt className="text-slate-500 font-medium">
                            Submitted
                          </dt>
                          <dd className="font-semibold text-emerald-600">
                            {activeLead.time} ago
                          </dd>
                        </div>
                      </dl>

                      {/* Quick CRM Outreach Actions */}
                      <div className="grid grid-cols-3 gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            showToast(
                              `Calling ${activeLead.phone} via Cloud Dialer...`,
                            )
                          }
                          className="py-2.5 px-3 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 text-xs font-bold transition"
                        >
                          ☎ Call Lead
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            showToast(
                              `Opened Gmail composer for ${activeLead.email}`,
                            )
                          }
                          className="py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition"
                        >
                          ✉ Send Email
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            showToast(
                              `WhatsApp welcome sent to ${activeLead.name}`,
                            )
                          }
                          className="py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold transition"
                        >
                          💬 WhatsApp
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center p-10 text-xs text-slate-400">
                    Select a Facebook Lead Ad submission to inspect details.
                  </div>
                )}
              </div>

              {/* 3. RIGHT PANEL: CRM LEAD INTELLIGENCE & CALCULATOR (4 cols) */}
              <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 space-y-4">
                {activeLead ? (
                  <>
                    <div className="text-center pb-4 border-b border-slate-100">
                      <div
                        className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${activeLead.avatarGrad} text-white text-base font-black flex items-center justify-center shadow-md`}
                      >
                        {activeLead.initials}
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900 mt-2.5">
                        {activeLead.name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {activeLead.company}
                      </p>
                      <span
                        className={`inline-block mt-1.5 px-2.5 py-0.5 text-[10px] font-bold border rounded-full ${statusBadgeStyle(activeLead.status)}`}
                      >
                        {activeLead.status}
                      </span>
                    </div>

                    {/* Lead Score */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Lead Score
                        </span>
                        <span className="text-xs font-extrabold text-blue-600">
                          {activeLead.leadScore}/100 · High Intent 🔥
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full transition-all duration-500"
                          style={{ width: `${activeLead.leadScore}%` }}
                        />
                      </div>
                    </div>

                    {/* Deal Details + Calculator */}
                    <dl className="space-y-2.5 pt-1 text-xs">
                      <div className="flex items-center justify-between">
                        <dt className="text-slate-500 font-medium">
                          Deal Status
                        </dt>
                        <dd>
                          <select
                            value={activeLead.status}
                            onChange={(e) => handleStatusChange(e.target.value)}
                            className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                              className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md hover:bg-blue-100 transition"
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
                                className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700"
                              >
                                Apply
                              </button>
                            </div>

                            <div className="pt-1.5 border-t border-slate-200 flex items-center gap-1.5">
                              <input
                                type="text"
                                value={customValue}
                                onChange={(e) => setCustomValue(e.target.value)}
                                placeholder="Custom (e.g. 8.2)"
                                className="flex-1 px-2 py-1 bg-white border border-slate-300 rounded-lg text-[11px] font-semibold"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  customValue &&
                                  handleSaveDealValue(customValue)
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
                        <dt className="text-slate-500 font-medium">Owner</dt>
                        <dd className="font-bold text-slate-700">Admin User</dd>
                      </div>
                    </dl>

                    {/* Lead Activity Timeline */}
                    <div className="pt-3 border-t border-slate-100 space-y-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Sync & Lead Activity
                      </p>
                      <ol className="space-y-2">
                        {activeLead.activities.map((act, i) => (
                          <li
                            key={i}
                            className="flex items-center justify-between text-xs"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  act.active
                                    ? "bg-blue-600 animate-ping"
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
                    Select a lead to view CRM details.
                  </div>
                )}
              </aside>
            </section>
          )}

          {/* TAB 2: INTERACTIVE META AD CAMPAIGNS */}
          {tab === "Campaigns" && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-up">
              {campaigns.map((campaign) => {
                const isActive = campaign.status === "Active";
                return (
                  <article
                    key={campaign.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            isActive
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-slate-100 text-slate-600 border-slate-200"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`}
                          />
                          {campaign.status}
                        </span>
                        <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                          {campaign.roas} ROAS
                        </span>
                      </div>
                      <h2 className="text-base font-extrabold text-slate-900">
                        {campaign.name}
                      </h2>
                    </div>

                    <dl className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
                      <div>
                        <dt className="text-[10px] font-semibold text-slate-400">
                          Leads
                        </dt>
                        <dd className="text-sm font-black text-slate-900 mt-0.5">
                          {campaign.leads}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold text-slate-400">
                          Spent
                        </dt>
                        <dd className="text-sm font-black text-slate-900 mt-0.5">
                          {campaign.spent}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold text-slate-400">
                          CPL
                        </dt>
                        <dd className="text-sm font-black text-emerald-600 mt-0.5">
                          {campaign.cpl}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() => toggleCampaignStatus(campaign.id)}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold border transition ${
                        isActive
                          ? "bg-white border-slate-200 text-slate-700 hover:bg-amber-50 hover:border-amber-200 hover:text-amber-700"
                          : "bg-blue-600 border-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {isActive ? "Pause Campaign" : "Activate Campaign"}
                    </button>
                  </article>
                );
              })}
            </section>
          )}

          {/* TAB 3: META INSTANT LEAD FORMS & FIELD MAPPING */}
          {tab === "Forms" && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-up">
              {initialForms.map((form) => (
                <article
                  key={form.id}
                  className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {form.formId}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                        {form.status}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {form.name}
                    </h3>
                    <p className="text-xl font-black text-blue-600">
                      {form.submissions}{" "}
                      <span className="text-xs font-semibold text-slate-400">
                        submissions
                      </span>
                    </p>
                  </div>

                  <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Mapped CRM Fields
                    </span>
                    <ul className="space-y-1 text-xs font-semibold text-slate-700">
                      {form.fields.map((f) => (
                        <li key={f} className="flex items-center gap-1.5">
                          <span className="text-emerald-500">✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openSetupWizard(3)}
                    className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                  >
                    Edit Field Mapping →
                  </button>
                </article>
              ))}
            </section>
          )}
        </div>

        {/* GENUINE 4-STEP META LEAD ADS CONNECTION WIZARD */}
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
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/80 flex items-center justify-center">
                    <FacebookLogoIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                        Meta Lead Ads × LWE CRM
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold">
                        Graph API v21.0
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Connect Facebook Lead Ads & Instant Forms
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
                    Integration Steps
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
                                  ? "bg-blue-600 text-white ring-4 ring-blue-100"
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
                                  ? "text-blue-600 font-semibold"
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
                      Real-Time Lead Sync
                    </strong>
                    <p>
                      New Instant Form submissions arrive in LWE CRM within 1–2
                      seconds via Meta webhooks.
                    </p>
                  </div>
                </aside>

                {/* Right Step Content */}
                <div className="md:col-span-8 p-6 flex flex-col justify-between space-y-5">
                  {/* STEP 1 */}
                  {setupStep === 1 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          Step 1 of 3
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Select Meta Business Page & Lead Form
                        </h3>
                      </div>

                      <div className="space-y-3 text-xs">
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Meta Business Portfolio
                          </span>
                          <input
                            value={fbConfig.businessManager}
                            onChange={(e) =>
                              setFbConfig({
                                ...fbConfig,
                                businessManager: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                          />
                        </label>

                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Facebook Page
                          </span>
                          <select
                            value={fbConfig.pageName}
                            onChange={(e) =>
                              setFbConfig({
                                ...fbConfig,
                                pageName: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl bg-white font-semibold"
                          >
                            <option>LWE Sales & Support</option>
                            <option>LWE India Official</option>
                            <option>LWE CRM Global</option>
                          </select>
                        </label>

                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Instant Lead Ad Form
                          </span>
                          <select
                            value={fbConfig.formName}
                            onChange={(e) =>
                              setFbConfig({
                                ...fbConfig,
                                formName: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl bg-white font-semibold"
                          >
                            <option>Enterprise Demo — India</option>
                            <option>Growth Plan Retargeting</option>
                            <option>CRM Automation Webinar</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* STEP 2 */}
                  {setupStep === 2 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          Step 2 of 3 · Meta Business OAuth
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Authorize Lead Ads & CRM Access Permissions
                        </h3>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FacebookLogoIcon className="w-4 h-4" />
                            <span className="text-xs font-bold text-slate-700">
                              Meta Business Suite OAuth
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-500">
                            Page ID: {fbConfig.pageId}
                          </span>
                        </div>

                        <div className="p-4 space-y-2.5 text-xs">
                          <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={fbConfig.scopes.leadsRetrieval}
                              onChange={(e) =>
                                setFbConfig({
                                  ...fbConfig,
                                  scopes: {
                                    ...fbConfig.scopes,
                                    leadsRetrieval: e.target.checked,
                                  },
                                })
                              }
                              className="mt-0.5 rounded text-blue-600"
                            />
                            <div>
                              <strong className="block text-slate-800">
                                Retrieve real-time leads (leads_retrieval)
                              </strong>
                              <span className="text-[11px] text-slate-500">
                                Allows LWE CRM to pull Instant Form submissions
                                immediately.
                              </span>
                            </div>
                          </label>

                          <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={fbConfig.scopes.pagesManageAds}
                              onChange={(e) =>
                                setFbConfig({
                                  ...fbConfig,
                                  scopes: {
                                    ...fbConfig.scopes,
                                    pagesManageAds: e.target.checked,
                                  },
                                })
                              }
                              className="mt-0.5 rounded text-blue-600"
                            />
                            <div>
                              <strong className="block text-slate-800">
                                Read Ad Campaigns & CPL metrics
                                (pages_manage_ads)
                              </strong>
                              <span className="text-[11px] text-slate-500">
                                Syncs Campaign name, Ad Set, Spend & ROAS
                                analytics.
                              </span>
                            </div>
                          </label>

                          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold flex items-center justify-between">
                            <span>Meta Lead Access Manager (CRM Assigned)</span>
                            <span className="font-bold">✓ Verified</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: REAL FIELD MAPPING */}
                  {setupStep === 3 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                          Step 3 of 3 · Meta Permissions Granted ✓
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Map Meta Form Fields to LWE CRM Fields
                        </h3>
                      </div>

                      <div className="rounded-2xl border border-slate-200 overflow-hidden text-xs">
                        <div className="grid grid-cols-2 bg-slate-50 px-4 py-2 font-bold text-slate-500 text-[10px] uppercase tracking-wider border-b border-slate-200">
                          <span>Meta Instant Form Field</span>
                          <span>LWE CRM Contact Field</span>
                        </div>
                        <div className="divide-y divide-slate-100 px-4 bg-white">
                          {[
                            {
                              meta: "full_name",
                              key: "full_name",
                              options: ["Contact Full Name", "First Name"],
                            },
                            {
                              meta: "email",
                              key: "email",
                              options: ["Work Email", "Secondary Email"],
                            },
                            {
                              meta: "phone_number",
                              key: "phone_number",
                              options: ["Mobile Number", "WhatsApp Number"],
                            },
                            {
                              meta: "team_size",
                              key: "team_size",
                              options: ["Seats / Deal Value", "Custom Note"],
                            },
                          ].map((row) => (
                            <div
                              key={row.meta}
                              className="grid grid-cols-2 items-center py-2.5 gap-3"
                            >
                              <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg w-fit">
                                {row.meta}
                              </span>
                              <select
                                value={fbConfig.fieldMap[row.key]}
                                onChange={(e) =>
                                  setFbConfig({
                                    ...fbConfig,
                                    fieldMap: {
                                      ...fbConfig.fieldMap,
                                      [row.key]: e.target.value,
                                    },
                                  })
                                }
                                className="px-2.5 py-1.5 border border-slate-200 rounded-lg font-semibold text-slate-800 bg-white"
                              >
                                {row.options.map((opt) => (
                                  <option key={opt}>{opt}</option>
                                ))}
                              </select>
                            </div>
                          ))}
                        </div>
                      </div>

                      <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs cursor-pointer">
                        <div>
                          <strong className="block text-slate-800">
                            Send instant WhatsApp welcome on form submit
                          </strong>
                          <span className="text-[11px] text-slate-500">
                            Replies within 5 seconds of lead submission.
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked={fbConfig.autoWhatsAppWelcome}
                          onChange={(e) =>
                            setFbConfig({
                              ...fbConfig,
                              autoWhatsAppWelcome: e.target.checked,
                            })
                          }
                          className="w-4 h-4 rounded text-blue-600"
                        />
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
                          Facebook Lead Ads Connected!
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Test lead event returned 200 OK. Instant form
                          submissions now sync directly to your CRM pipeline.
                        </p>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Connected Page</span>
                          <strong className="text-slate-900">
                            {fbConfig.pageName}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Active Form</span>
                          <strong className="text-blue-600">
                            {fbConfig.formName}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">
                            Auto-WhatsApp Follow-up
                          </span>
                          <strong className="text-emerald-600">
                            {fbConfig.autoWhatsAppWelcome
                              ? "Enabled"
                              : "Disabled"}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Webhook Status</span>
                          <strong className="text-emerald-600">
                            200 OK · Subscribed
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
                          ? "Ready for live leads"
                          : "Meta Marketing API"}
                      </span>
                    )}

                    {setupStep === 1 && (
                      <button
                        type="button"
                        onClick={() => setSetupStep(2)}
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md"
                      >
                        Continue to Meta OAuth →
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
                          ? "Verifying Lead Access..."
                          : "Authorize & Fetch Forms →"}
                      </button>
                    )}

                    {setupStep === 3 && (
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleTestWebhook}
                        className="relative overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 text-white text-xs font-bold shadow-md disabled:opacity-70"
                      >
                        <span className="relative z-10">
                          {authLoading
                            ? "Sending Meta Test Lead..."
                            : "Send Test Lead & Connect →"}
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-sm animate-shimmer" />
                      </button>
                    )}

                    {setupStep === 4 && (
                      <button
                        type="button"
                        onClick={() => {
                          setSetupOpen(false);
                          showToast(`${fbConfig.pageName} Lead Ads connected!`);
                        }}
                        className="w-full py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md"
                      >
                        Done & View Lead Submissions →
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

export default FacebookPage;
