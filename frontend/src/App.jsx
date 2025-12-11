// src/App.jsx
import React, { useState } from "react";
import EventsPage from "./EventsPage";
import PlacementsPage from "./PlacementsPage";
import ContactPage from "./ContactPage";
import ResourcesPage from "./ResourcesPage";
import BusPage from "./BusPage";
import AdminEventsPage from "./AdminEventsPage";
import { EventsProvider } from "./EventsContext";

const App = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [activePage, setActivePage] = useState("home");

  const navItems = [
    { id: "home", label: "Home" },
    { id: "resources", label: "Resources" },
    { id: "events", label: "Events" },
    { id: "placements", label: "Placements" },
    { id: "bus", label: "Bus" },
    { id: "contact", label: "Contact" },
  ];

  // ------------ HOME PAGE ------------
  const HomePage = () => (
    <main
      id="home"
      className="relative bg-gradient-to-b from-[#f6f3ff] via-[#fdfdff] to-[#e0f2fe] min-h-[calc(100vh-6rem)]"
    >
      {/* background blobs */}
      <div className="pointer-events-none absolute -top-24 -right-16 w-72 h-72 rounded-full bg-violet-100/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-16 w-80 h-80 rounded-full bg-sky-100/60 blur-3xl" />

      {/* HERO – glass card */}
      <section className="relative py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/85 border border-white/70 shadow-[0_18px_60px_rgba(15,23,42,0.06)] backdrop-blur-xl px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
            <div className="flex items-center gap-2 text-xs font-medium text-sky-700 mb-5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-sky-100 bg-sky-50/80 shadow-sm">
                🎓 <span className="hidden xs:inline">Official Student Portal</span>
              </span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span className="hidden sm:inline text-slate-500">
                Fast access to events, buses, placements & resources
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              {/* Left */}
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500 font-semibold mb-2">
                  Surampalem · Andhra Pradesh
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Aditya University
                </h1>

                <p className="mt-4 text-lg sm:text-xl text-slate-700 max-w-xl leading-relaxed">
                  A state-private university in Surampalem shaping future engineers with
                  strong academics, tech culture and industry-ready skills.
                </p>

                {/* CTA buttons */}
                <div className="mt-6 flex gap-3 flex-wrap">
                  <button
                    onClick={() => setActivePage("contact")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sky-500 text-white text-sm font-semibold shadow-sm hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition"
                  >
                    <span>Contact Us</span>
                    <span className="text-base">↗</span>
                  </button>
                  <button
                    onClick={() => setActivePage("events")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-200 text-slate-800 text-sm font-medium bg-white/80 hover:bg-slate-50 active:scale-95 transition"
                  >
                    <span>View Events</span>
                    <span className="text-sm">🎉</span>
                  </button>
                </div>

                {/* Small stats */}
                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white/90 shadow-sm">
                    <span className="text-lg">🏛️</span>
                    <span className="text-slate-700">10+ Programs</span>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white/90 shadow-sm">
                    <span className="text-lg">🤝</span>
                    <span className="text-slate-700">Industry Partnerships</span>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="relative">
                <div className="rounded-2xl p-4 bg-white/95 shadow-md border border-white/70 backdrop-blur">
                  <img
                    src="https://i.ytimg.com/vi/OQ3uTuvBVD8/maxresdefault.jpg"
                    alt="campus"
                    className="w-full rounded-xl object-cover h-64 sm:h-80"
                  />
                </div>

                {/* floating badge */}
                <div className="absolute -bottom-6 left-6 bg-white/95 border border-slate-200 rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3 backdrop-blur">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-semibold">
                    A+
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-slate-900">
                      Ranked Top 50
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Among emerging universities
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* QUICK LINKS – glass cards */}
          <section className="mt-10">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-sm font-medium text-slate-600 uppercase tracking-[0.18em]">
                Quick Access
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                ["resources", "📚", "Resources"],
                ["events", "🎉", "Events"],
                ["placements", "💼", "Placements"],
                ["bus", "🚌", "Bus Details"],
              ].map(([page, icon, label]) => (
                <button
                  key={page}
                  onClick={() => setActivePage(page)}
                  className="group p-5 rounded-2xl bg-white/90 shadow-sm border border-white/70 backdrop-blur text-left hover:-translate-y-1 hover:shadow-md transition text-sm text-slate-800 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xl">{icon}</span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Open
                    </span>
                  </div>
                  <div className="font-semibold text-slate-900">{label}</div>
                  <p className="mt-1 text-xs text-slate-500">
                    View all {label.toLowerCase()} in one place.
                  </p>
                  <span className="absolute right-4 bottom-4 text-xs text-slate-400 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );

  // ------------ DASHBOARD PAGE ------------
  const DashboardPage = () => (
    <main className="relative bg-gradient-to-b from-[#f6f3ff] via-[#fdfdff] to-[#e0f2fe] min-h-[calc(100vh-6rem)]">
      <div className="pointer-events-none absolute -top-24 -right-16 w-64 h-64 rounded-full bg-indigo-100/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-sky-100/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-3xl bg-white/85 border border-white/70 shadow-[0_18px_60px_rgba(15,23,42,0.06)] backdrop-blur-xl px-4 sm:px-6 lg:px-10 py-8">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <span className="text-lg">📊</span> <span>Dashboard</span>
            </h1>
            <span className="text-xs px-2.5 py-1 rounded-full border border-sky-100 bg-sky-50/80 text-sky-700">
              Student View
            </span>
          </div>

          <p className="mt-1 text-slate-600 text-sm max-w-xl">
            In future, this dashboard can show attendance, CGPA, timetable, notices and
            more – all connected to your account.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "Quick Links",
                icon: "🔗",
                text: "Profile, results, fee details and more.",
              },
              {
                title: "Announcements",
                icon: "📢",
                text: "No new announcements yet.",
              },
              {
                title: "Upcoming Events",
                icon: "📅",
                text: "Check the Events page for details.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-4 rounded-2xl bg-white/90 shadow-sm border border-slate-200 hover:-translate-y-1 hover:shadow-md transition"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{card.icon}</span>
                  <h2 className="font-semibold text-sm text-slate-900">
                    {card.title}
                  </h2>
                </div>
                <p className="text-sm text-slate-600">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );

  // ------------ MAIN APP RETURN ------------
  return (
    <EventsProvider>
      <div className="min-h-screen font-inter bg-gradient-to-b from-[#f6f3ff] via-[#fdfdff] to-[#e0f2fe] text-slate-900">
        {/* Navbar */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200/80">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-6 h-20 sm:h-24">
              {/* Logo / Title */}
              <button
                onClick={() => setActivePage("home")}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold shadow-sm text-sm">
                  AU
                </div>
                <div className="hidden sm:block text-left">
                  <div className="font-semibold text-slate-900">
                    Aditya University
                  </div>
                  <div className="text-xs text-slate-500">
                    Shaping Future Engineers
                  </div>
                </div>
              </button>

              {/* Center Rounded Nav (Desktop) */}
              <nav className="hidden md:flex flex-1 justify-center">
                <div
                  className="
                    inline-flex items-center gap-10
                    px-16 py-3
                    rounded-full
                    bg-white/90
                    border border-slate-200
                    shadow-[0_8px_25px_rgba(15,23,42,0.08)]
                    backdrop-blur
                  "
                >
                  {navItems.map((item) => {
                    const active = activePage === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActivePage(item.id)}
                        className={
                          "text-[15px] lg:text-base pb-1 font-medium transition " +
                          (active
                            ? "text-slate-900 font-semibold border-b-2 border-sky-500"
                            : "text-slate-500 hover:text-slate-900")
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </nav>

              {/* Right Big Rounded Button + Mobile menu toggle */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActivePage("dashboard")}
                  className="
                    hidden md:inline-flex items-center gap-2
                    px-7 py-3
                    rounded-full
                    bg-sky-500 text-white text-sm font-semibold
                    shadow-[0_12px_35px_rgba(56,189,248,0.55)]
                    hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(56,189,248,0.7)]
                    transition
                  "
                >
                  <span>Open Dashboard</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-sky-600 text-xs">
                    ↗
                  </span>
                </button>

                {/* Admin quick access (visible on desktop) */}
                <button
                  onClick={() => setActivePage("admin")}
                  className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white text-sm text-slate-700 hover:bg-slate-50 transition"
                >
                  Admin
                </button>

                {/* Mobile menu toggle */}
                <button
                  className="md:hidden p-2 rounded-full bg-white border border-slate-200 shadow-sm hover:bg-slate-100 transition"
                  onClick={() => setOpenMenu((o) => !o)}
                  aria-label="open menu"
                >
                  ☰
                </button>
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          {openMenu && (
            <div className="md:hidden bg-white/95 border-t border-slate-200 backdrop-blur">
              <div className="px-4 py-3 flex flex-col gap-2 text-sm">
                {[...navItems, { id: "dashboard", label: "Dashboard" }, { id: "admin", label: "Admin" }].map(
                  (item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActivePage(item.id);
                        setOpenMenu(false);
                      }}
                      className={
                        "text-left px-2 py-1 rounded-md " +
                        (activePage === item.id
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-700 hover:bg-slate-50")
                      }
                    >
                      {item.label}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
        </header>

        {/* Page Switcher */}
        {activePage === "home" && <HomePage />}
        {activePage === "resources" && <ResourcesPage />}
        {activePage === "events" && <EventsPage />}
        {activePage === "placements" && <PlacementsPage />}
        {activePage === "bus" && <BusPage />}
        {activePage === "contact" && <ContactPage />}
        {activePage === "dashboard" && <DashboardPage />}
        {activePage === "admin" && <AdminEventsPage />}

        {/* Footer */}
        <footer className="mt-12 py-8 border-t border-slate-200 bg-white/90 backdrop-blur">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
            <div className="text-sm text-slate-500 text-center">
              All rights © 2025, Designed and Developed by Cloud Spirit ❤️
            </div>
          </div>
        </footer>
      </div>
    </EventsProvider>
  );
};

export default App;
