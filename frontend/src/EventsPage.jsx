// src/EventsPage.jsx
import React, { useMemo, useState, useEffect } from "react";
import { useEvents } from "./EventsContext";

// --- Small helpers / UI maps
const badgeForStatus = (status) => {
    if (status === "upcoming") return "bg-emerald-50 text-emerald-700 border-emerald-100";
    if (status === "ongoing") return "bg-amber-50 text-amber-700 border-amber-100";
    return "bg-slate-50 text-slate-600 border-slate-200";
};
const badgeForCategory = (category) => {
    switch (category) {
        case "sports":
            return "bg-blue-50 border-blue-100 text-blue-700";
        case "culturals":
            return "bg-fuchsia-50 border-fuchsia-100 text-fuchsia-700";
        case "health":
            return "bg-emerald-50 border-emerald-100 text-emerald-700";
        case "festivals":
            return "bg-rose-50 border-rose-100 text-rose-700";
        case "technical":
            return "bg-indigo-50 border-indigo-100 text-indigo-700";
        case "academic":
            return "bg-slate-50 border-slate-200 text-slate-700";
        default:
            return "bg-slate-50 border-slate-200 text-slate-700";
    }
};

const categoryDotColor = {
    technical: "bg-indigo-600",
    sports: "bg-blue-600",
    culturals: "bg-fuchsia-600",
    health: "bg-emerald-600",
    festivals: "bg-rose-600",
    academic: "bg-slate-600",
    default: "bg-slate-400",
};

const categoryImages = {
    technical: "/images/events/technical.jpg",
    sports: "/images/events/sports.jpg",
    culturals: "/images/events/culturals.jpg",
    health: "/images/events/health.jpg",
    festivals: "/images/events/festivals.jpg",
    academic: "/images/events/academic.jpg",
    default: "/images/events/default.jpg",
};

const formatId = (id) => {
    if (!id) return "#---";
    const s = String(id);
    if (s.startsWith("ev_")) return `#${s.slice(3, 9).toUpperCase()}`;
    return `#${s.toUpperCase().slice(0, 6)}`;
};

// date helpers
const startOfMonth = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
const endOfMonth = (d) => new Date(d.getFullYear(), d.getMonth() + 1, 0);
const daysInMonth = (d) => endOfMonth(d).getDate();
const toYMD = (d) => d.toISOString().slice(0, 10);

// returns true if event covers the given date (supports ranges)
const eventCoversDate = (ev, dateStr) => {
    if (!dateStr) return false;
    const start = ev.startDate ? new Date(ev.startDate + "T00:00:00") : null;
    const end = ev.endDate ? new Date(ev.endDate + "T23:59:59") : null;
    const date = new Date(dateStr + "T12:00:00");

    if (start && end) {
        return date >= start && date <= end;
    }
    if (start && !end) {
        return start.toISOString().slice(0, 10) === dateStr;
    }
    if (!start && end) {
        return date <= end;
    }
    if (ev.date) {
        const match = ev.date.match(/\d{4}-\d{2}-\d{2}/);
        if (match && match[0] === dateStr) return true;
    }
    return false;
};

// Simple Toast component (in-file)
const Toast = ({ show, type = "success", message }) => {
    return (
        <div
            aria-live="polite"
            className={`fixed bottom-6 right-6 z-[60] transform transition-all ${show ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                }`}
        >
            <div
                className={`px-4 py-2.5 rounded-lg shadow-lg text-sm font-medium flex items-center gap-3 ${type === "success" ? "bg-emerald-600 text-white" : "bg-rose-500 text-white"
                    }`}
            >
                <span>{type === "success" ? "✓" : "!"}</span>
                <span>{message}</span>
            </div>
        </div>
    );
};

