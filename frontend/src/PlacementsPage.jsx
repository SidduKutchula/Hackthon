// src/PlacementsPage.jsx
import React, { useMemo, useState } from "react";

const samplePlacements = {
    stats: {
        highest: 30,
        average: 7.1,
        placedPercent: 90,
        totalOffers: 320,
        totalCompanies: 45,
    },
    topRecruiters: [
        "INCREFF",
        "Dmart",
        "Infosys",
        "HSBC Technology India",
        "Quest Global",
        "The Indian Cements",
        "TCS NQT",
        "Verizon",
        "HPE",
        "Walmart",
    ],
};

// ===== INITIAL STUDENTS (shared by student + admin) =====
const initialPlacedStudents = [
    {
        id: 1,
        name: "Sravani R",
        branch: "CSE",
        company: "Infosys",
        companyLogo:
            "https://upload.wikimedia.org/wikipedia/commons/5/5a/Infosys_logo.svg",
        photo:
            "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400",
        packageLPA: 6.5,
        ctcRange: "6–7 LPA",
        year: "2024",
        tag: "Service + Product Prep",
        prepDuration: "8 months",
        difficultyLevel: "Consistent Medium",
        guidance:
            "Started with basics in 2nd year and became serious in 3rd year. Focused equally on coding, core subjects, and communication skills.",
        review:
            "Consistent DSA practice and weekly mock interviews were the game changer. College coding club + placement training helped a lot.",
        strategy: [
            "Solved 250+ DSA problems (easy → medium) on platforms like LeetCode/CodeStudio.",
            "Revised OS, DBMS, CN, and OOPS with small handwritten notes.",
            "Attempted at least one mock interview every week before placements.",
            "Prepared 2 strong academic projects and explained them end-to-end.",
        ],
        tips: [
            "Start early from 2nd year, not final year.",
            "Stick to 1–2 coding platforms and be consistent.",
            "Prepare a clean, one-page resume with no fake info.",
        ],
        source: "T&P Cell",
    },
    {
        id: 2,
        name: "Vamshi K",
        branch: "ECE",
        company: "HSBC Technology India",
        companyLogo:
            "https://upload.wikimedia.org/wikipedia/commons/5/5a/HSBC_logo_%282018%29.svg",
        photo:
            "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
        packageLPA: 14,
        ctcRange: "13–15 LPA",
        year: "2024",
        tag: "High-Pay Product Role",
        prepDuration: "10 months",
        difficultyLevel: "High but Achievable",
        guidance:
            "Focused on strong problem solving + good communication. Gave contests and mock interviews instead of just reading theory.",
        review:
            "Interviews were mainly DSA + SQL + scenario-based questions. Clear explanation and calm mindset helped me clear final rounds.",
        strategy: [
            "Practised medium-level DSA questions (arrays, DP, graphs, trees).",
            "Learnt SQL queries and basic system design (scalability, DB design).",
            "Did mock interviews with friends and seniors, recording answers.",
            "Prepared short structured answers for common HR questions.",
        ],
        tips: [
            "Talk while solving problems – explain your thought process.",
            "Focus on depth of understanding, not just number of questions solved.",
        ],
        source: "Alumni Meet",
    },
    {
        id: 3,
        name: "Meghana S",
        branch: "IT",
        company: "TCS (NQT)",
        companyLogo:
            "https://upload.wikimedia.org/wikipedia/commons/3/3e/Tata_Consultancy_Services_Logo.svg",
        photo:
            "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
        packageLPA: 4.5,
        ctcRange: "4–5 LPA",
        year: "2024",
        tag: "Mass Recruiter Strategy",
        prepDuration: "6 months",
        difficultyLevel: "Conceptual but Manageable",
        guidance:
            "NQT was more about accuracy and time management. I focused on aptitude + simple coding questions and repeated mock papers.",
        review:
            "College mock tests gave me confidence for the real exam. Managing time and not panicking was the key.",
        strategy: [
            "Daily 1–2 hours aptitude: percentages, ratios, time & work, speed & distance.",
            "Solved basic coding questions in C/Java/Python with focus on clear logic.",
            "Completed 4–5 full-length NQT mock tests to understand pattern.",
            "Revised aptitude formulas and shortcuts one day before exam.",
        ],
        tips: [
            "Don’t ignore aptitude; many get filtered here.",
            "Practice under time limit, not just offline solving.",
        ],
        source: "NQT Cell",
    },
];

