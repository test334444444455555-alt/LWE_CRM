import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const BrandMark = ({ className = "w-7 h-7" }) => (
  <svg className={className} viewBox="0 0 44 44" fill="none">
    <path d="M7.5 9V34H36.5" stroke="#0F172A" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15 12L19.2 25.5L24.2 14.5L29.2 25.5L33.5 12" stroke="#2563EB" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="37" cy="11" r="2.7" fill="#10B981"/>
  </svg>
);

const ChannelIcon = ({ channel, className = "w-4 h-4" }) => {
  if (channel === "WhatsApp") return <svg className={className} viewBox="0 0 24 24" fill="#25D366"><path d="M12 2a10 10 0 00-8.66 15l-1 4.1 4.22-1.11A10 10 0 1012 2zm5.2 14.1c-.22.62-1.25 1.12-1.72 1.19-.47.07-1.07.1-1.73-.12-.4-.13-.92-.3-1.58-.58-2.78-1.2-4.59-4-4.73-4.19-.14-.19-1.13-1.5-1.13-2.87 0-1.36.72-2.03.97-2.31.25-.28.55-.35.73-.35h.53c.17 0 .4-.06.63.48.23.55.79 1.92.86 2.06.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.57.17.28.76 1.25 1.63 2.03 1.12.99 2.06 1.31 2.35 1.45.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.64.77 1.92.91.29.14.48.21.55.33.07.12.07.69-.15 1.31z"/></svg>;
  if (channel === "Instagram") return <svg className={className} viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="#C13584" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="#C13584" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1" fill="#C13584"/></svg>;
  if (channel === "Meta") return <svg className={className} viewBox="0 0 24 24" fill="#1877F2"><path d="M22 12a10 10 0 10-11.56 9.88v-7H8v-2.88h2.44V9.85c0-2.42 1.44-3.75 3.64-3.75 1.05 0 2.16.19 2.16.19v2.37h-1.22c-1.2 0-1.57.74-1.57 1.5v1.84H16.3L15.88 15h-2.33v7A10 10 0 0022 12z"/></svg>;
  if (channel === "Gmail") return <svg className={className} viewBox="0 0 24 24" fill="none"><path d="M3 6l9 7 9-7M3 6v12h18V6" stroke="#EA4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013.12 4.18 2 2 0 015.11 2h3a2 2 0 012 1.72c.1.96.35 1.9.7 2.78a2 2 0 01-.45 2.11L9.09 9.88a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.88.35 1.82.6 2.78.7A2 2 0 0122 16.92z"/></svg>;
};

const navItems = [
  { label: "Overview", to: "/dashboard", badge: null, end: true },
  { label: "Unified Inbox", to: "/inbox", badge: "18", end: false },
];

const channelItems = [
  { label: "WhatsApp", to: "/whatsapp", channel: "WhatsApp" },
  { label: "Instagram", to: "/instagram", channel: "Instagram" },
  { label: "Meta / Facebook", to: "/facebook", channel: "Meta" },
  { label: "Gmail", to: "/gmail", channel: "Gmail" },
  { label: "Phone Leads", to: "/phone-leads", channel: "Phone" },
];

const Sidebar = ({ activeNav, setActiveNav, setSelectedChannel }) => (
  <aside className="hidden lg:flex fixed left-0 top-0 w-64 h-screen flex-col bg-white/95 backdrop-blur-md border-r border-slate-200/90 z-30 p-5 justify-between">
    <div className="space-y-6">
      <Link to="/dashboard" className="flex items-center gap-3 group px-1">
        <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center"><BrandMark /></div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-xl font-black tracking-tight text-slate-900">LWE</span>
            <span className="h-3.5 w-px bg-slate-300" />
            <span className="text-xs font-extrabold tracking-widest text-blue-600 uppercase">CRM</span>
          </div>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Workspace v2.4</p>
        </div>
      </Link>

      <nav className="space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              isActive
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20"
                : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
            }`}
          >
            <span>{item.label}</span>
            {item.badge && <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-50 text-blue-600">{item.badge}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="mt-5">
        <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Channels</p>
        <nav className="space-y-1">
          {channelItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? "bg-blue-50 text-blue-700 border border-blue-100"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
              }`}
            >
              <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                <ChannelIcon channel={item.channel} />
              </span>
              <span>{item.label}</span>
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-4 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Channel Health</span>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />All Synced</span>
        </div>
      </div>
    </div>

    <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white text-xs font-bold flex items-center justify-center">AD</div>
        <div><p className="text-xs font-bold text-slate-900">Admin User</p><p className="text-[10px] text-slate-500">Sales Director</p></div>
      </div>
      <Link to="/login" title="Sign Out" className="p-2 rounded-lg text-slate-400 hover:text-rose-600">↪</Link>
    </div>
  </aside>
);

export default Sidebar;
