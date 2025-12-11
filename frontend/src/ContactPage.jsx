// src/ContactPage.jsx
import React, { useState } from "react";

const ContactPage = () => {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  const creators = [
    {
      name: "Siddu Kuchula",
      role: "Team Lead · Full Stack",
      img: "https://randomuser.me/api/portraits/men/52.jpg",
    },
    {
      name: "Member 2",
      role: "Frontend Developer",
      img: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      name: "Member 3",
      role: "Backend Developer",
      img: "https://randomuser.me/api/portraits/men/41.jpg",
    },
    {
      name: "Member 4",
      role: "UI/UX Designer",
      img: "https://randomuser.me/api/portraits/women/55.jpg",
    },
    {
      name: "Member 5",
      role: "ML / Automation",
      img: "https://randomuser.me/api/portraits/men/33.jpg",
    },
  ];

  const reviews = [
    {
      name: "Aarav Mehta",
      rating: 5,
      text: "Aditya University gave me real confidence with strong projects and placements.",
      role: "B.Tech CSE, 2023",
    },
    {
      name: "Diya Singh",
      rating: 5,
      text: "Modern labs, helpful faculty, and a great learning vibe on campus.",
      role: "Mechanical Engineering, 2024",
    },
    {
      name: "Rohan Verma",
      rating: 4,
      text: "The mix of academics, events and tech culture is really solid.",
      role: "ECE, 2023",
    },
  ];

  const sendToast = (msg, type = "success") => {
    setToastMessage(msg);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name")?.trim();
    const email = formData.get("email")?.trim();
    const message = formData.get("message")?.trim();

    if (!name || !email || !message) {
      sendToast("Please fill in all fields before sending.", "error");
      return;
    }

    sendToast("Message sent successfully! We'll get back to you soon. 😊", "success");
    e.target.reset();
  };

  const renderStars = (n) =>
    [...Array(5)].map((_, i) => (
      <span key={i} className={i < n ? "text-yellow-400" : "text-gray-300"}>
        ★
      </span>
    ));

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[#f6f3ff] via-[#fdfdff] to-[#e0f2fe]">
      <div className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-violet-100/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-16 w-80 h-80 rounded-full bg-sky-100/60 blur-3xl" />

      {/* Main content card */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-3xl bg-white/85 border border-white/70 shadow-[0_18px_60px_rgba(15,23,42,0.06)] backdrop-blur-xl px-4 sm:px-6 lg:px-10 py-10 space-y-12">
          {/* Top Title + Highlight */}
          <div className="relative flex flex-col items-center mb-4 text-center fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-100 bg-sky-50/80 shadow-sm text-[11px] font-medium text-sky-700 mb-4">
              <span>📬</span>
              <span>We love hearing from students & parents</span>
            </div>

            <p className="text-xs uppercase tracking-[0.25em] text-slate-700 mb-2 font-semibold">
              Aditya University
            </p>

            {/* Bigger Contact & About heading + sky blue accent */}
            <h2 className="heading-accent-black text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 tracking-tight text-slate-900">
              Contact & About
            </h2>

            <p className="text-sm md:text-base text-slate-700 max-w-2xl font-medium">
              Reach out for admissions, events, placements, or campus life. Our team will
              guide you to the right place.
            </p>

            {/* little stat chips for premium feel */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px]">
              <span className="px-3 py-1 rounded-full bg-sky-50/80 border border-sky-100 text-sky-700 font-medium">
                🎓 10,000+ students guided
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-50/80 border border-emerald-100 text-emerald-700 font-medium">
                ✅ Trusted by parents & alumni
              </span>
            </div>
          </div>

          {/* ABOUT CARD */}
          <div className="relative fade-in-up-delay-1 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#f7f3ff]/95 via-white/90 to-[#e0f2fe]/80 shadow-sm mb-10 border border-white/60 backdrop-blur-md">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
              <h3 className="heading-accent-blue-sm font-semibold text-xl md:text-2xl text-sky-700 flex items-center gap-2">
                <span className="text-lg">🏫</span>
                <span>About Aditya University</span>
              </h3>
              <span className="inline-flex items-center text-[11px] px-2.5 py-1 rounded-full border border-violet-100/80 bg-white/80 text-sky-700 font-medium">
                Surampalem • Andhra Pradesh
              </span>
            </div>

            <p className="text-sm md:text-base text-slate-800 leading-relaxed font-medium">
              Aditya University (Surampalem, Andhra Pradesh) is known for its strong academic
              foundation, modern infrastructure and an ecosystem that encourages innovation,
              coding culture and real-world projects. Students actively participate in
              hackathons, technical fests, and industry-driven workshops.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-violet-100/70">
              <div className="space-y-1">
                <h4 className="font-semibold text-sm mb-1 text-sky-700 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-sky-600" />
                  <span>Vision</span>
                </h4>
                <p className="text-xs md:text-sm text-slate-800 font-medium">
                  To be a centre of excellence in engineering and technology education,
                  shaping future-ready professionals.
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-sm mb-1 text-sky-700 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-sky-500" />
                  <span>Mission</span>
                </h4>
                <p className="text-xs md:text-sm text-slate-800 font-medium">
                  To blend strong academics with practical learning through labs, projects,
                  research and industry tie-ups.
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-sm mb-1 text-sky-700 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-sky-400" />
                  <span>Highlights</span>
                </h4>
                <ul className="text-xs md:text-sm text-slate-800 list-disc list-inside space-y-1 font-medium">
                  <li>Vibrant campus & events</li>
                  <li>Hackathons & coding culture</li>
                  <li>Strong placement support</li>
                </ul>
              </div>
            </div>
          </div>

          {/* TEAM – horizontal scroll */}
          <section className="relative space-y-4 fade-in-up-delay-2">
            <div className="flex items-center justify-between mb-2 gap-2">
              <div>
                <h3 className="heading-accent-blue-sm font-semibold text-xl md:text-2xl text-sky-700 flex items-center gap-2">
                  <span className="text-lg">👨‍💻</span>
                  <span>Meet Our Team</span>
                </h3>
                <p className="text-xs text-slate-700 mt-1 font-medium">
                  The hackathon squad behind this student portal.
                </p>
              </div>
              <span className="text-[11px] px-3 py-1 rounded-full bg-[#f7f3ff]/90 border border-violet-100/80 text-sky-700 font-medium backdrop-blur-sm">
                Hackathon Squad
              </span>
            </div>

            <div className="relative">
              <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar snap-x snap-mandatory">
                {creators.map((c, i) => (
                  <div
                    key={i}
                    className="min-w-[220px] max-w-xs snap-center p-5 rounded-2xl bg-gradient-to-br from-[#f7f3ff]/95 via-white/95 to-[#e0f2fe]/80 shadow-sm border border-white/70 flex-shrink-0 hover:-translate-y-1 hover:shadow-md transition-transform duration-200 backdrop-blur-md"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-3">
                        <img
                          src={c.img}
                          alt={c.name}
                          className="w-24 h-24 rounded-full object-cover shadow-md border border-violet-100/80"
                        />
                        <span className="absolute -bottom-1 right-0 text-[10px] px-1.5 py-0.5 rounded-full bg-gradient-to-r from-sky-400 to-sky-600 text-white shadow-sm font-semibold">
                          {i === 0 ? "Lead" : "Core"}
                        </span>
                      </div>
                      <h4 className="font-semibold text-sky-700">{c.name}</h4>
                      <p className="text-[13px] text-slate-700 mt-1 font-medium">{c.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT + MAP */}
          <section className="relative grid grid-cols-1 md:grid-cols-2 gap-6 fade-in-up-delay-3">
            {/* Contact Form */}
            <div className="p-6 md:p-7 rounded-2xl bg-gradient-to-br from-[#f7f3ff]/95 via-white/95 to-[#e0f2fe]/85 shadow-sm border border-white/70 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="heading-accent-blue-sm font-semibold text-xl md:text-2xl text-sky-700 flex items-center gap-2">
                  <span className="text-lg">💌</span>
                  <span>Get In Touch</span>
                </h3>
                <span className="text-[11px] text-slate-700 font-medium">
                  Avg reply: 1–2 working days
                </span>
              </div>

              <p className="text-xs md:text-sm text-slate-700 mt-1 font-medium">
                Fill in the details below and we’ll get back to you as soon as possible.
              </p>

              <form className="mt-4 grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800">
                    Full Name
                  </label>
                  <input
                    name="name"
                    placeholder="Enter your full name"
                    className="px-3 py-2 rounded-md bg-white/90 border border-violet-100/80 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-sky-300 focus:border-sky-300 w-full transition-shadow"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800">
                    Email Address
                  </label>
                  <input
                    name="email"
                    placeholder="Enter your email (e.g., you@example.com)"
                    type="email"
                    className="px-3 py-2 rounded-md bg-white/90 border border-violet-100/80 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-sky-300 focus:border-sky-300 w-full transition-shadow"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Write your query or feedback here..."
                    rows="4"
                    className="px-3 py-2 rounded-md bg-white/90 border border-violet-100/80 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-sky-300 focus:border-sky-300 resize-y w-full transition-shadow"
                  />
                </div>
                {/* BUTTON → sky blue gradient */}
                <button
                  type="submit"
                  className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-400 via-sky-500 to-sky-600 text-white text-sm font-semibold shadow-sm hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-transform"
                >
                  <span>Send Message</span>
                  <span className="text-base">➤</span>
                </button>
              </form>
            </div>

            {/* Map Card */}
            <div className="p-6 md:p-7 rounded-2xl bg-gradient-to-br from-[#f7f3ff]/95 via-white/95 to-[#e0f2fe]/85 shadow-sm border border-white/70 backdrop-blur-md">
              <h3 className="heading-accent-blue-sm font-semibold text-xl md:text-2xl text-sky-700 mb-3 flex items-center gap-2">
                <span className="text-lg">📍</span>
                <span>Find Us – Aditya University</span>
              </h3>
              <div className="rounded-xl overflow-hidden shadow-md mb-4 bg-white animate-soft-pop">
                <iframe
                  title="Aditya University Map"
                  width="100%"
                  height="250"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl"
                  src="https://www.google.com/maps?q=Aditya%20University%20Surampalem&output=embed"
                ></iframe>
              </div>

              <div className="space-y-1 text-sm text-slate-800 font-medium">
                <p>Aditya University, Surampalem, East Godavari, Andhra Pradesh 533437</p>
                <p>📞 +91 6305198912</p>
                <p>✉️ info@adityauniversity.edu</p>
                <p>🕐 Mon – Sat: 9:00 AM – 5:00 PM</p>
              </div>
            </div>
          </section>

          {/* REVIEWS */}
          <section className="relative mb-2 fade-in-up-delay-4">
            <div className="flex items-center justify-between mb-4 gap-2">
              <div>
                <h3 className="heading-accent-blue-sm font-semibold text-xl md:text-2xl text-sky-700 flex items-center gap-2">
                  <span className="text-lg">⭐</span>
                  <span>What Our Students Say</span>
                </h3>
                <p className="text-xs text-slate-700 mt-1 font-medium">
                  Feedback from students who experienced the campus.
                </p>
              </div>
              <span className="text-[11px] px-3 py-1 rounded-full bg-emerald-50/90 border border-emerald-100 text-emerald-700 font-medium">
                Student Voices
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-gradient-to-br from-[#f7f3ff]/95 via-white/95 to-[#e0f2fe]/85 shadow-sm border border-white/70 hover:-translate-y-1 hover:shadow-md transition-transform backdrop-blur-md"
                >
                  <div className="mb-2 text-lg flex items-center justify-between">
                    <span>{renderStars(r.rating)}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/85 text-sky-700 border border-violet-100/80 font-medium">
                      Verified
                    </span>
                  </div>
                  <p className="text-sm italic text-slate-800 mb-4 leading-relaxed font-medium">
                    “{r.text}”
                  </p>
                  <p className="font-semibold text-sky-700">{r.name}</p>
                  <p className="text-xs text-slate-700 font-medium">{r.role}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Toast */}
      {showToast && (
        <div
          className="fixed top-5 right-5 z-50 px-6 py-3 rounded-lg shadow-xl text-sm font-semibold toast-pop"
          style={{
            backgroundColor: toastType === "success" ? "#22c55e" : "#f97373",
            color: "white",
          }}
        >
          {toastMessage}
        </div>
      )}

      {/* Extra styles */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in-up { animation: fade-in-up 0.45s ease-out; }
        .fade-in-up-delay-1 { animation: fade-in-up 0.45s ease-out 0.05s both; }
        .fade-in-up-delay-2 { animation: fade-in-up 0.45s ease-out 0.1s both; }
        .fade-in-up-delay-3 { animation: fade-in-up 0.45s ease-out 0.15s both; }
        .fade-in-up-delay-4 { animation: fade-in-up 0.45s ease-out 0.2s both; }

        @keyframes toast-pop {
          0% { opacity: 0; transform: translateX(40px) scale(0.95); }
          30% { opacity: 1; transform: translateX(0) scale(1); }
          100% { opacity: 1; transform: translateX(0) scale(1); }
        }
        .toast-pop { animation: toast-pop 0.25s ease-out; }

        @keyframes soft-pop {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-soft-pop { animation: soft-pop 0.4s ease-out; }

        /* Heading accents */
        .heading-accent-blue,
        .heading-accent-blue-sm,
        .heading-accent-black {
          position: relative;
          display: inline-block;
        }
        .heading-accent-blue::after,
        .heading-accent-blue-sm::after,
        .heading-accent-black::after {
          content: "";
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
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

export default ContactPage;
