import React from "react";
import {
  ArrowUpRight,
  Heart,
  Brain,
  Sparkles,
  ArrowRight,
  Activity,
  Smile,
} from "lucide-react";

const HomePage = () => {
  const services = [
    {
      icon: <Brain size={22} />,
      title: "Individual Therapy",
      desc: "Deeply personal one-on-one digital or offline sessions focused on managing anxiety, navigating trauma, and self-discovery.",
    },
    {
      icon: <Heart size={22} />,
      title: "Couples Consultation",
      desc: "Constructive communication paths designed to bridge internal structural gaps, heal mutual conflicts, and re-establish profound intimacy.",
      featured: true,
    },
    {
      icon: <Sparkles size={22} />,
      title: "Mindfulness Workshops",
      desc: "Group-driven dynamic frameworks and stress reduction routines built for modern fast-paced professionals.",
    },
    {
      icon: <Activity size={22} />,
      title: "Cognitive Behavioral",
      desc: "Goal-oriented therapeutic treatments taking a practical approach to problem-solving and changing patterns of thinking.",
    },
    {
      icon: <Smile size={22} />,
      title: "Child & Adolescent Support",
      desc: "Nurturing spaces specifically engineered to help younger minds navigate developmental challenges, school stress, and social identity.",
    },
  ];

  // Duplicate items to ensure a seamless infinite track loop
  const marqueeItems = [...services, ...services];

  return (
    <div className="bg-[#0f1115] min-h-screen w-full overflow-x-hidden select-none">
      {/* 💡 INJECTING MARQUEE CSS DIRECTLY - Fixes config synchronization bugs */}
      <style>{`
        @keyframes customMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .runway-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: customMarquee 30s linear infinite;
        }
        .runway-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* SECTION 1: HERO CONTAINER */}
      <div
        className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex flex-col font-sans text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(15, 17, 21, 1)), url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')`,
        }}
      >
        {/* Navbar */}
        <nav className="w-full max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between backdrop-blur-[2px]">
          <div className="text-2xl font-serif tracking-wide cursor-pointer opacity-90">
            Bloom
          </div>
          <div className="hidden md:flex items-center space-x-8 text-[15px] font-medium tracking-wide text-white/90">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <div className="cursor-pointer hover:text-white transition-colors">
              Resources
            </div>
            <div className="cursor-pointer hover:text-white transition-colors">
              About us
            </div>
            <div className="cursor-pointer hover:text-white transition-colors">
              FAQ
            </div>
            <div className="cursor-pointer hover:text-white transition-colors">
              Contacts
            </div>
          </div>
          <div>
            <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-full text-sm font-medium tracking-wide backdrop-blur-md transition-all">
              Book Consultation
            </button>
          </div>
        </nav>

        {/* Hero Body */}
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto -mt-16">
          <h1 className="text-4xl sm:text-6xl md:text-[72px] font-normal tracking-tight leading-[1.1] mb-6">
            Grow through <br className="hidden sm:inline" /> what you go through
          </h1>
          <p className="text-white/80 text-base sm:text-lg max-w-xl leading-relaxed mb-8 font-light">
            A modern mental health clinic that focuses on helping individuals
            grow, heal, and thrive emotionally.
          </p>
          <a
            href="#services"
            className="group flex items-center gap-3 bg-white text-gray-900 pl-2 pr-6 py-2 rounded-full font-medium shadow-lg hover:bg-gray-50 transition-all transform hover:-translate-y-0.5"
          >
            <span className="w-10 h-10 rounded-full bg-[#b8d94b] flex items-center justify-center text-gray-900 group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight size={18} strokeWidth={2.5} />
            </span>
            <span className="text-[15px] font-semibold text-gray-800">
              Explore Services
            </span>
          </a>
        </main>
      </div>

      {/* SECTION 2: MARQUEE COMPONENT */}
      <section
        id="services"
        className="w-full py-24 text-white overflow-hidden"
      >
        {/* Section Header */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/15 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-widest text-[#b8d94b] mb-4">
            <Sparkles size={12} /> Our Programs
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-tight leading-tight max-w-xl">
            Tailored support for your inner peace
          </h2>
        </div>

        {/* Masked Window Track */}
        <div className="relative w-full overflow-hidden">
          {/* Moving runway using internal custom styles */}
          <div className="runway-track py-4 px-3">
            {marqueeItems.map((item, idx) => (
              <div
                key={idx}
                className={`flex-none w-[300px] sm:w-[360px] group relative rounded-3xl p-8 flex flex-col justify-between min-h-[320px] transition-all duration-300 border ${
                  item.featured
                    ? "bg-white/[0.06] border-white/20 shadow-xl"
                    : "bg-white/[0.02] border-white/10 hover:bg-white/[0.05]"
                }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-[#b8d94b] mb-6 border border-white/10 group-hover:bg-[#b8d94b] group-hover:text-black transition-all duration-300">
                    {item.icon}
                  </div>

                  <h3 className="text-xl font-medium mb-3 tracking-wide whitespace-normal">
                    {item.title}
                  </h3>

                  <p className="text-white/60 text-sm font-light leading-relaxed whitespace-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#b8d94b] font-medium pt-6 cursor-pointer opacity-80 group-hover:opacity-100 transition-opacity">
                  Learn more{" "}
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics Footer */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mt-16 bg-white/[0.02] border border-white/5 rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-normal text-[#b8d94b] mb-1">
                10k+
              </div>
              <div className="text-xs text-white/50 uppercase tracking-wider font-light">
                Happy Minds
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-normal text-[#b8d94b] mb-1">
                4.9★
              </div>
              <div className="text-xs text-white/50 uppercase tracking-wider font-light">
                Clinic Rating
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-normal text-[#b8d94b] mb-1">
                25+
              </div>
              <div className="text-xs text-white/50 uppercase tracking-wider font-light">
                Expert Doctors
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-normal text-[#b8d94b] mb-1">
                100%
              </div>
              <div className="text-xs text-white/50 uppercase tracking-wider font-light">
                Confidential
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
