// src/ResourcesPage.jsx
import React, { useMemo, useState } from "react";

const resourceTypes = [
    { id: "all", label: "All" },
    { id: "notes", label: "Notes" },
    { id: "papers", label: "Question Papers" },
    { id: "lab", label: "Lab Manuals" },
    { id: "ebook", label: "E-Books" },
];

const departments = [
    { id: "all", label: "All Departments" },
    { id: "cse", label: "CSE" },
    { id: "aiml", label: "AIML" },
    { id: "ece", label: "ECE" },
    { id: "firstyear", label: "1st Year" },
];

const curatedResources = [
    {
        id: 1,
        title: "Data Structures Crash Pack",
        dept: "cse",
        type: "notes",
        description: "Unit-wise handwritten notes + important coding patterns for exams.",
        tag: "Exam Focus",
    },
    {
        id: 2,
        title: "Signals & Systems PYQ Vault",
        dept: "ece",
        type: "papers",
        description: "Last 5 years’ university question papers with marking schemes.",
        tag: "High Yield",
    },
    {
        id: 3,
        title: "AI & ML Lab Master File",
        dept: "aiml",
        type: "lab",
        description: "Consolidated lab programs, outputs, and viva questions.",
        tag: "Lab Ready",
    },
    {
        id: 4,
        title: "1st Year Math Survival Kit",
        dept: "firstyear",
        type: "notes",
        description: "Concept snapshots, shortcut formulas, and solved examples.",
        tag: "Beginner Friendly",
    },
    {
        id: 5,
        title: "CSE Interview Prep E-Book",
        dept: "cse",
        type: "ebook",
        description: "Aptitude + CS fundamentals + coding patterns in one PDF.",
        tag: "Placement",
    },
    {
        id: 6,
        title: "Digital Library Starter Guide",
        dept: "all",
        type: "ebook",
        description: "How to use the digital library effectively in 15 minutes.",
        tag: "Quick Read",
    },
];

