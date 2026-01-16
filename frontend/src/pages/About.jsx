import { FaGithub, FaLinkedin, FaEnvelope, FaUsers, FaRocket, FaShieldAlt, FaChartLine } from "react-icons/fa";

const team = [
  {
    name: "Jay Joshi",
    role: "Project Lead",
    email: "jayjoshi9923@gmail.com",
    github: "https://github.com/JayJoshi9923",
    linkedin: "https://www.linkedin.com/in/jay-joshi-ba778325b/",
    photo: "JayPhoto.jpg",
  },
  {
    name: "Vedant Dhepe",
    role: "Full Stack Developer",
    email: "vedantdhepe101@gmail.com",
    github: "https://github.com/VedantDhepe",
    linkedin: "https://linkedin.com/in/VedantDhepe",
    photo: "VedantPhoto.jpg",
  },
  {
    name: "Madhura Bathe",
    role: "AI/ML Engineer",
    email: "member5@email.com",
    github: "https://github.com/member5",
    linkedin: "https://linkedin.com/in/member5",
    photo: "https://avatars.githubusercontent.com/u/91714690?v=4",
  },
  {
    name: "Nishant Bayaskar",
    role: "ML/DA Engineer",
    email: "bayaskarnishant6@gmail.com",
    github: "https://github.com/alpha31032005",
    linkedin: "https://linkedin.com/in/nishant-bayaskar-ba1323262",
    photo: "NishantPhoto.jpg",
  },
  {
    name: "Bhumika Thakare",
    role: "Frontend Developer",
    email: "bhumikathakare@gmail.com",
    github: "https://github.com/member4",
    linkedin: "https://linkedin.com/in/member4",
    photo: "https://avatars.githubusercontent.com/u/91714690?v=4",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-violet-600/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/30 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent mb-6 animate-pulse">
            About GrievX
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A smart civic complaint management platform built to empower citizens and authorities with fast, transparent, and data-driven issue resolution.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          <div className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-blue-500/30 p-8 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-violet-500 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
              <FaUsers className="text-2xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">For Citizens</h3>
            <p className="text-gray-400 leading-relaxed">Instantly report civic issues and get real-time updates. Your complaint reaches the right authority, and you can track progress at every stage.</p>
          </div>
          
          <div className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-emerald-500/30 p-8 hover:shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
              <FaShieldAlt className="text-2xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">For Admins</h3>
            <p className="text-gray-400 leading-relaxed">Centralized dashboard to resolve cases, prioritize tasks, and communicate with citizens—making municipality processes fast and fair.</p>
          </div>
          
          <div className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-violet-500/30 p-8 hover:shadow-2xl hover:shadow-violet-500/50 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
              <FaChartLine className="text-2xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">For Supervisors</h3>
            <p className="text-gray-400 leading-relaxed">Monitor complaint volumes, overdue cases, and team performance. Ensure high-impact problems are resolved efficiently.</p>
          </div>
          
          <div className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-amber-500/30 p-8 hover:shadow-2xl hover:shadow-amber-500/50 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
              <FaRocket className="text-2xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Built for Impact</h3>
            <p className="text-gray-400 leading-relaxed">Detailed area support with every district & taluka covered. Simple forms, mobile-ready design, clear language for everyone.</p>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-400 text-lg">The brilliant minds behind GrievX</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-blue-500/30 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300">
                <div className="relative overflow-hidden h-64">
                  <img
                    src={member.photo || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-blue-400 font-semibold text-sm mb-4">{member.role}</p>
                  <div className="flex gap-3">
                    <a href={`mailto:${member.email}`} className="p-3 bg-slate-700 hover:bg-blue-600 text-gray-300 hover:text-white rounded-xl transition-all hover:scale-110">
                      <FaEnvelope className="text-lg" />
                    </a>
                    <a href={member.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-700 hover:bg-gray-800 text-gray-300 hover:text-white rounded-xl transition-all hover:scale-110">
                      <FaGithub className="text-lg" />
                    </a>
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-700 hover:bg-blue-600 text-gray-300 hover:text-white rounded-xl transition-all hover:scale-110">
                      <FaLinkedin className="text-lg" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}