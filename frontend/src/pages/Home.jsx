import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  FaCamera,
  FaUpload,
  FaChartBar,
  FaBell,
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaUsers,
  FaChartLine,
  FaStar,
  FaClipboardList,
  FaShieldAlt,
  FaMobileAlt,
  FaMapMarkedAlt,
  FaRocket,
  FaHeart,
} from "react-icons/fa";

export default function Home() {
  const navigate = useNavigate();

  const [impactStats, setImpactStats] = useState({
    total: 0,
    resolved: 0,
    active: 0,
    citizens: 0,
  });
  const [activeCard, setActiveCard] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
        const res = await fetch(`${API}/api/v1/complaints/stats/public`);
        const data = await res.json();
        
        if (data.success && data.stats) {
          setImpactStats(data.stats);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setStatsLoading(false);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-24">

        {/* HERO */}
        <br /><br /><br /><br /><br />
        <div className="text-center mb-32 perspective-1000">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-8 hover:scale-110 hover:bg-blue-500/20 transition-all duration-500 animate-float">
            <FaStar className="text-blue-400 text-sm animate-spin-slow" />
            <span className="text-blue-300 text-sm font-medium">
              Trusted by Citizens
            </span>
          </div>

          <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-8 leading-tight transform-gpu hover:scale-105 transition-transform duration-700">
            Empower Your
            <span className="block bg-gradient-to-r from-blue-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent animate-gradient hover:scale-110 transition-transform duration-500 inline-block">
              Community
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed hover:text-white transition-colors duration-500">
            A smarter way to report, track, and resolve civic issues.
            <br />
            <span className="text-blue-400 font-semibold hover:text-blue-300 transition-colors">
              YOUR VOICE MATTERS !
            </span>
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button
              onClick={() => navigate("/login")}
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white px-8 py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-110 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <FaCamera className="relative z-10 group-hover:rotate-12 transition-transform duration-300" />
              <span className="relative z-10">File a Complaint</span>
              <FaArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
            </button>

            <button
              onClick={() => navigate("/track")}
              className="group inline-flex items-center gap-3 border-2 border-blue-400/40 text-blue-300 px-8 py-4 rounded-xl font-semibold hover:bg-blue-500/20 hover:border-blue-400 hover:scale-110 hover:-translate-y-2 transition-all duration-500 whitespace-nowrap relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10">Track Status</span>
            </button>
          </div>
        </div><br /><br /><br />

        {/* REPORT ISSUE */}
        <div className="flex justify-center mb-32 perspective-2000">
          <div className="group w-full max-w-4xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-blue-500/40 rounded-3xl shadow-2xl hover:shadow-blue-500/70 px-10 py-16 text-center transform hover:scale-105 hover:-translate-y-4 transition-all duration-700 preserve-3d relative overflow-hidden">
            {/* Animated background particles */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl animate-pulse" />
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-violet-500/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}} />
            </div>

            <div className="relative z-10">
              <div className="mx-auto mb-8 w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-2xl animate-float transform group-hover:rotate-[360deg] group-hover:scale-125 transition-all duration-700">
                <FaCamera className="text-3xl text-white" />
              </div>

              <h2 className="text-4xl font-bold text-white mb-4 transform group-hover:scale-110 group-hover:text-blue-400 transition-all duration-500">
                Report an Issue
              </h2>

              <p className="text-gray-400 max-w-xl mx-auto mb-10 group-hover:text-gray-300 transition-colors duration-300">
                Raise civic issues in seconds with photos, location,
                and real-time updates.
              </p>

              <button
                onClick={() => navigate("/login")}
                className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white px-10 py-4 rounded-full font-semibold shadow-2xl hover:scale-125 hover:shadow-blue-500/50 hover:rotate-2 transition-all duration-500 relative overflow-hidden group/btn"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-blue-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10">Submit Complaint</span>
                <FaArrowRight className="relative z-10 group-hover/btn:translate-x-2 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        {/* WHY CHOOSE */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Why Choose Our Platform
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mb-6" />
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Designed for{" "}
            <span className="text-blue-400 font-semibold">transparency</span>,{" "}
            <span className="text-violet-400 font-semibold">speed</span>, and{" "}
            <span className="text-emerald-400 font-semibold">trust</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
          <Feature
            icon={FaUpload}
            title="Easy Submission"
            desc="Submit complaints with photos and location in seconds."
            active={activeCard === "submission"}
            onClick={() => setActiveCard("submission")}
            gradient="from-blue-500 to-cyan-500"
          />
          <Feature
            icon={FaClock}
            title="Real-time Tracking"
            desc="Track complaint progress at every stage."
            active={activeCard === "tracking"}
            onClick={() => setActiveCard("tracking")}
            gradient="from-violet-500 to-purple-500"
          />
          <Feature
            icon={FaChartBar}
            title="Department Analytics"
            desc="Insights that help departments improve services."
            active={activeCard === "analytics"}
            onClick={() => setActiveCard("analytics")}
            gradient="from-emerald-500 to-teal-500"
          />
          <Feature
            icon={FaBell}
            title="Smart Notifications"
            desc="Instant alerts via email and app notifications."
            active={activeCard === "notifications"}
            onClick={() => setActiveCard("notifications")}
            gradient="from-orange-500 to-red-500"
          />
        </div>

        {/* Additional Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 perspective-1000">
          <Feature
            icon={FaShieldAlt}
            title="Secure & Private"
            desc="Your data is encrypted and protected with industry-standard security."
            active={activeCard === "security"}
            onClick={() => setActiveCard("security")}
            gradient="from-indigo-500 to-blue-500"
          />
          <Feature
            icon={FaMobileAlt}
            title="Mobile Friendly"
            desc="Access from anywhere, anytime on any device seamlessly."
            active={activeCard === "mobile"}
            onClick={() => setActiveCard("mobile")}
            gradient="from-pink-500 to-rose-500"
          />
          <Feature
            icon={FaMapMarkedAlt}
            title="Location Based"
            desc="Auto-detect location and route to the right department instantly."
            active={activeCard === "location"}
            onClick={() => setActiveCard("location")}
            gradient="from-amber-500 to-yellow-500"
          />
        </div>

        {/* IMPACT */}
        <section className="py-32">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Impact in Numbers
            </h2>
            <div className="w-24 h-1 mx-auto bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mb-6" />
            <p className="text-lg md:text-xl text-slate-300">
              Real results from real communities
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
            <ImpactCard icon={FaClipboardList} value={impactStats.total} label="Total Complaints" loading={statsLoading} gradient="from-blue-500 to-cyan-500" />
            <ImpactCard icon={FaCheckCircle} value={impactStats.resolved} label="Resolved Issues" loading={statsLoading} gradient="from-emerald-500 to-teal-500" />
            <ImpactCard icon={FaChartLine} value={impactStats.active} label="Active Cases" loading={statsLoading} gradient="from-violet-500 to-purple-500" />
            <ImpactCard icon={FaUsers} value={impactStats.citizens} label="Citizens Served" loading={statsLoading} gradient="from-orange-500 to-red-500" />
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Trusted by Communities
            </h2>
            <div className="w-24 h-1 mx-auto bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mb-6" />
            <p className="text-lg md:text-xl text-slate-300">
              See what citizens are saying about us
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-1000">
            <TestimonialCard
              quote="This platform made it so easy to report a pothole. It was fixed within 3 days!"
              author="Sarah M."
              role="Citizen"
            />
            <TestimonialCard
              quote="Finally, a transparent system where I can track my complaint status in real-time."
              author="John D."
              role="Community Member"
            />
            <TestimonialCard
              quote="The analytics dashboard helps us prioritize and resolve issues faster than ever."
              author="Chief Officer"
              role="Department Head"
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 p-12 md:p-16 text-center shadow-2xl">
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative z-10">
              <FaRocket className="text-6xl text-white mx-auto mb-6 animate-bounce" />
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                Ready to Make a Difference?
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
                Join thousands of citizens making their communities better, one complaint at a time.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <button
                  onClick={() => navigate("/register")}
                  className="inline-flex items-center gap-3 bg-white text-violet-600 px-10 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition"
                >
                  <FaHeart />
                  Get Started Free
                  <FaArrowRight />
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="inline-flex items-center gap-3 border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/* COMPONENTS */

function Feature({ icon: Icon, title, desc, active, onClick, gradient }) {
  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer rounded-2xl p-8 transition-all duration-700 relative overflow-hidden transform-gpu preserve-3d
        ${active
          ? "bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-blue-500 scale-110 shadow-2xl shadow-blue-500/70 -rotate-y-12"
          : "bg-gradient-to-br from-slate-800/90 to-slate-900/90 border border-blue-500/20 shadow-lg hover:-translate-y-6 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-110 hover:rotate-y-6"
        }`}
    >
      {/* Animated gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-30 transition-opacity duration-700`} />
      
      <div className="relative z-10">
        <div className={`w-16 h-16 flex items-center justify-center rounded-2xl
                        bg-gradient-to-br ${gradient} mb-6 shadow-2xl
                        group-hover:scale-125 group-hover:rotate-[360deg] transition-all duration-700 animate-float`}>
          <Icon className="text-white text-2xl" />
        </div>
        <h3 className={`text-xl font-bold mb-3 transition-all duration-500 ${active ? 'text-blue-400 scale-110' : 'text-white group-hover:text-blue-400 group-hover:scale-105'}`}>{title}</h3>
        <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors">{desc}</p>
        
        {/* Decorative corners */}
        <div className={`absolute top-4 right-4 w-3 h-3 rounded-full bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-all duration-500 animate-pulse`} />
        <div className={`absolute bottom-4 left-4 w-2 h-2 rounded-full bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse`} />
      </div>
    </div>
  );
}

