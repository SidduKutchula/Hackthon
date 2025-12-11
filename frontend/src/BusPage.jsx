// src/BusPage.jsx
import React, { useState, useEffect } from "react";

const BASE_BUSES = [
    { id: 1, route: "VIRAVA", time: "18 min", status: "On Time", available: true },
    { id: 2, route: "YANAM", time: "35 min", status: "On Time", available: true },
    { id: 3, route: "MACHAVARAM", time: "35 min", status: "On Time", available: true },
    { id: 4, route: "RAMAVARAM RAYAVARAM", time: "50 min", status: "On Time", available: true },
    { id: 5, route: "PEDDAPURAM", time: "32 min", status: "On Time", available: true },
    { id: 6, route: "JAGGAMPETA", time: "24 min", status: "On Time", available: true },
    { id: 7, route: "DHARMAVARAM", time: "30 min", status: "On Time", available: true },
    { id: 8, route: "RAMANAKKAPETA NAGULAPALLI", time: "40 min", status: "On Time", available: true },
    { id: 9, route: "UPPADA", time: "--", status: "On Time", available: false },
];

const STORAGE_KEY_BUSES = "au_bus_data_v1";
const STORAGE_KEY_NOTICE = "au_bus_notice_v1";

const BusPage = () => {
    const [routeFilter, setRouteFilter] = useState("");
    const [buses, setBuses] = useState(BASE_BUSES);
    const [notice, setNotice] = useState("");

    // Load data from localStorage (set by admin panel)
    useEffect(() => {
        try {
            const savedBuses = localStorage.getItem(STORAGE_KEY_BUSES);
            const savedNotice = localStorage.getItem(STORAGE_KEY_NOTICE);
            if (savedBuses) setBuses(JSON.parse(savedBuses));
            if (savedNotice) setNotice(savedNotice);
        } catch (e) {
            // ignore errors, keep defaults
        }
    }, []);

    const filtered = buses.filter((b) =>
        routeFilter ? b.route.toLowerCase().includes(routeFilter.toLowerCase()) : true
    );

    const statusBadgeClasses = (status) => {
        if (status === "On Time")
            return "bg-emerald-50 text-emerald-700 border-emerald-100";
        if (status === "Delayed")
            return "bg-amber-50 text-amber-700 border-amber-100";
        if (status === "Cancelled")
            return "bg-rose-50 text-rose-700 border-rose-100";
        return "bg-slate-50 text-slate-700 border-slate-100";
    };

    const availabilityText = (available) => (available ? "Available" : "Not Available");

    const availabilityClasses = (available) =>
        available
            ? "text-[11px] px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100"
            : "text-[11px] px-2 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-100";

    const totalRoutes = buses.length;
    const availableCount = buses.filter((b) => b.available).length;
    const unavailableCount = totalRoutes - availableCount;

    return (
        <main className="relative min-h-screen bg-gradient-to-b from-[#f6f3ff] via-[#fdfdff] to-[#e0f2fe]">
            {/* Soft background blobs */}
            <div className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-violet-100/60 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 -left-16 w-80 h-80 rounded-full bg-sky-100/60 blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main glass card */}
                <div className="rounded-3xl bg-white/85 border border-white/70 shadow-[0_18px_60px_rgba(15,23,42,0.06)] backdrop-blur-xl px-4 sm:px-6 lg:px-10 py-8 space-y-8">
                    {/* Header */}
                    <header className="fade-in-up flex flex-col gap-3 mb-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-100 bg-sky-50/80 shadow-sm text-[11px] font-medium text-sky-700 w-max">
                            <span>🚌</span>
                            <span>Smart Transport – Aditya University</span>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                            <div>
                                <h2 className="heading-accent-blue text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                                    Bus Details
                                </h2>
                                <p className="text-sm md:text-[15px] text-slate-700 mt-3 max-w-2xl font-medium">
                                    View college bus routes, approximate travel times, availability, and
                                    live status updated from the admin panel.
                                </p>
                            </div>

                            {/* Summary chips */}
                            <div className="flex flex-wrap items-center gap-3 text-[11px] md:text-xs">
                                <span className="px-3 py-1 rounded-full bg-sky-50/90 border border-sky-100 text-sky-700 font-medium flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    Live status (manual update)
                                </span>
                                <span className="px-3 py-1 rounded-full bg-[#f7f3ff]/90 border border-violet-100 text-slate-700 font-medium">
                                    {totalRoutes} Routes • {availableCount} Available • {unavailableCount} Not Available
                                </span>
                            </div>
                        </div>
                    </header>

                    {/* Notice from Admin */}
                    {notice.trim() !== "" && (
                        <div className="fade-in-up-delay-1 mb-4 p-4 md:p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-white to-amber-50 border border-amber-100/80 shadow-sm flex gap-3">
                            <div className="mt-1 text-2xl">📢</div>
                            <div className="space-y-1">
                                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700">
                                    Transport Notice
                                </div>
                                <p className="text-sm text-slate-800 whitespace-pre-line font-medium">
                                    {notice}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Search + hint */}
                    <div className="fade-in-up-delay-2 flex flex-col gap-3 mb-2">
                        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                            <div className="relative flex-1 w-full">
                                <span className="absolute left-3 top-2.5 text-slate-400 text-sm">🔍</span>
                                <input
                                    placeholder="Search by route name (e.g., VIRAVA, YANAM...)"
                                    value={routeFilter}
                                    onChange={(e) => setRouteFilter(e.target.value)}
                                    className="pl-9 pr-3 py-2 rounded-xl bg-white/90 border border-violet-100/80 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-sky-300 focus:border-sky-300 w-full transition-shadow"
                                />
                            </div>

                            <button
                                onClick={() => setRouteFilter("")}
                                className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs md:text-sm font-semibold hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-transform"
                            >
                                Clear
                            </button>
                        </div>
                        <p className="text-[11px] text-slate-500">
                            Tip: Type part of a place name to quickly find your route.
                        </p>
                    </div>

                    {/* Bus Cards */}
                    <section className="fade-in-up-delay-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filtered.map((b) => (
                                <div
                                    key={b.id}
                                    className="p-4 rounded-2xl bg-gradient-to-br from-[#f7f3ff]/95 via-white/95 to-[#e0f2fe]/85 shadow-sm border border-white/70 hover:-translate-y-1 hover:shadow-md transition-transform backdrop-blur-md"
                                >
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <div>
                                            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                                                Route
                                            </div>
                                            <div className="font-semibold text-slate-900 text-sm md:text-[15px]">
                                                {b.route}
                                            </div>
                                        </div>
                                        <span className={availabilityClasses(b.available)}>
                                            {availabilityText(b.available)}
                                        </span>
                                    </div>

                                    <div className="mt-1 flex items-center justify-between text-sm">
                                        <div>
                                            <div className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
                                                Approx Time
                                            </div>
                                            <div className="text-slate-800 font-medium">{b.time}</div>
                                            <p className="text-[11px] text-slate-500 mt-1">
                                                From campus to destination
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
                                                Status
                                            </div>
                                            <span
                                                className={
                                                    "inline-flex items-center gap-1 px-2 py-1 rounded-full border text-[11px] font-medium " +
                                                    statusBadgeClasses(b.status)
                                                }
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                                                {b.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {filtered.length === 0 && (
                                <div className="col-span-full text-sm text-slate-500 py-4 text-center rounded-2xl bg-white/80 border border-slate-100">
                                    No routes match your search. Try a different place name.
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            </div>

            {/* Extra styles for heading accent + animations */}
            <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in-up { animation: fade-in-up 0.45s ease-out; }
        .fade-in-up-delay-1 { animation: fade-in-up 0.45s ease-out 0.05s both; }
        .fade-in-up-delay-2 { animation: fade-in-up 0.45s ease-out 0.1s both; }
        .fade-in-up-delay-3 { animation: fade-in-up 0.45s ease-out 0.15s both; }

        .heading-accent-blue {
          position: relative;
          display: inline-block;
        }
        .heading-accent-blue::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 70px;
          height: 3px;
          border-radius: 999px;
          background: linear-gradient(90deg, #bae6fd, #38bdf8, #0ea5e9);
          opacity: 0.9;
        }
      `}</style>
        </main>
    );
};

export default BusPage;
