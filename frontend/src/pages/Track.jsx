import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { 
  FaSearch, 
  FaFileAlt, 
  FaCheckCircle, 
  FaClock, 
  FaExclamationCircle,
  FaChartLine,
  FaQuestionCircle,
  FaBell,
  FaMapMarkerAlt,
  FaHistory,
  FaRocket
} from "react-icons/fa";

export default function Track() {
  const navigate = useNavigate();
  const [complaintId, setComplaintId] = useState("");

  const handleTrack = () => {
    if (!complaintId.trim()) return;
    alert(`Tracking complaint ID: ${complaintId}`);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-24 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-24 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-20">

        {/* TITLE */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
            <FaChartLine className="text-blue-400 text-sm" />
            <span className="text-blue-300 text-sm font-medium">
              Real-time Tracking
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
            Track Your Complaint
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Enter your complaint ID to check the current status and progress timeline
          </p>
        </div>

        {/* SEARCH BOX */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-500/30 rounded-2xl shadow-2xl p-8 mb-12 hover:shadow-blue-500/50 transition-all duration-300">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex items-center gap-3 w-full border-2 border-blue-500/30 focus-within:border-blue-500 rounded-xl px-5 py-4 transition-colors bg-slate-900/50">
              <FaSearch className="text-blue-400 text-lg" />
              <input
                type="text"
                placeholder="Enter Complaint ID (e.g. abc123...)"
                className="w-full outline-none text-white text-lg bg-transparent placeholder-gray-400"
                value={complaintId}
                onChange={(e) => setComplaintId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
              />
            </div>

            <button
              onClick={handleTrack}
              className="w-full sm:w-auto px-10 py-4 rounded-xl
                         bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold
                         hover:scale-105 transition-transform shadow-lg
                         whitespace-nowrap"
            >
              Track Status
            </button>
          </div>
        </div>

        {/* QUICK STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <StatCard 
            icon={FaCheckCircle}
            label="Avg. Resolution Time"
            value="3-5 Days"
            gradient="from-emerald-500 to-teal-500"
          />
          <StatCard 
            icon={FaClock}
            label="Active Complaints"
            value="1,234"
            gradient="from-blue-500 to-cyan-500"
          />
          <StatCard 
            icon={FaChartLine}
            label="Success Rate"
            value="94%"
            gradient="from-violet-500 to-purple-500"
          />
        </div>

        {/* STATUS TIMELINE PREVIEW */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-500/30 rounded-3xl shadow-2xl p-8 md:p-12 mb-12">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 mb-4 shadow-lg">
              <FaHistory className="text-3xl text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">
              Track Every Step
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Monitor your complaint journey from submission to resolution with our detailed timeline
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <TimelineStep 
              icon={FaFileAlt}
              title="Complaint Submitted"
              desc="Your complaint has been received and assigned a unique ID"
              status="completed"
              gradient="from-blue-500 to-cyan-500"
            />
            <TimelineStep 
              icon={FaExclamationCircle}
              title="Under Review"
              desc="Department is reviewing your complaint details"
              status="active"
              gradient="from-violet-500 to-purple-500"
            />
            <TimelineStep 
              icon={FaClock}
              title="In Progress"
              desc="Action is being taken to resolve the issue"
              status="pending"
              gradient="from-orange-500 to-red-500"
            />
            <TimelineStep 
              icon={FaCheckCircle}
              title="Resolved"
              desc="Issue has been successfully resolved"
              status="pending"
              gradient="from-emerald-500 to-teal-500"
              isLast
            />
          </div>
        </div>

        {/* HOW TO TRACK CARD */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-500/30 rounded-3xl shadow-2xl px-8 py-14 text-center mb-12">
          <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500
                          flex items-center justify-center shadow-lg">
            <FaFileAlt className="text-3xl text-white" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            How to Track Your Complaint
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
            <StepCard 
              number="1"
              title="Get Your ID"
              desc="Receive a unique Complaint ID after submission"
              icon={FaFileAlt}
            />
            <StepCard 
              number="2"
              title="Enter ID"
              desc="Input your ID in the search box above"
              icon={FaSearch}
            />
            <StepCard 
              number="3"
              title="View Progress"
              desc="See real-time status updates and timeline"
              icon={FaChartLine}
            />
            <StepCard 
              number="4"
              title="Get Notified"
              desc="Receive email alerts on status changes"
              icon={FaBell}
            />
          </div>

          <button
            onClick={() => navigate("/login")}
            className="inline-flex items-center justify-center gap-3
                       px-10 py-4 rounded-full bg-gradient-to-r from-blue-600 to-violet-600
                       text-white font-bold hover:scale-105 transition-transform shadow-xl"
          >
            <FaRocket />
            File a New Complaint
          </button>
        </div>

      </main>
    </div>
  );
}

/* COMPONENTS */

function StatCard({ icon: Icon, label, value, gradient }) {
  return (
    <div className="group relative bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-500/30 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:shadow-blue-500/50 hover:-translate-y-2 transition-all duration-300 overflow-hidden">
      <div className="relative z-10 flex items-center gap-4">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
          <Icon className="text-2xl text-white" />
        </div>
        <div>
          <p className="text-sm text-gray-400 font-medium">{label}</p>
          <p className="text-2xl font-bold text-white">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

function TimelineStep({ icon: Icon, title, desc, status, gradient, isLast }) {
  return (
    <div className="relative flex gap-6 pb-8">
      {!isLast && (
        <div className={`absolute left-6 top-14 w-0.5 h-full ${
          status === 'completed' ? 'bg-gradient-to-b ' + gradient : 'bg-slate-700'
        }`} />
      )}
      
      <div className={`relative z-10 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${
        status === 'completed' ? `bg-gradient-to-br ${gradient}` :
        status === 'active' ? `bg-gradient-to-br ${gradient} animate-pulse` :
        'bg-slate-700'
      }`}>
        <Icon className={`text-xl ${status === 'pending' ? 'text-slate-400' : 'text-white'}`} />
      </div>
      
      <div className="flex-1 pt-1">
        <h3 className={`text-lg font-bold mb-1 ${
          status === 'pending' ? 'text-slate-500' : 'text-white'
        }`}>
          {title}
        </h3>
        <p className={`text-sm ${status === 'pending' ? 'text-slate-500' : 'text-gray-400'}`}>
          {desc}
        </p>
      </div>
    </div>
  );
}

function StepCard({ number, title, desc, icon: Icon }) {
  return (
    <div className="group relative bg-slate-900/50 border border-blue-500/20 rounded-2xl p-6 shadow-lg hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-1 transition-all duration-300 text-left">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform">
          {number}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Icon className="text-blue-400" />
            <h3 className="font-bold text-white">{title}</h3>
          </div>
          <p className="text-sm text-gray-400">{desc}</p>
        </div>
      </div>
    </div>
  );
}

