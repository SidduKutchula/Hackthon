import React, { useEffect, useMemo, useState } from "react";
import { useEvents } from "./EventsContext";

const emptyForm = {
    title: "",
    startDate: "",
    endDate: "",
    dateLabel: "",
    category: "technical",
    short: "",
    details: "",
    imageUrl: "",
    registerLink: "",
    featured: false,
    enrolled: 0,
    type: "event",
};

export default function AdminEventsPage() {
    const {
        events,
        createEvent,
        updateEvent,
        deleteEvent,
        toggleArchive,
        incrementEnrolled,
        exportEvents,
        importEvents,
    } = useEvents();

    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [imagePreview, setImagePreview] = useState("");
    const [importText, setImportText] = useState("");

    // reset form when editing changes
    useEffect(() => {
        if (!editing) {
            setForm(emptyForm);
            setImagePreview("");
        }
    }, [editing]);

    const startEdit = (ev) => {
        setEditing(ev.id);
        setForm({
            title: ev.title || "",
            startDate: ev.startDate || "",
            endDate: ev.endDate || "",
            dateLabel: ev.dateLabel || "",
            category: ev.category || "technical",
            short: ev.short || "",
            details: ev.details || "",
            imageUrl: ev.imageUrl || "",
            registerLink: ev.registerLink || "",
            featured: !!ev.featured,
            enrolled: ev.enrolled || 0,
            type: ev.type || "event",
        });
        setImagePreview(ev.imageUrl || "");
    };

    const handleChange = (k, v) => {
        setForm((p) => ({ ...p, [k]: v }));
        if (k === "imageUrl") setImagePreview(v || "");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            ...form,
            enrolled: Number(form.enrolled || 0),
        };

        if (!form.title.trim()) return alert("Please enter a title.");

        if (editing) {
            updateEvent(editing, payload);
            setEditing(null);
        } else {
            createEvent(payload);
        }

        setForm(emptyForm);
        setImagePreview("");
    };

    const handleCancel = () => {
        setEditing(null);
        setForm(emptyForm);
        setImagePreview("");
    };

    const stats = useMemo(() => {
        const total = events.length;
        const upcoming = events.filter((e) => e.status === "upcoming").length;
        const ongoing = events.filter((e) => e.status === "ongoing").length;
        const completed = events.filter((e) => e.status === "completed").length;
        const totalEnrolled = events.reduce((s, e) => s + (Number(e.enrolled) || 0), 0);
        const archived = events.filter((e) => e.archived).length;
        return { total, upcoming, ongoing, completed, totalEnrolled, archived };
    }, [events]);

    const handleExport = () => {
        const json = exportEvents();
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `events-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleImport = () => {
        if (!importText.trim()) return alert("Paste JSON to import.");
        const res = importEvents(importText);
        if (!res.ok) alert("Import failed: " + res.error);
        else {
            setImportText("");
            alert("Import successful");
        }
    };

    return (
        <main className="max-w-7xl mx-auto p-6">
            <header className="mb-6">
                <h2 className="text-2xl font-bold">Admin — Manage Events</h2>
                <p className="text-sm text-slate-500">Create, edit and manage events. Changes persist to localStorage and sync across tabs.</p>
            </header>

            {/* stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="p-3 bg-white rounded-lg shadow-sm">📅
                    <div className="text-xs text-slate-500">Total</div>
                    <div className="font-semibold">{stats.total}</div>
                </div>
                <div className="p-3 bg-white rounded-lg shadow-sm">⏳
                    <div className="text-xs text-slate-500">Upcoming</div>
                    <div className="font-semibold">{stats.upcoming}</div>
                </div>
                <div className="p-3 bg-white rounded-lg shadow-sm">🔵
                    <div className="text-xs text-slate-500">Ongoing</div>
                    <div className="font-semibold">{stats.ongoing}</div>
                </div>
                <div className="p-3 bg-white rounded-lg shadow-sm">✅
                    <div className="text-xs text-slate-500">Completed</div>
                    <div className="font-semibold">{stats.completed}</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* form panel */}
                <section className="bg-white p-4 rounded-lg shadow-sm">
                    <h3 className="font-semibold mb-3">{editing ? "Edit Event" : "Create Event"}</h3>

                    <form onSubmit={handleSubmit} className="space-y-3">
                        <input required value={form.title} onChange={(e) => handleChange("title", e.target.value)} placeholder="Event Title *" className="w-full border p-2 rounded" />

                        <div className="grid grid-cols-2 gap-2">
                            <input type="date" value={form.startDate} onChange={(e) => handleChange("startDate", e.target.value)} className="border p-2 rounded" />
                            <input type="date" value={form.endDate} onChange={(e) => handleChange("endDate", e.target.value)} className="border p-2 rounded" />
                        </div>

                        <input value={form.dateLabel} onChange={(e) => handleChange("dateLabel", e.target.value)} placeholder="Display Date (ex: 16 Sep 2025)" className="w-full border p-2 rounded" />

                        <div className="grid grid-cols-2 gap-2">
                            <select value={form.category} onChange={(e) => handleChange("category", e.target.value)} className="border p-2 rounded">
                                <option value="technical">Technical</option>
                                <option value="sports">Sports</option>
                                <option value="culturals">Culturals</option>
                                <option value="health">Health</option>
                                <option value="festivals">Festivals</option>
                                <option value="academic">Academic</option>
                            </select>

                            <input value={form.imageUrl} onChange={(e) => handleChange("imageUrl", e.target.value)} placeholder="Image URL" className="border p-2 rounded" />
                        </div>

                        {imagePreview && (
                            <div className="w-full h-40 rounded overflow-hidden border">
                                <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
                            </div>
                        )}

                        <input value={form.registerLink} onChange={(e) => handleChange("registerLink", e.target.value)} placeholder="Registration Link (optional)" className="w-full border p-2 rounded" />

                        <textarea value={form.short} onChange={(e) => handleChange("short", e.target.value)} placeholder="Short Description" className="w-full border p-2 rounded" />
                        <textarea value={form.details} onChange={(e) => handleChange("details", e.target.value)} placeholder="Full Details" className="w-full border p-2 rounded" />

                        <div className="flex gap-3 items-center">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" checked={form.featured} onChange={(e) => handleChange("featured", e.target.checked)} />
                                <span className="text-sm">Featured</span>
                            </label>

                            <label className="flex items-center gap-2">
                                <span className="text-sm">Initial Enrolled</span>
                                <input type="number" min="0" value={form.enrolled} onChange={(e) => handleChange("enrolled", e.target.value)} className="border p-1 rounded w-20" />
                            </label>

                            <div className="ml-auto flex gap-2">
                                {editing && (
                                    <button type="button" onClick={handleCancel} className="px-3 py-1 rounded border">Cancel</button>
                                )}
                                <button type="submit" className="px-4 py-2 rounded bg-slate-900 text-white">{editing ? "Update" : "Create"}</button>
                            </div>
                        </div>
                    </form>
                </section>

                {/* events list */}
                <section className="lg:col-span-2 space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold">All Events</h3>
                        <div className="flex gap-2">
                            <button onClick={handleExport} className="px-3 py-1 rounded border">Export</button>
                            <button onClick={() => { navigator.clipboard && navigator.clipboard.writeText(exportEvents()); alert('Copied to clipboard'); }} className="px-3 py-1 rounded border">Copy JSON</button>
                        </div>
                    </div>

                    <div className="bg-white p-3 rounded-lg shadow-sm">
                        <div className="mb-3 grid grid-cols-1 gap-2">
                            <textarea value={importText} onChange={(e) => setImportText(e.target.value)} placeholder="Paste JSON here to import" className="w-full border p-2 rounded h-24" />
                            <div className="flex gap-2 justify-end">
                                <button onClick={() => setImportText("")} className="px-3 py-1 rounded border">Clear</button>
                                <button onClick={handleImport} className="px-3 py-1 rounded border">Import</button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            {events.map((ev) => (
                                <div key={ev.id} className="flex items-center gap-3 p-2 rounded border">
                                    <div className="w-24 h-16 bg-slate-100 rounded overflow-hidden flex-shrink-0">
                                        <img src={ev.imageUrl || `/images/events/default.jpg`} alt="" className="w-full h-full object-cover" />
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex items-center gap-3">
                                            <div className="font-semibold">{ev.title}</div>
                                            <div className="text-xs text-slate-400">{ev.dateLabel || ev.startDate || 'TBA'}</div>
                                            {ev.featured && <div className="ml-2 text-xs bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded">Featured</div>}
                                        </div>
                                        <div className="text-xs text-slate-500">{ev.category} • Enrolled: {ev.enrolled}</div>
                                    </div>

                                    <div className="flex gap-2 items-center">
                                        <button onClick={() => startEdit(ev)} className="px-3 py-1 rounded border text-sm">Edit</button>
                                        <button onClick={() => updateEvent(ev.id, { featured: !ev.featured })} className="px-3 py-1 rounded border text-sm">{ev.featured ? 'Unfeature' : 'Feature'}</button>
                                        <button onClick={() => incrementEnrolled(ev.id, 1)} className="px-2 py-1 rounded border text-sm">+1</button>
                                        <button onClick={() => incrementEnrolled(ev.id, -1)} className="px-2 py-1 rounded border text-sm">-1</button>
                                        <button onClick={() => toggleArchive(ev.id)} className="px-3 py-1 rounded border text-sm">{ev.archived ? 'Unarchive' : 'Archive'}</button>
                                        <button onClick={() => { if (confirm('Delete event permanently?')) deleteEvent(ev.id); }} className="px-3 py-1 rounded border text-sm text-rose-600">Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