const ResourcesPage = () => {
    const [activeType, setActiveType] = useState("all");
    const [activeDept, setActiveDept] = useState("all");

    const filteredResources = useMemo(() => {
        return curatedResources.filter((item) => {
            const matchesType = activeType === "all" || item.type === activeType;
            const matchesDept = activeDept === "all" || item.dept === activeDept;
            return matchesType && matchesDept;
        });
    }, [activeType, activeDept]);

    const stats = [
        { label: "Total Resources", value: "500+" },
        { label: "Departments", value: "6+" },
        { label: "PYQ Papers", value: "120+" },
    ];

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white">
            {/* Top Heading */}
            <h2 className="text-3xl font-bold mb-3 text-slate-900">
                Library &amp; Resources
            </h2>
            <p className="text-sm text-slate-600 mb-6 max-w-2xl">
                Access digital notes, previous question papers, lab manuals, and
                curated reading materials for all departments in one place.
            </p>

            {/* Top Row: Intro + CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 bg-slate-50 text-xs text-slate-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Updated regularly before internals &amp; externals
                </div>
                <a
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline transition"
                    href="#"
                >
                    Go to Digital Library →
                </a>
            </div>

            {/* Search + Stats + Popular */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Search + Helper */}
                <div className="p-8 rounded-2xl bg-white shadow-sm border border-slate-200 md:col-span-2">
                    <h3 className="text-xl font-semibold text-slate-900">
                        Search E-Resources
                    </h3>

                    <div className="mt-4 flex flex-col sm:flex-row gap-3">
                        <input
                            type="text"
                            placeholder="Search books, journals, notes..."
                            className="flex-1 px-4 py-2 rounded-md border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/80"
                        />
                        <a
                            href="https://resources-frontend-nine.vercel.app/"
                            className="px-5 py-2.5 rounded-md bg-black text-white text-sm font-medium hover:-translate-y-0.5 hover:shadow-md transition text-center"
                        >
                            Get Notes
                        </a>
                    </div>

                    {/* Smart Tips */}
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
                        <div className="flex items-start gap-2">
                            <span className="mt-1 h-5 w-5 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[10px] font-semibold text-indigo-600">
                                1
                            </span>
                            <p>
                                Use keywords like{" "}
                                <span className="font-medium text-slate-800">
                                    &quot;DSA Unit 3&quot;
                                </span>{" "}
                                or{" "}
                                <span className="font-medium text-slate-800">
                                    &quot;PYQ CSE 2024&quot;
                                </span>
                                .
                            </p>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="mt-1 h-5 w-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[10px] font-semibold text-emerald-600">
                                2
                            </span>
                            <p>
                                Filter by <span className="font-medium">department</span> and{" "}
                                <span className="font-medium">resource type</span> below.
                            </p>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="mt-1 h-5 w-5 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-[10px] font-semibold text-sky-600">
                                3
                            </span>
                            <p>
                                Save important links to your{" "}
                                <span className="font-medium">personal bookmark list</span>.
                            </p>
                        </div>
                    </div>

                    <p className="mt-6 text-sm text-slate-600">
                        Downloadable syllabus, unit-wise notes, lab manuals, and previous
                        question papers are available for registered students.
                    </p>
                </div>

                {/* Stats + Popular Resources */}
                <div className="space-y-6">
                    {/* Stats */}
                    <div className="p-6 rounded-2xl bg-slate-900 text-slate-50 shadow-sm">
                        <p className="text-xs uppercase tracking-wide text-slate-300">
                            Library Snapshot
                        </p>
                        <div className="mt-4 grid grid-cols-3 gap-3">
                            {stats.map((item) => (
                                <div key={item.label} className="text-center">
                                    <div className="text-base font-semibold">{item.value}</div>
                                    <div className="mt-1 text-[11px] text-slate-300">
                                        {item.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="mt-4 text-[11px] text-slate-300">
                            Built to reduce your &quot;Where is the PDF?&quot; tension before
                            exams.
                        </p>
                    </div>

                    {/* Popular Resources */}
                    <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200">
                        <h3 className="text-sm font-semibold text-slate-900">
                            Popular Right Now
                        </h3>
                        <ul className="mt-3 space-y-2 text-xs text-slate-700 list-disc list-inside">
                            <li>B.Tech CSE – Data Structures Notes</li>
                            <li>ECE – Signals &amp; Systems Previous Papers</li>
                            <li>AIML – AI &amp; ML Lab Manuals</li>
                            <li>1st Year – Engineering Mathematics Handwritten Notes</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Filters Section */}
            <section className="mt-12">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h3 className="text-xl font-semibold text-slate-900">
                            Browse Curated Packs
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 max-w-xl">
                            Handpicked combinations of notes, PYQs, and lab files that are
                            actually useful the night before exams.
                        </p>
                    </div>

                    {/* Type Filters */}
                    <div className="flex flex-wrap gap-2">
                        {resourceTypes.map((type) => (
                            <button
                                key={type.id}
                                onClick={() => setActiveType(type.id)}
                                className={`px-3 py-1.5 rounded-full text-xs border transition ${activeType === type.id
                                    ? "bg-slate-900 text-white border-slate-900"
                                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                                    }`}
                            >
                                {type.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Department Filters */}
                <div className="mt-4 flex flex-wrap gap-2">
                    {departments.map((dept) => (
                        <button
                            key={dept.id}
                            onClick={() => setActiveDept(dept.id)}
                            className={`px-3 py-1.5 rounded-full text-xs border transition ${activeDept === dept.id
                                ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                                : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300"
                                }`}
                        >
                            {dept.label}
                        </button>
                    ))}
                </div>

                {/* Curated Cards */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredResources.map((item) => (
                        <article
                            key={item.id}
                            className="group relative p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:-translate-y-1 hover:shadow-md transition"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-700">
                                    {item.dept === "all"
                                        ? "All Departments"
                                        : item.dept.toUpperCase()}
                                </span>
                                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 border border-emerald-100">
                                    {item.tag}
                                </span>
                            </div>

                            <h4 className="mt-4 text-sm font-semibold text-slate-900 group-hover:text-slate-950">
                                {item.title}
                            </h4>
                            <p className="mt-2 text-xs text-slate-600">{item.description}</p>

                            <div className="mt-4 flex items-center justify-between text-[11px]">
                                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-slate-700 capitalize">
                                    {item.type}
                                </span>
                                <button className="inline-flex items-center gap-1 text-indigo-600 group-hover:text-indigo-700 font-medium">
                                    Open Pack
                                    <span className="transition-transform group-hover:translate-x-0.5">
                                        →
                                    </span>
                                </button>
                            </div>
                        </article>
                    ))}
                    {filteredResources.length === 0 && (
                        <div className="col-span-full text-sm text-slate-500 border border-dashed border-slate-300 rounded-xl p-6 text-center">
                            No packs found for this combination. Try changing department or
                            resource type.
                        </div>
                    )}
                </div>
            </section>

            {/* Small bottom hint */}
            <p className="mt-10 text-[11px] text-slate-500">
                Tip: You can connect this page later with a backend (Firebase, Supabase,
                or your own API) to make all these packs dynamic from admin side.
            </p>
        </main>
    );
};

export default ResourcesPage;