function ImpactCard({ icon: Icon, value, label, loading, gradient }) {
  return (
    <div className="group relative rounded-3xl p-10 shadow-xl text-center
                    hover:-translate-y-6 hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-700 overflow-hidden transform-gpu preserve-3d
                    bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm border border-white/10 hover:scale-110 hover:rotate-y-6">
      {/* Animated background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-30 transition-opacity duration-700`} />
      
      <div className="relative z-10">
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} mb-6 shadow-2xl group-hover:scale-125 group-hover:rotate-[360deg] transition-all duration-700 animate-float`}>
          <Icon className="text-4xl text-white" />
        </div>
        <p className={`text-5xl font-extrabold bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-3 group-hover:scale-125 transition-transform duration-700`}>
          {loading ? (
            <span className="inline-block animate-pulse">—</span>
          ) : (
            <span className="inline-block">{value.toLocaleString()}</span>
          )}
        </p>
        <p className="text-slate-300 font-semibold tracking-wide uppercase text-sm group-hover:text-white transition-colors">
          {label}
        </p>
      </div>
      
      {/* Decorative elements */}
      <div className={`absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br ${gradient} opacity-10 rounded-full group-hover:scale-[2] transition-transform duration-1000`} />
      <div className={`absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-br ${gradient} opacity-10 rounded-full group-hover:scale-[2] transition-transform duration-1000`} />
    </div>
  );
}

function TestimonialCard({ quote, author, role }) {
  return (
    <div className="group relative bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-500/30 rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:shadow-blue-500/70 hover:-translate-y-4 hover:scale-110 hover:rotate-2 transition-all duration-700 transform-gpu preserve-3d">
      <div className="absolute top-6 left-6 text-6xl text-blue-500/20 font-serif group-hover:text-blue-500/50 group-hover:scale-125 transition-all duration-500">"
      </div>
      <div className="relative z-10">
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-yellow-400 text-sm animate-pulse group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" style={{animationDelay: `${i * 100}ms`}} />
          ))}
        </div>
        <p className="text-gray-300 italic mb-6 leading-relaxed group-hover:text-white transition-colors">
          {quote}
        </p>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-125 group-hover:rotate-[360deg] transition-all duration-700">
            {author.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-white group-hover:text-blue-400 transition-colors">{author}</p>
            <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">{role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