const EventsPage = () => {
    const { events, incrementEnrolled } = useEvents();

    // UI state
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [activeDateFilter, setActiveDateFilter] = useState("all"); // "YYYY-MM-DD" or "all"

    // toast
    const [toast, setToast] = useState({ show: false, message: "", type: "success" });
    useEffect(() => {
        if (!toast.show) return;
        const t = setTimeout(() => setToast((t) => ({ ...t, show: false })), 3200);
        return () => clearTimeout(t);
    }, [toast.show]);

    const showToast = (message, type = "success") => setToast({ show: true, message, type });

    // calendar modal state (we removed the inline calendar; it opens via single button)
    const [calendarModalOpen, setCalendarModalOpen] = useState(false);
    const [calendarDate, setCalendarDate] = useState(() => new Date());

    // build eventsByDate map for quick lookup (supports multi-day events)
    const eventsByDate = useMemo(() => {
        const map = {};
        events.forEach((ev) => {
            const start = ev.startDate ? new Date(ev.startDate + "T00:00:00") : null;
            const end = ev.endDate ? new Date(ev.endDate + "T23:59:59") : null;

            if (start && end) {
                for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
                    const key = toYMD(new Date(d));
                    map[key] = map[key] || [];
                    map[key].push(ev);
                }
            } else if (start && !end) {
                const key = toYMD(start);
                map[key] = map[key] || [];
                map[key].push(ev);
            } else if (!start && ev.date) {
                const match = ev.date.match(/\d{4}-\d{2}-\d{2}/);
                if (match) {
                    const key = match[0];
                    map[key] = map[key] || [];
                    map[key].push(ev);
                }
            }
        });
        return map;
    }, [events]);

    // filtered events for the grid, obeys category/status/search/activeDateFilter
    const filtered = useMemo(() => {
        return events
            .filter((e) => !e.archived)
            .filter((e) => (categoryFilter === "all" ? true : e.category === categoryFilter))
            .filter((e) => (statusFilter === "all" ? true : e.status === statusFilter))
            .filter((e) => {
                if (activeDateFilter === "all") return true;
                return eventCoversDate(e, activeDateFilter);
            })
            .filter((e) => {
                if (!searchTerm.trim()) return true;
                const q = searchTerm.toLowerCase();
                return (
                    e.title.toLowerCase().includes(q) ||
                    (e.short && e.short.toLowerCase().includes(q)) ||
                    (e.details && e.details.toLowerCase().includes(q))
                );
            })
            .sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
    }, [events, categoryFilter, statusFilter, searchTerm, activeDateFilter]);

    const handleRegister = (ev) => {
        incrementEnrolled(ev.id, 1);
        if (ev.registerLink && ev.registerLink !== "#") {
            window.open(ev.registerLink, "_blank", "noopener,noreferrer");
            showToast("Opened registration link.", "success");
        } else {
            showToast("Registered locally — admin will update the link.", "success");
        }
    };

    // calendar helpers (for modal)
    const firstOfMonth = startOfMonth(calendarDate);
    const startWeekday = firstOfMonth.getDay(); // 0 = Sun
    const totalDays = daysInMonth(calendarDate);
    const weeks = [];
    let dayCounter = 1 - startWeekday;
    while (dayCounter <= totalDays) {
        const week = [];
        for (let wd = 0; wd < 7; wd++) {
            week.push(dayCounter);
            dayCounter++;
        }
        weeks.push(week);
    }
    const prevMonth = () => setCalendarDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
    const nextMonth = () => setCalendarDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
    const todayKey = toYMD(new Date());

    // when user clicks a calendar day in modal:
    const onPickDateFromCalendar = (key) => {
        setActiveDateFilter(key);
        setCalendarModalOpen(false);
        showToast(`Filtered by ${key}`, "success");
    };

    // small legend chips derived from categories present
    const uniqueCategories = useMemo(() => {
        const s = new Set();
        events.forEach((e) => e.category && s.add(e.category));
        return Array.from(s);
    }, [events]);

    return (
        <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-10">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header + small calendar button */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
                    <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-slate-500 font-semibold mb-1">
                            Events & Announcements
                        </p>
                        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                            University Calendar <span className="text-indigo-500">—</span> Highlights
                        </h2>
                        <p className="text-sm text-slate-600 mt-1">
                            Use filters or the calendar to quickly find events. Tap the calendar button to open dates.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center gap-3">
                            <div className="px-3 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm text-slate-700">
                                <strong>{events.filter((e) => !e.archived).length}</strong> events
                            </div>
                        </div>

                        {/* Small calendar button */}
                        <button
                            onClick={() => setCalendarModalOpen(true)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600 text-white text-sm shadow-sm hover:bg-indigo-700 transition"
                        >
                            📅 Open Calendar
                        </button>
                    </div>
                </div>

                {/* Filters + legend */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                    <div className="lg:col-span-3 bg-white rounded-2xl border p-4 shadow-sm">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="border rounded px-3 py-2 text-sm">
                                <option value="all">All Categories</option>
                                <option value="technical">Technical</option>
                                <option value="sports">Sports</option>
                                <option value="culturals">Culturals</option>
                                <option value="health">Health</option>
                                <option value="festivals">Festivals</option>
                                <option value="academic">Academic</option>
                            </select>

                            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border rounded px-3 py-2 text-sm">
                                <option value="all">All Status</option>
                                <option value="upcoming">Upcoming</option>
                                <option value="ongoing">Ongoing</option>
                                <option value="completed">Completed</option>
                            </select>

                            <div className="flex-1 min-w-[140px]">
                                <input
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search events..."
                                    className="w-full border rounded px-3 py-2 text-sm"
                                />
                            </div>

                            <div className="ml-auto text-sm">
                                <span className="text-xs text-slate-500 mr-2">Active:</span>
                                <span className="text-sm font-medium">{activeDateFilter === "all" ? "All dates" : activeDateFilter}</span>
                                {activeDateFilter !== "all" && (
                                    <button onClick={() => setActiveDateFilter("all")} className="ml-3 text-xs px-2 py-1 border rounded">Clear</button>
                                )}
                            </div>
                        </div>

                        <div className="text-sm text-slate-500 mb-3">Tip: click the calendar button to pick a date.</div>
                    </div>

                    {/* Legend */}
                    <aside className="bg-white rounded-2xl border p-4 shadow-sm">
                        <div className="text-sm font-semibold mb-3">Legend</div>
                        <div className="flex flex-wrap gap-2">
                            {uniqueCategories.length === 0 && <div className="text-xs text-slate-400">No categories</div>}
                            {uniqueCategories.map((c) => (
                                <div key={c} className="inline-flex items-center gap-2 bg-white px-2 py-1 rounded-full border text-xs">
                                    <span className={`w-2 h-2 rounded-full ${categoryDotColor[c] || categoryDotColor.default}`} />
                                    <span className="capitalize">{c}</span>
                                </div>
                            ))}
                        </div>
                    </aside>
                </div>

                {/* Events grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {filtered.length === 0 && (
                        <div className="col-span-3 text-center text-slate-500 rounded-lg bg-white/80 border border-dashed p-6">
                            No events match the current filters.
                        </div>
                    )}

                    {filtered.map((ev) => (
                        <article key={ev.id} className="bg-white rounded-2xl border shadow-md overflow-hidden transform hover:-translate-y-1 transition">
                            <div className="h-44 overflow-hidden bg-slate-100">
                                <img src={ev.imageUrl || categoryImages[ev.category] || categoryImages.default} alt={ev.title || "Event image"} className="w-full h-full object-cover" />
                            </div>

                            <div className="p-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <h3 className="font-semibold text-slate-900 truncate">{ev.title}</h3>
                                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border ${badgeForStatus(ev.status)}`}>
                                                <span aria-hidden>🗓</span>
                                                <span>{ev.dateLabel || ev.startDate || "Date TBA"}</span>
                                            </span>

                                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border ${badgeForCategory(ev.category)}`}>
                                                <span>•</span>
                                                <span className="uppercase tracking-[0.08em]">{ev.category}</span>
                                            </span>

                                            {ev.featured && (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-xs">
                                                    ⭐ Featured
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="text-xs text-slate-400 font-mono">{formatId(ev.id)}</div>
                                </div>

                                <p className="text-sm text-slate-700 mt-3" style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                                    {ev.short}
                                </p>

                                <div className="mt-4 flex items-center justify-between gap-3">
                                    <div className="flex gap-2 items-center">
                                        <button onClick={() => setSelectedEvent(ev)} className="px-3 py-1.5 rounded-md bg-indigo-600 text-white text-xs shadow-sm hover:bg-indigo-700 transition">View Details</button>

                                        <button onClick={() => handleRegister(ev)} className="px-3 py-1.5 rounded-md border text-xs hover:bg-slate-50 transition">
                                            Register
                                        </button>
                                    </div>

                                    <div className="text-sm text-slate-600">
                                        Enrolled: <strong className="text-slate-800">{ev.enrolled || 0}</strong>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Calendar Modal (opened by the single button) */}
                {calendarModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-black/30" onClick={() => setCalendarModalOpen(false)} />
                        <div className="relative z-10 max-w-md w-full bg-white rounded-2xl shadow-2xl border p-5">
                            <div className="flex items-center justify-between mb-3">
                                <div>
                                    <div className="text-sm font-semibold text-slate-900">
                                        <span className="inline-block mr-2 py-0.5 px-3 rounded-full bg-gradient-to-r from-indigo-50 to-sky-50 text-indigo-700">
                                            {calendarDate.toLocaleString(undefined, { month: "long", year: "numeric" })}
                                        </span>
                                    </div>
                                    <div className="text-xs text-slate-500">Pick a date to filter events</div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button onClick={prevMonth} className="px-2 py-1 rounded-md border text-slate-600 text-sm hover:bg-slate-50">◀</button>
                                    <button onClick={nextMonth} className="px-2 py-1 rounded-md border text-slate-600 text-sm hover:bg-slate-50">▶</button>
                                    <button onClick={() => setCalendarDate(new Date())} className="px-3 py-1 rounded-md border text-sm hover:bg-slate-50">Today</button>
                                </div>
                            </div>

                            <div className="grid grid-cols-7 text-xs text-slate-500 mb-2">
                                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                                    <div key={d} className="text-center py-1">{d}</div>
                                ))}
                            </div>

                            <div className="grid grid-cols-7 gap-2">
                                {weeks.map((week, wi) =>
                                    week.map((dayNum, di) => {
                                        const inMonth = dayNum >= 1 && dayNum <= totalDays;
                                        const dateObj = inMonth ? new Date(calendarDate.getFullYear(), calendarDate.getMonth(), dayNum) : null;
                                        const key = inMonth ? toYMD(dateObj) : `empty-${wi}-${di}`;
                                        const isToday = key === todayKey;
                                        const dayEvents = inMonth && eventsByDate[key] ? eventsByDate[key] : [];
                                        return (
                                            <button
                                                key={key}
                                                onClick={() => inMonth && onPickDateFromCalendar(key)}
                                                className={`min-h-[64px] p-2 rounded-lg text-left flex flex-col justify-between transition-shadow ${inMonth ? "bg-white hover:shadow" : "bg-transparent"
                                                    } ${isToday ? "ring-1 ring-indigo-200" : ""}`}
                                                aria-label={inMonth ? `Pick ${key}` : "Empty"}
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className={`text-sm font-medium ${inMonth ? "text-slate-800" : "text-slate-300"}`}>{inMonth ? dayNum : ""}</div>
                                                    <div className="flex items-center gap-1">
                                                        {dayEvents.slice(0, 3).map((ev, idx) => (
                                                            <span
                                                                key={idx}
                                                                className={`inline-block w-2 h-2 rounded-full ${categoryDotColor[ev.category] || categoryDotColor.default}`}
                                                                title={ev.title}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                                                    <div>{dayEvents.length ? `${dayEvents.length} event${dayEvents.length > 1 ? "s" : ""}` : ""}</div>
                                                    {dayEvents.length > 0 && (
                                                        <div className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                                                            Pick
                                                        </div>
                                                    )}
                                                </div>
                                            </button>
                                        );
                                    })
                                )}
                            </div>

                            <div className="mt-4 flex justify-end gap-2">
                                <button onClick={() => setCalendarModalOpen(false)} className="px-3 py-1.5 rounded-md border text-xs hover:bg-slate-50">Close</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Event Details Modal */}
                {selectedEvent && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedEvent(null)} />
                        <div className="relative z-10 max-w-2xl w-full bg-white rounded-2xl shadow-2xl border p-6">
                            <button onClick={() => setSelectedEvent(null)} className="absolute right-3 top-3 text-slate-500">×</button>

                            <h3 className="text-xl font-semibold mb-2 text-slate-900">{selectedEvent.title}</h3>
                            <div className="text-xs text-slate-500 mb-4">{selectedEvent.dateLabel || selectedEvent.startDate || "Date TBA"} • {selectedEvent.category}</div>
                            <div className="text-sm text-slate-700 whitespace-pre-line">{selectedEvent.details || selectedEvent.short}</div>

                            <div className="mt-4 flex justify-end gap-2">
                                <button onClick={() => setSelectedEvent(null)} className="px-3 py-1.5 rounded-md border text-xs hover:bg-slate-50">Close</button>
                                <button onClick={() => { handleRegister(selectedEvent); setSelectedEvent(null); }} className="px-3 py-1.5 rounded-md bg-indigo-600 text-white text-xs">Register</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Toast */}
                <Toast show={toast.show} type={toast.type} message={toast.message} />
            </div>

            {/* Extra small styles for polish */}
            <style>{`
        /* small card pop */
        .shadow-md { box-shadow: 0 8px 30px rgba(2,6,23,0.06); }
      `}</style>
        </main>
    );
};

export default EventsPage;
