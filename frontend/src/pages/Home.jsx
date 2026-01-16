import { useNavigate } from "react-router-dom";
import {
  FaUserShield,
  FaUserAlt,
  FaClipboard,
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaUsers,
  FaChartLine,
  FaStar,
  FaShieldAlt,
} from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [animatedStats, setAnimatedStats] = useState({
    complaints: 0,
    time: 0,
    satisfaction: 0,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedStats({ complaints: 50000, time: 72, satisfaction: 98 });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const roles = [
    {
      icon: FaUserShield,
      title: "Admin",
      description: "Resolve complaints and manage teams efficiently",
      features: ["Dashboard Analytics", "Team Management", "Priority Handling"],
      color: "blue",
      path: "/dashboard",
    },
    {
      icon: FaUserAlt,
      title: "Citizen",
      description: "Create and track your complaints seamlessly",
      features: ["Easy Reporting", "Real-time Updates", "Photo Upload"],
      color: "emerald",
      path: "/citizenDashboard",
    },
    {
      icon: FaClipboard,
      title: "Chief",
      description: "Monitor analytics and performance metrics",
      features: ["Performance Reports", "City Overview", "Strategic Planning"],
      color: "violet",
      path: "/chiefDashboard",
    },
  ];

  const features = [
    { icon: FaCheckCircle, title: "Quick Resolution", desc: "Fast complaint processing" },
    { icon: FaClock, title: "24/7 Support", desc: "Round-the-clock assistance" },
    { icon: FaUsers, title: "Community Driven", desc: "Powered by citizen engagement" },
    { icon: FaShieldAlt, title: "Secure Platform", desc: "Your data is protected" },
  ];

  const colorClasses = {
    blue: "from-blue-600 to-blue-700",
    emerald: "from-emerald-600 to-emerald-700",
    violet: "from-violet-600 to-violet-700",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Main Content */}
      <main className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        {/* HERO */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
            <FaStar className="text-blue-400 text-sm" />
            <span className="text-blue-300 text-sm font-medium">
              Trusted by 50K+ Citizens
            </span>
          </div>

          <h1 className="text-6xl font-bold text-white mb-6">
            Empower Your
            <span className="block bg-gradient-to-r from-blue-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
              Community
            </span>
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Transform civic engagement with our intelligent complaint management system.
            <span className="text-blue-400 font-semibold">               Your voice matters.</span>
          </p>

          <button
            onClick={() => navigate("/login")}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
          >
            Get Started
            <FaArrowRight />
          </button>
        </div>

        {/* ROLES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.title}
                onClick={() => navigate(role.path)}
                className="cursor-pointer bg-slate-800/40 border border-slate-700 rounded-2xl p-8 hover:-translate-y-2 transition"
              >
                <div
                  className={`w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br ${colorClasses[role.color]} mb-6`}
                >
                  <Icon className="text-white text-2xl" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{role.title}</h3>
                <p className="text-slate-400 mb-4">{role.description}</p>

                <ul className="space-y-2">
                  {role.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-500">
                      <FaCheckCircle className="text-emerald-400 text-xs" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20 text-center">
          <div>
            <FaChartLine className="mx-auto text-blue-400 text-3xl mb-3" />
            <p className="text-5xl font-bold text-white">
              {animatedStats.complaints.toLocaleString()}+
            </p>
            <p className="text-slate-400">Complaints Resolved</p>
          </div>

          <div>
            <FaClock className="mx-auto text-emerald-400 text-3xl mb-3" />
            <p className="text-5xl font-bold text-white">
              {animatedStats.time} hrs
            </p>
            <p className="text-slate-400">Avg Resolution Time</p>
          </div>

          <div>
            <FaStar className="mx-auto text-violet-400 text-3xl mb-3" />
            <p className="text-5xl font-bold text-white">
              {animatedStats.satisfaction}%
            </p>
            <p className="text-slate-400">User Satisfaction</p>
          </div>
        </div>
      </main>
    </div>
  );
}