// ===== MAIN COMPONENT =====
const PlacementsPage = () => {
    const [role, setRole] = useState("student"); // "student" | "admin"
    const [students, setStudents] = useState(initialPlacedStudents);
    const [selectedStudent, setSelectedStudent] = useState(null);

    // For admin adding new data dynamically
    const [newStudent, setNewStudent] = useState({
        name: "",
        branch: "",
        company: "",
        ctcRange: "",
        packageLPA: "",
        photo: "",
        companyLogo: "",
        prepDuration: "",
        difficultyLevel: "",
        guidance: "",
        review: "",
        strategyText: "",
        tipsText: "",
    });

    const [filterCompany, setFilterCompany] = useState("all");

    const roleLabel = useMemo(
        () => (role === "student" ? "Student View" : "Admin View"),
        [role]
    );

    const uniqueCompanies = useMemo(() => {
        const set = new Set(students.map((s) => s.company));
        return ["all", ...Array.from(set)];
    }, [students]);

    const filteredStudents = useMemo(() => {
        if (filterCompany === "all") return students;
        return students.filter((s) => s.company === filterCompany);
    }, [students, filterCompany]);

    // ===== Admin: handle dynamic add =====
    const handleNewStudentChange = (e) => {
        const { name, value } = e.target;
        setNewStudent((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddStudent = (e) => {
        e.preventDefault();
        if (!newStudent.name || !newStudent.company || !newStudent.packageLPA) {
            alert("Please fill at least Name, Company and Package.");
            return;
        }

        const strategyArray = newStudent.strategyText
            ? newStudent.strategyText.split("\n").filter((l) => l.trim() !== "")
            : [];
        const tipsArray = newStudent.tipsText
            ? newStudent.tipsText.split("\n").filter((l) => l.trim() !== "")
            : [];

        const added = {
            id: Date.now(),
            name: newStudent.name,
            branch: newStudent.branch || "CSE",
            company: newStudent.company,
            ctcRange: newStudent.ctcRange || `${newStudent.packageLPA} LPA`,
            packageLPA: parseFloat(newStudent.packageLPA) || 0,
            year: "2024",
            tag: "New Placement",
            prepDuration: newStudent.prepDuration || "Not specified",
            difficultyLevel: newStudent.difficultyLevel || "Not specified",
            photo:
                newStudent.photo ||
                "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400",
            companyLogo: newStudent.companyLogo || "",
            guidance:
                newStudent.guidance ||
                "Guidance details will be updated by the Training & Placement cell.",
            review:
                newStudent.review ||
                "Review from the student will be updated by the placement team.",
            strategy: strategyArray.length
                ? strategyArray
                : ["Strategy steps will be added soon."],
            tips: tipsArray.length ? tipsArray : ["Tips will be updated soon."],
            source: "Admin Panel",
            isNew: true,
        };

        setStudents((prev) => [...prev, added]);

        setNewStudent({
            name: "",
            branch: "",
            company: "",
            ctcRange: "",
            packageLPA: "",
            photo: "",
            companyLogo: "",
            prepDuration: "",
            difficultyLevel: "",
            guidance: "",
            review: "",
            strategyText: "",
            tipsText: "",
        });
    };

    return (
        <main className="relative min-h-screen bg-gradient-to-b from-[#f6f3ff] via-[#fdfdff] to-[#e0f2fe]">
            {/* soft blobs */}
            <div className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-violet-100/60 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 -left-16 w-80 h-80 rounded-full bg-sky-100/60 blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* main glass card */}
                <div className="rounded-3xl bg-white/85 border border-white/70 shadow-[0_18px_60px_rgba(15,23,42,0.06)] backdrop-blur-xl px-4 sm:px-6 lg:px-10 py-8 space-y-10">
                    {/* HEADER */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2 fade-in-up">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.2em] text-sky-500 uppercase mb-2">
                                Placements & Careers
                            </p>
                            <h2 className="heading-accent-blue text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                                Future-Ready Careers, Guided From Campus
                            </h2>
                            <p className="mt-3 text-sm sm:text-[15px] text-slate-700 max-w-2xl">
                                One connected space where{" "}
                                <span className="font-semibold text-sky-600">
                                    students see real stories
                                </span>{" "}
                                and{" "}
                                <span className="font-semibold text-purple-600">
                                    admins update placements dynamically
                                </span>
                                .
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                                <span className="px-3 py-1 rounded-full bg-sky-50/90 border border-sky-100 text-sky-700 font-medium">
                                    🎯 Real strategies from seniors
                                </span>
                                <span className="px-3 py-1 rounded-full bg-emerald-50/90 border border-emerald-100 text-emerald-700 font-medium">
                                    🔄 Live-connected with admin panel
                                </span>
                            </div>
                        </div>

                        {/* Role Toggle */}
                        <div className="flex flex-col items-end gap-2">
                            <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
                                View Mode
                            </span>
                            <div className="flex items-center bg-white/80 border border-slate-200 rounded-full p-1 shadow-sm">
                                <button
                                    onClick={() => setRole("student")}
                                    className={`px-3 py-1 text-xs sm:text-sm rounded-full transition ${role === "student"
                                            ? "bg-sky-500 text-white shadow"
                                            : "text-slate-600 hover:bg-slate-50"
                                        }`}
                                >
                                    Student
                                </button>
                                <button
                                    onClick={() => setRole("admin")}
                                    className={`px-3 py-1 text-xs sm:text-sm rounded-full transition ${role === "admin"
                                            ? "bg-sky-500 text-white shadow"
                                            : "text-slate-600 hover:bg-slate-50"
                                        }`}
                                >
                                    Admin
                                </button>
                            </div>
                            <span className="text-[11px] text-slate-500">{roleLabel}</span>
                        </div>
                    </div>

                    {/* TOP ROW: Stats + Top Recruiters */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2 fade-in-up-delay-1">
                        {/* Stats */}
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#f7f3ff]/95 via-white/95 to-[#e0f2fe]/85 shadow-sm border border-white/70 backdrop-blur-md">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                                    Placement Stats
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-50 text-sky-600 border border-sky-100">
                                        {roleLabel}
                                    </span>
                                </h3>
                                <span className="text-[11px] text-slate-500">
                                    Batch 2024 (Sample)
                                </span>
                            </div>

                            <svg viewBox="0 0 100 60" className="w-full h-32 mt-2">
                                {/* Placed % */}
                                <rect
                                    x="5"
                                    y={60 - samplePlacements.stats.placedPercent * 0.5}
                                    width="20"
                                    height={samplePlacements.stats.placedPercent * 0.5}
                                    rx="3"
                                    className="fill-sky-400"
                                />
                                {/* Average CTC */}
                                <rect
                                    x="40"
                                    y={60 - samplePlacements.stats.average * 5}
                                    width="20"
                                    height={samplePlacements.stats.average * 5}
                                    rx="3"
                                    className="fill-purple-400"
                                />
                                {/* Highest CTC */}
                                <rect
                                    x="75"
                                    y={60 - samplePlacements.stats.highest * 2}
                                    width="20"
                                    height={samplePlacements.stats.highest * 2}
                                    rx="3"
                                    className="fill-indigo-500"
                                />
                                {/* Labels */}
                                <text
                                    x="15"
                                    y="58"
                                    textAnchor="middle"
                                    className="fill-slate-500 text-[4px]"
                                >
                                    Placed %
                                </text>
                                <text
                                    x="50"
                                    y="58"
                                    textAnchor="middle"
                                    className="fill-slate-500 text-[4px]"
                                >
                                    Avg LPA
                                </text>
                                <text
                                    x="85"
                                    y="58"
                                    textAnchor="middle"
                                    className="fill-slate-500 text-[4px]"
                                >
                                    High LPA
                                </text>
                            </svg>

                            <div className="mt-4 space-y-1 text-sm text-slate-700">
                                <div>
                                    <span className="font-medium">
                                        Average CTC: {samplePlacements.stats.average} LPA
                                    </span>
                                </div>
                                <div>Highest CTC: {samplePlacements.stats.highest} LPA</div>
                                <div>
                                    Placement Percentage: {samplePlacements.stats.placedPercent}%
                                </div>

                                {role === "admin" && (
                                    <div className="pt-3 mt-2 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                                        <div>Total Offers: {samplePlacements.stats.totalOffers}</div>
                                        <div>
                                            Total Companies: {samplePlacements.stats.totalCompanies}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Top Recruiters */}
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#f7f3ff]/95 via-white/95 to-[#e0f2fe]/85 shadow-sm border border-white/70 col-span-2 backdrop-blur-md">
                            <h3 className="font-semibold text-slate-900">Top Recruiters</h3>
                            <p className="mt-1 text-xs text-slate-500">
                                Companies that have recently hired from our campus.
                            </p>

                            <div className="mt-4 flex gap-4 overflow-x-auto py-2 hide-scrollbar">
                                {samplePlacements.topRecruiters.map((r, i) => (
                                    <div
                                        key={i}
                                        className="min-w-[160px] px-4 py-3 rounded-xl bg-white/95 border border-slate-200 shadow-sm text-slate-800 text-sm font-medium flex items-center justify-center hover:-translate-y-0.5 hover:shadow-md transition"
                                    >
                                        {r}
                                    </div>
                                ))}
                            </div>

                            {role === "student" && (
                                <div className="mt-3 flex flex-wrap gap-3 text-xs">
                                    <button className="px-3 py-1 rounded-full bg-sky-50 text-sky-600 border border-sky-100 hover:bg-sky-100 transition">
                                        View Company-Wise Prep Tips
                                    </button>
                                    <button className="px-3 py-1 rounded-full bg-purple-50 text-purple-600 border border-purple-100 hover:bg-purple-100 transition">
                                        Download Sample Resume
                                    </button>
                                </div>
                            )}

                            {role === "admin" && (
                                <div className="mt-3 text-xs text-slate-500">
                                    Use the admin panel below to add/update students – student view
                                    will reflect instantly.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ===== STUDENT VIEW ===== */}
                    {role === "student" ? (
                        <>
                            {/* Filter + small info bar (connection feel) */}
                            <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 fade-in-up-delay-2">
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900">
                                        Placed Students – Big Profiles & Strategies
                                    </h3>
                                    <p className="text-xs text-slate-500">
                                        Click{" "}
                                        <span className="font-medium">“View Strategy & Guidance”</span> to
                                        see their complete step-by-step plan.
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 text-xs">
                                    <span className="text-slate-500">Filter by company:</span>
                                    <select
                                        className="px-2 py-1 rounded-lg border border-slate-200 bg-white text-slate-700"
                                        value={filterCompany}
                                        onChange={(e) => setFilterCompany(e.target.value)}
                                    >
                                        {uniqueCompanies.map((c) => (
                                            <option key={c} value={c}>
                                                {c === "all" ? "All" : c}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 fade-in-up-delay-3">
                                {filteredStudents.map((stu) => (
                                    <div
                                        key={stu.id}
                                        className="group rounded-2xl bg-gradient-to-br from-[#f7f3ff]/95 via-white/95 to-[#e0f2fe]/85 border border-white/70 shadow-sm hover:shadow-md hover:-translate-y-1 transition-transform overflow-hidden flex flex-col backdrop-blur-md"
                                    >
                                        {/* BIG IMAGE */}
                                        <div className="relative">
                                            <img
                                                src={stu.photo}
                                                alt={stu.name}
                                                className="w-full h-44 object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
                                            <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between gap-2">
                                                <div>
                                                    <div className="text-sm font-semibold text-white drop-shadow">
                                                        {stu.name}
                                                    </div>
                                                    <div className="text-[11px] text-slate-100">
                                                        {stu.branch} · Batch {stu.year}
                                                    </div>
                                                </div>
                                                <div className="text-right space-y-1">
                                                    <div className="text-[11px] px-2 py-0.5 rounded-full bg-sky-50/95 text-sky-700 border border-sky-100">
                                                        {stu.ctcRange}
                                                    </div>
                                                    {stu.isNew && (
                                                        <div className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50/95 text-emerald-700 border border-emerald-100">
                                                            New · Admin Added
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* CONTENT */}
                                        <div className="p-4 flex flex-col gap-3 flex-1">
                                            {/* company + source */}
                                            <div className="flex items-center justify-between gap-2">
                                                <div className="flex items-center gap-2">
                                                    {stu.companyLogo && (
                                                        <img
                                                            src={stu.companyLogo}
                                                            alt={stu.company}
                                                            className="w-7 h-7 object-contain bg-white rounded-md border border-slate-200"
                                                        />
                                                    )}
                                                    <span className="text-xs px-2 py-0.5 rounded-full bg-purple-50 text-purple-600 border border-purple-100">
                                                        {stu.company}
                                                    </span>
                                                </div>
                                                <span className="text-[10px] text-slate-500">
                                                    Source: {stu.source || "T&P Cell"}
                                                </span>
                                            </div>

                                            {/* CTC info */}
                                            <div className="flex items-center justify-between text-xs text-slate-600">
                                                <span>
                                                    <span className="font-semibold text-slate-800">CTC:</span>{" "}
                                                    {stu.ctcRange} ({stu.packageLPA} LPA approx.)
                                                </span>
                                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                                                    Prep: {stu.prepDuration}
                                                </span>
                                            </div>

                                            {/* short guidance */}
                                            <p className="text-[11px] text-slate-600 line-clamp-3">
                                                {stu.guidance}
                                            </p>

                                            <div className="flex items-center justify-between mt-auto pt-1">
                                                <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                                                    {stu.difficultyLevel}
                                                </span>
                                                <button
                                                    onClick={() => setSelectedStudent(stu)}
                                                    className="text-[11px] px-3 py-1 rounded-full bg-sky-500 text-white font-medium hover:bg-sky-600 transition shadow-sm hover:-translate-y-0.5 active:scale-95"
                                                >
                                                    View Strategy & Guidance
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {filteredStudents.length === 0 && (
                                    <div className="col-span-3 text-center text-sm text-slate-500 py-6 bg-white/80 border border-dashed border-slate-200 rounded-2xl">
                                        No students found for this company. Try selecting “All”.
                                    </div>
                                )}
                            </div>

                            {/* Preparation Tracks */}
                            <section className="fade-in-up-delay-3">
                                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                                    Guided Preparation Tracks
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                    <div className="p-5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                                        <h4 className="text-sm font-semibold text-slate-900 mb-1">
                                            1. Coding & DSA Track
                                        </h4>
                                        <p className="text-xs text-slate-600 mb-3">
                                            Topic-wise practice path for product & service roles.
                                        </p>
                                        <ul className="text-xs text-slate-600 space-y-1 mb-3 list-disc list-inside">
                                            <li>Arrays, Strings, HashMap basics</li>
                                            <li>Recursion, DP, Graphs (for high CTC roles)</li>
                                            <li>Daily coding habit (1–2 problems)</li>
                                        </ul>
                                        <button className="text-xs px-3 py-1 rounded-full border border-sky-200 text-sky-600 bg-sky-50 hover:bg-sky-100 transition">
                                            Open DSA Roadmap
                                        </button>
                                    </div>

                                    <div className="p-5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                                        <h4 className="text-sm font-semibold text-slate-900 mb-1">
                                            2. Core Subjects & Aptitude
                                        </h4>
                                        <p className="text-xs text-slate-600 mb-3">
                                            Must for NQT, mass recruiters, and technical rounds.
                                        </p>
                                        <ul className="text-xs text-slate-600 space-y-1 mb-3 list-disc list-inside">
                                            <li>OS, DBMS, CN, OOPS fundamentals</li>
                                            <li>Aptitude (percentages, ratios, time & work)</li>
                                            <li>Company-specific mock tests</li>
                                        </ul>
                                        <button className="text-xs px-3 py-1 rounded-full border border-purple-200 text-purple-600 bg-purple-50 hover:bg-purple-100 transition">
                                            View Aptitude Plan
                                        </button>
                                    </div>

                                    <div className="p-5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                                        <h4 className="text-sm font-semibold text-slate-900 mb-1">
                                            3. Resume, Projects & Communication
                                        </h4>
                                        <p className="text-xs text-slate-600 mb-3">
                                            Turn your work into a strong story for interviews.
                                        </p>
                                        <ul className="text-xs text-slate-600 space-y-1 mb-3 list-disc list-inside">
                                            <li>1–2 strong, explainable projects</li>
                                            <li>Clean, single-page resume</li>
                                            <li>Mock HR + technical interviews</li>
                                        </ul>
                                        <button className="text-xs px-3 py-1 rounded-full border border-indigo-200 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition">
                                            Explore Resume & HR Tips
                                        </button>
                                    </div>
                                </div>
                            </section>
                        </>
                    ) : (
                        // ===== ADMIN VIEW =====
                        <section className="space-y-8 fade-in-up-delay-2">
                            <h3 className="text-lg font-semibold text-slate-900">
                                Admin Placement Dashboard – Connected to Student View
                            </h3>

                            {/* Quick stats row */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                <div className="p-5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                                    <p className="text-xs text-slate-500">Total Students Shown</p>
                                    <p className="text-2xl font-bold text-slate-900 mt-1">
                                        {students.length}
                                    </p>
                                    <p className="text-[11px] text-slate-500 mt-1">
                                        Every entry below appears instantly in student view.
                                    </p>
                                </div>
                                <div className="p-5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                                    <p className="text-xs text-slate-500">Newly Added by Admin</p>
                                    <p className="text-2xl font-bold text-slate-900 mt-1">
                                        {students.filter((s) => s.isNew).length}
                                    </p>
                                    <p className="text-[11px] text-emerald-600 mt-1">
                                        Highlighted with “New · Admin Added” badge in student view.
                                    </p>
                                </div>
                                <div className="p-5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                                    <p className="text-xs text-slate-500">Companies Covered</p>
                                    <p className="text-2xl font-bold text-slate-900 mt-1">
                                        {uniqueCompanies.length - 1}
                                    </p>
                                    <p className="text-[11px] text-slate-500 mt-1">
                                        Students can filter by company on placement page.
                                    </p>
                                </div>
                            </div>

                            {/* Existing students quick list */}
                            <div className="p-5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                                <h4 className="text-sm font-semibold text-slate-900 mb-3">
                                    Current Placed Students (Preview)
                                </h4>
                                <div className="overflow-x-auto text-xs">
                                    <table className="min-w-full border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-200">
                                                <th className="py-2 pr-4 text-left font-medium text-slate-500">
                                                    Name
                                                </th>
                                                <th className="py-2 pr-4 text-left font-medium text-slate-500">
                                                    Company
                                                </th>
                                                <th className="py-2 pr-4 text-left font-medium text-slate-500">
                                                    CTC Range
                                                </th>
                                                <th className="py-2 pr-4 text-left font-medium text-slate-500">
                                                    Source
                                                </th>
                                                <th className="py-2 pr-4 text-left font-medium text-slate-500">
                                                    View Strategy
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {students.map((s) => (
                                                <tr
                                                    key={s.id}
                                                    className="border-b border-slate-100 last:border-none"
                                                >
                                                    <td className="py-2 pr-4 text-slate-800">{s.name}</td>
                                                    <td className="py-2 pr-4 text-slate-700">{s.company}</td>
                                                    <td className="py-2 pr-4 text-slate-700">
                                                        {s.ctcRange}
                                                    </td>
                                                    <td className="py-2 pr-4 text-slate-500">
                                                        {s.source || "T&P Cell"}
                                                    </td>
                                                    <td className="py-2 pr-4">
                                                        <button
                                                            onClick={() => setSelectedStudent(s)}
                                                            className="px-2 py-1 rounded-full bg-slate-50 text-sky-600 border border-sky-100 hover:bg-sky-50 transition"
                                                        >
                                                            Open
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <p className="mt-2 text-[11px] text-slate-500">
                                    *This is a frontend-only preview. Later you can connect this with your
                                    backend / database.
                                </p>
                            </div>

                            {/* Add new student form */}
                            <div className="p-5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                                <h4 className="text-sm font-semibold text-slate-900 mb-3">
                                    Add New Placed Student (Dynamic – appears in Student View)
                                </h4>
                                <form
                                    className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs"
                                    onSubmit={handleAddStudent}
                                >
                                    <div className="space-y-2">
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Student Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={newStudent.name}
                                                onChange={handleNewStudentChange}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="e.g., Rahul Verma"
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">Branch</label>
                                            <input
                                                type="text"
                                                name="branch"
                                                value={newStudent.branch}
                                                onChange={handleNewStudentChange}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="e.g., CSE, ECE"
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Company Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="company"
                                                value={newStudent.company}
                                                onChange={handleNewStudentChange}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="e.g., Infosys"
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                CTC Range (text)
                                            </label>
                                            <input
                                                type="text"
                                                name="ctcRange"
                                                value={newStudent.ctcRange}
                                                onChange={handleNewStudentChange}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="e.g., 5–6 LPA"
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Package (LPA) *
                                            </label>
                                            <input
                                                type="number"
                                                step="0.1"
                                                name="packageLPA"
                                                value={newStudent.packageLPA}
                                                onChange={handleNewStudentChange}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="e.g., 6.5"
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Prep Duration
                                            </label>
                                            <input
                                                type="text"
                                                name="prepDuration"
                                                value={newStudent.prepDuration}
                                                onChange={handleNewStudentChange}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="e.g., 8 months"
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Difficulty Level
                                            </label>
                                            <input
                                                type="text"
                                                name="difficultyLevel"
                                                value={newStudent.difficultyLevel}
                                                onChange={handleNewStudentChange}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="e.g., Challenging, Moderate"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Photo URL (big image)
                                            </label>
                                            <input
                                                type="text"
                                                name="photo"
                                                value={newStudent.photo}
                                                onChange={handleNewStudentChange}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="/images/placements/rahul.jpg"
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Company Logo URL
                                            </label>
                                            <input
                                                type="text"
                                                name="companyLogo"
                                                value={newStudent.companyLogo}
                                                onChange={handleNewStudentChange}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="/images/companies/infosys.png"
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Guidance (short story)
                                            </label>
                                            <textarea
                                                name="guidance"
                                                value={newStudent.guidance}
                                                onChange={handleNewStudentChange}
                                                rows={2}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="How they started, focus areas, what helped the most..."
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Review / Experience
                                            </label>
                                            <textarea
                                                name="review"
                                                value={newStudent.review}
                                                onChange={handleNewStudentChange}
                                                rows={2}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder="What they said about the placement process..."
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Strategy (one step per line)
                                            </label>
                                            <textarea
                                                name="strategyText"
                                                value={newStudent.strategyText}
                                                onChange={handleNewStudentChange}
                                                rows={3}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder={`e.g.,
Daily 2 coding questions
Revised DBMS + OS weekly
Weekly mock interviews`}
                                            />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-slate-600">
                                                Tips for Juniors (one per line)
                                            </label>
                                            <textarea
                                                name="tipsText"
                                                value={newStudent.tipsText}
                                                onChange={handleNewStudentChange}
                                                rows={2}
                                                className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                                                placeholder={`e.g.,
Start early
Focus on fundamentals first`}
                                            />
                                        </div>
                                    </div>

                                    <div className="md:col-span-2 flex justify-end pt-2">
                                        <button
                                            type="submit"
                                            className="px-4 py-2 rounded-xl bg-sky-500 text-white text-xs font-semibold shadow-sm hover:bg-sky-600 transition"
                                        >
                                            + Add Placed Student (Update Student View)
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </section>
                    )}
                </div>
            </div>

            {/* ===== STRATEGY / GUIDANCE MODAL ===== */}
            {selectedStudent && (
                <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
                    <div className="relative max-w-2xl w-full mx-4 bg-white rounded-2xl shadow-xl border border-slate-200 p-5 animate-[fadeIn_0.2s_ease-out]">
                        <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex gap-3">
                                <img
                                    src={selectedStudent.photo}
                                    alt={selectedStudent.name}
                                    className="w-14 h-14 rounded-full object-cover border border-slate-200"
                                />
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900">
                                        {selectedStudent.name}
                                    </h3>
                                    <p className="text-xs text-slate-500">
                                        {selectedStudent.branch} · Batch {selectedStudent.year} ·{" "}
                                        <span className="font-medium text-sky-600">
                                            {selectedStudent.company} ({selectedStudent.ctcRange})
                                        </span>
                                    </p>
                                    <p className="text-[11px] text-slate-500 mt-1">
                                        Prep Duration: {selectedStudent.prepDuration} ·{" "}
                                        {selectedStudent.difficultyLevel}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedStudent(null)}
                                className="text-slate-400 hover:text-slate-600 text-xl leading-none"
                                aria-label="Close"
                            >
                                ×
                            </button>
                        </div>

                        {selectedStudent.companyLogo && (
                            <div className="mb-3 flex items-center gap-2">
                                <img
                                    src={selectedStudent.companyLogo}
                                    alt={selectedStudent.company}
                                    className="w-8 h-8 object-contain"
                                />
                                <span className="text-[11px] px-2 py-0.5 rounded-full bg-purple-50 text-purple-600 border border-purple-100">
                                    {selectedStudent.tag || "Placement Story"}
                                </span>
                            </div>
                        )}

                        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                            <section>
                                <h4 className="text-sm font-semibold text-slate-900 mb-1">
                                    Guidance & Preparation Story
                                </h4>
                                <p className="text-xs text-slate-600 mb-2">
                                    {selectedStudent.guidance}
                                </p>
                                <p className="text-xs text-slate-600">
                                    {selectedStudent.review}
                                </p>
                            </section>

                            <section>
                                <h4 className="text-sm font-semibold text-slate-900 mb-1">
                                    Strategy (Step-by-Step)
                                </h4>
                                <ul className="text-xs text-slate-600 space-y-1 list-decimal list-inside">
                                    {selectedStudent.strategy?.map((s, idx) => (
                                        <li key={idx}>{s}</li>
                                    ))}
                                </ul>
                            </section>

                            {selectedStudent.tips?.length > 0 && (
                                <section>
                                    <h4 className="text-sm font-semibold text-slate-900 mb-1">
                                        Tips for Juniors
                                    </h4>
                                    <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                                        {selectedStudent.tips.map((t, idx) => (
                                            <li key={idx}>{t}</li>
                                        ))}
                                    </ul>
                                </section>
                            )}
                        </div>

                        <div className="mt-4 flex justify-end gap-2">
                            <button
                                onClick={() => setSelectedStudent(null)}
                                className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
                            >
                                Close
                            </button>
                            <button className="px-3 py-1.5 text-xs rounded-xl bg-sky-500 text-white font-medium hover:bg-sky-600 transition">
                                Save This Strategy (Sample)
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* HIDE SCROLLBAR + HEADING ACCENT */}
            <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in-up { animation: fade-in-up 0.35s ease-out; }
        .fade-in-up-delay-1 { animation: fade-in-up 0.35s ease-out 0.05s both; }
        .fade-in-up-delay-2 { animation: fade-in-up 0.35s ease-out 0.1s both; }
        .fade-in-up-delay-3 { animation: fade-in-up 0.35s ease-out 0.15s both; }

        .heading-accent-blue {
          position: relative;
          display: inline-block;
        }
        .heading-accent-blue::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 80px;
          height: 3px;
          border-radius: 999px;
          background: linear-gradient(90deg, #bae6fd, #38bdf8, #0ea5e9);
          opacity: 0.9;
        }
      `}</style>
        </main>
    );
};

export default PlacementsPage;

