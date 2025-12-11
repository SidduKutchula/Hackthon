// src/EventsContext.jsx
import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { initialEvents } from "./eventsData";

const STORAGE_KEY = "aditya_events_v1";
const EventsContext = createContext(null);

/* ---------- Utilities ---------- */
const safeParse = (raw, fallback = null) => {
    try {
        if (!raw) return fallback;
        return JSON.parse(raw);
    } catch (e) {
        return fallback;
    }
};

const toISODate = (d) => {
    if (!d) return "";
    return new Date(d).toISOString().slice(0, 10);
};

const computeStatusFromDates = (ev, today = new Date()) => {
    if (!ev) return "upcoming";
    const start = ev.startDate ? new Date(ev.startDate + "T00:00:00") : null;
    const end = ev.endDate ? new Date(ev.endDate + "T23:59:59") : null;
    if (!start && !end) return ev.status || "upcoming";
    if (start && end) {
        if (today < start) return "upcoming";
        if (today >= start && today <= end) return "ongoing";
        return "completed";
    }
    if (start) {
        if (today < start) return "upcoming";
        return "completed";
    }
    if (end) {
        if (today <= end) return "ongoing";
        return "completed";
    }
    return ev.status || "upcoming";
};

const validateEventPayload = (payload = {}) => {
    return {
        title: String(payload.title || "Untitled"),
        startDate: payload.startDate || payload.date || "",
        endDate: payload.endDate || payload.date || payload.startDate || "",
        date: payload.date || payload.dateLabel || payload.startDate || "",
        dateLabel: payload.dateLabel || payload.date || payload.startDate || "",
        category: payload.category || "technical",
        short: String(payload.short || ""),
        details: String(payload.details || ""),
        featured: !!payload.featured,
        archived: !!payload.archived,
        type: payload.type || "event",
        imageUrl: payload.imageUrl || "",
        registerLink: payload.registerLink || "#",
        enrolled: Number(payload.enrolled || 0),
    };
};

/* ---------- Provider ---------- */
export const EventsProvider = ({ children }) => {
    const [events, setEvents] = useState(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = safeParse(raw, null);
                if (Array.isArray(parsed)) {
                    return parsed.map((ev) => ({ ...ev, status: computeStatusFromDates(ev) }));
                }
            }
        } catch (e) { }
        return initialEvents.map((ev) => ({ ...ev, status: computeStatusFromDates(ev) }));
    });

    const persistTimerRef = useRef(null);
    const midnightIntervalRef = useRef(null);

    useEffect(() => {
        if (persistTimerRef.current) clearTimeout(persistTimerRef.current);
        persistTimerRef.current = setTimeout(() => {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
            } catch (e) { }
            persistTimerRef.current = null;
        }, 220);
        return () => {
            if (persistTimerRef.current) {
                clearTimeout(persistTimerRef.current);
                persistTimerRef.current = null;
            }
        };
    }, [events]);

    useEffect(() => {
        const onStorage = (e) => {
            if (e.key !== STORAGE_KEY) return;
            const remote = safeParse(e.newValue, null);
            if (!remote || !Array.isArray(remote)) return;
            const normalized = remote.map((ev) => ({ ...ev, status: computeStatusFromDates(ev) }));
            setEvents(normalized);
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    const updateAllStatuses = useCallback(() => {
        setEvents((prev) => prev.map((ev) => ({ ...ev, status: computeStatusFromDates(ev) })));
    }, []);

    useEffect(() => {
        const scheduleMidnight = () => {
            const now = new Date();
            const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
            const msUntilMidnight = nextMidnight.getTime() - now.getTime() + 1000;
            const t = setTimeout(() => {
                updateAllStatuses();
                midnightIntervalRef.current = setInterval(updateAllStatuses, 24 * 60 * 60 * 1000);
            }, msUntilMidnight);
            return t;
        };
        const timer = scheduleMidnight();
        return () => {
            if (timer) clearTimeout(timer);
            if (midnightIntervalRef.current) {
                clearInterval(midnightIntervalRef.current);
                midnightIntervalRef.current = null;
            }
        };
    }, [updateAllStatuses]);

    /* CRUD */
    const createEvent = useCallback((payload) => {
        const id = `ev_${Date.now()}`;
        const normalized = validateEventPayload(payload);
        const ev = { id, ...normalized, status: computeStatusFromDates(normalized) };
        setEvents((p) => [ev, ...p]);
        return ev;
    }, []);

    const updateEvent = useCallback((id, changes) => {
        setEvents((p) =>
            p.map((e) => {
                if (e.id !== id) return e;
                const merged = { ...e, ...changes };
                merged.status = computeStatusFromDates(merged);
                return merged;
            })
        );
    }, []);

    const deleteEvent = useCallback((id) => {
        setEvents((p) => p.filter((e) => e.id !== id));
    }, []);

    const toggleArchive = useCallback((id) => {
        setEvents((p) => p.map((e) => (e.id === id ? { ...e, archived: !e.archived } : e)));
    }, []);

    const incrementEnrolled = useCallback((id, delta = 1) => {
        setEvents((p) =>
            p.map((e) => (e.id === id ? { ...e, enrolled: Math.max(0, (Number(e.enrolled) || 0) + delta) } : e))
        );
    }, []);

    const clearArchived = useCallback(() => setEvents((p) => p.filter((e) => !e.archived)), []);

    const resetEvents = useCallback(() => {
        const reset = initialEvents.map((ev) => ({ ...ev, status: computeStatusFromDates(ev) }));
        setEvents(reset);
    }, []);

    const exportEvents = useCallback(() => {
        try {
            return JSON.stringify(events, null, 2);
        } catch (e) {
            return "[]";
        }
    }, [events]);

    const importEvents = useCallback((jsonString) => {
        try {
            const parsed = safeParse(jsonString, null);
            if (!Array.isArray(parsed)) return { ok: false, error: "Imported JSON must be an array." };
            const cleaned = parsed.map((raw) => {
                const validated = validateEventPayload(raw);
                return {
                    id: raw.id || `ev_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                    ...validated,
                    status: computeStatusFromDates(validated),
                };
            });
            setEvents(cleaned);
            return { ok: true };
        } catch (e) {
            return { ok: false, error: e?.message || "Invalid JSON" };
        }
    }, []);

    const value = useMemo(
        () => ({
            events,
            setEvents,
            createEvent,
            updateEvent,
            deleteEvent,
            toggleArchive,
            incrementEnrolled,
            clearArchived,
            resetEvents,
            exportEvents,
            importEvents,
            updateAllStatuses,
            STORAGE_KEY,
            toISODate,
            computeStatusFromDates,
        }),
        [events, createEvent, updateEvent, deleteEvent, toggleArchive, incrementEnrolled, clearArchived, resetEvents, exportEvents, importEvents, updateAllStatuses]
    );

    return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
};

/* ---------- Hook (named export guaranteed) ---------- */
export const useEvents = () => {
    const ctx = useContext(EventsContext);
    if (!ctx) throw new Error("useEvents must be used inside EventsProvider");
    return ctx;
};
