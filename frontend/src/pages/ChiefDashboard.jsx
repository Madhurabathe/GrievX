import { useState, useEffect } from "react";
import { FaCheckCircle, FaExclamationCircle, FaClock, FaTachometerAlt, FaBuilding, FaChartBar, FaBars, FaTimes, FaClipboardList, FaExclamationTriangle, FaStar, FaEnvelope, FaReply, FaDownload, FaComments } from "react-icons/fa";
import ChatModal from "../components/ChatModal";

const CROSS_LIMIT_DAYS = 7;

function getDaysAgo(ts) {
  return Math.floor((Date.now() - ts) / (24 * 60 * 60 * 1000));
}

export default function ChiefDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterTab, setFilterTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedComplaintId, setSelectedComplaintId] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
        const res = await fetch(`${API}/api/v1/complaints`, { credentials: 'include' });
        if (!res.ok) return;
        const data = await res.json();
        setComplaints((data.complaints || []).map(c => ({
          id: c._id,
          complaintId: c.complaintId,
          title: c.title,
          department: c.category,
          createdAt: new Date(c.createdAt).getTime(),
          updatedAt: c.updatedAt ? new Date(c.updatedAt).getTime() : null,
          status: c.status,
          rating: c.rating || null,
          message: c.message || null,
        })));
      } catch (err) {
        console.error('Failed to fetch complaints', err);
      }
    })();
  }, []);

  function handleResolve(id) {
    (async () => {
      try {
        const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
        const res = await fetch(`${API}/api/v1/complaints/${id}/status`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ status: 'Resolved' })
        });
        if (!res.ok) {
          console.error('Failed to update status');
          return;
        }
        const data = await res.json();
        setComplaints(complaints.map(c => c.id === id ? { ...c, status: data.complaint.status } : c));
      } catch (err) {
        console.error(err);
      }
    })();
  }

  const total = complaints.length;
  const resolved = complaints.filter(c => c.status === "Resolved").length;
  const pending = complaints.filter(c => c.status === "Pending").length;
  const escalated = complaints.filter(c => c.status === "In Progress").length;
  const crossed = complaints.filter(
    c => c.status !== "Resolved" && getDaysAgo(c.createdAt) > CROSS_LIMIT_DAYS
  ).length;

  // Department-wise data
  const departments = [
    { name: 'Sewage', key: 'Sewage', color: 'from-blue-500 to-cyan-500', bgColor: 'from-blue-50 to-cyan-50', borderColor: 'border-blue-200' },
    { name: 'Electricity', key: 'Electricity', color: 'from-yellow-500 to-amber-500', bgColor: 'from-yellow-50 to-amber-50', borderColor: 'border-yellow-200' },
    { name: 'Road & Transport', key: 'Road & Transport', color: 'from-slate-500 to-gray-500', bgColor: 'from-slate-50 to-gray-50', borderColor: 'border-slate-200' },
    { name: 'Disaster', key: 'Disaster', color: 'from-red-500 to-orange-500', bgColor: 'from-red-50 to-orange-50', borderColor: 'border-red-200' },
    { name: 'Miscellaneous', key: 'Miscellaneous', color: 'from-violet-500 to-purple-500', bgColor: 'from-violet-50 to-purple-50', borderColor: 'border-violet-200' },
  ];

  const departmentData = departments.map(dept => ({
    ...dept,
    count: complaints.filter(c => c.department === dept.key).length
  }));

  const totalDeptComplaints = departmentData.reduce((sum, d) => sum + d.count, 0);
  const departmentPercentages = departmentData.map(d => ({
    ...d,
    percentage: totalDeptComplaints > 0 ? Math.round((d.count / totalDeptComplaints) * 100) : 0
  }));

  // Daily complaints data (last 7 days)
  const getDailyData = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = new Date();
    const dailyData = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dayName = days[date.getDay()];
      const count = complaints.filter(c => {
        const complaintDate = new Date(c.createdAt);
        return complaintDate.toDateString() === date.toDateString();
      }).length;
      dailyData.push({ day: dayName, count });
    }
    return dailyData;
  };

  const dailyData = getDailyData();

  const downloadReport = () => {
    const csvContent = [
      ['C_ID', 'Department', 'Raised Date', 'Resolved Date', 'Rating', 'Status'],
      ...finalFilteredComplaints.map(c => [
        c.complaintId || c.id.substring(0, 8),
        c.department || 'N/A',
        formatDate(c.createdAt),
        c.status === 'Resolved' ? formatDate(c.updatedAt) : 'N/A',
        c.rating || 'N/A',
        c.status
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `complaints-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const downloadAnalyticsReport = () => {
    const reportData = [
      ['GrievX Analytics Report'],
      [`Generated on: ${new Date().toLocaleString()}`],
      [''],
      ['Overall Statistics'],
      ['Total Complaints', total],
      ['Resolved', resolved],
      ['Pending', pending],
      ['Escalated', escalated],
      ['Resolution Rate', `${total > 0 ? Math.round((resolved / total) * 100) : 0}%`],
      [''],
      ['Department-wise Distribution'],
      ['Department', 'Count', 'Percentage', 'Resolved', 'Pending'],
      ...departmentData.map(d => {
        const deptResolved = complaints.filter(c => c.department === d.key && c.status === 'Resolved').length;
        const deptPending = complaints.filter(c => c.department === d.key && c.status === 'Pending').length;
        return [d.name, d.count, `${departmentPercentages.find(dp => dp.key === d.key)?.percentage || 0}%`, deptResolved, deptPending];
      }),
      [''],
      ['Daily Complaints (Last 7 Days)'],
      ['Day', 'Count'],
      ...dailyData.map(d => [d.day, d.count])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([reportData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const filteredComplaints = filterTab === "all" ? complaints :
    filterTab === "resolved" ? complaints.filter(c => c.status === "Resolved") :
    filterTab === "pending" ? complaints.filter(c => c.status === "Pending") :
    complaints.filter(c => c.status === "In Progress");

  // Apply search and department filters
  const finalFilteredComplaints = filteredComplaints.filter(c => {
    const matchesSearch = searchTerm === "" || 
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.department?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = departmentFilter === "all" || c.department === departmentFilter;
    
    return matchesSearch && matchesDepartment;
  });

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white transform transition-transform duration-300 shadow-2xl border-r border-white/10 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-6 relative">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">Chief Panel</h2>
              <p className="text-xs text-slate-400 mt-1">Manage & Monitor</p>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white hover:text-blue-400 transition">
              <FaTimes className="text-xl" />
            </button>
          </div>

          <nav className="space-y-3">
            <button
              onClick={() => { setActiveTab("dashboard"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                activeTab === "dashboard"
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 shadow-xl shadow-blue-500/50 scale-105"
                  : "hover:bg-white/10 hover:translate-x-1"
              }`}
            >
              <FaTachometerAlt className="text-xl" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => { setActiveTab("departments"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                activeTab === "departments"
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 shadow-xl shadow-blue-500/50 scale-105"
                  : "hover:bg-white/10 hover:translate-x-1"
              }`}
            >
              <FaBuilding className="text-xl" />
              <span>Departments</span>
            </button>

            <button
              onClick={() => { setActiveTab("reports"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                activeTab === "reports"
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 shadow-xl shadow-blue-500/50 scale-105"
                  : "hover:bg-white/10 hover:translate-x-1"
              }`}
            >
              <FaChartBar className="text-xl" />
              <span>Reports</span>
            </button>
          </nav>
        </div>

        {/* Decorative gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-blue-600/30 via-violet-600/20 to-transparent pointer-events-none" />
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
          <div className="px-6 py-4 flex items-center justify-between">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-700 hover:text-blue-600 transition"
            >
              <FaBars className="text-2xl" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {activeTab === "dashboard" ? "Dashboard" : activeTab === "departments" ? "Departments" : "Reports"}
              </h1>
              <p className="text-gray-600 text-sm mt-1">Monitor system performance and analytics</p>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 px-6 py-8 overflow-y-auto">
          {activeTab === "dashboard" && (
            <>
              {/* Stats Overview Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="group relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border-2 border-blue-200 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                        <FaClipboardList className="text-white text-xl" />
                      </div>
                      <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">Total</span>
                    </div>
                    <p className="text-4xl font-bold text-blue-600 mb-1">{total}</p>
                    <p className="text-sm text-gray-600">All Complaints</p>
                  </div>
                </div>

                <div className="group relative bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border-2 border-emerald-200 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                        <FaCheckCircle className="text-white text-xl" />
                      </div>
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">{total > 0 ? Math.round((resolved/total)*100) : 0}%</span>
                    </div>
                    <p className="text-4xl font-bold text-emerald-600 mb-1">{resolved}</p>
                    <p className="text-sm text-gray-600">Resolved</p>
                  </div>
                </div>

                <div className="group relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                        <FaClock className="text-white text-xl" />
                      </div>
                      <span className="text-xs font-semibold text-amber-600 bg-amber-100 px-3 py-1 rounded-full">Active</span>
                    </div>
                    <p className="text-4xl font-bold text-amber-600 mb-1">{pending}</p>
                    <p className="text-sm text-gray-600">Pending</p>
                  </div>
                </div>

                <div className="group relative bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl border-2 border-red-200 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                        <FaExclamationTriangle className="text-white text-xl" />
                      </div>
                      <span className="text-xs font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-full">Urgent</span>
                    </div>
                    <p className="text-4xl font-bold text-red-600 mb-1">{escalated}</p>
                    <p className="text-sm text-gray-600">Escalated</p>
                  </div>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-6 mb-8">
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => setFilterTab("all")}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      filterTab === "all"
                        ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg scale-105"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <FaClipboardList />
                    Total Complaints ({total})
                  </button>
                  <button
                    onClick={() => setFilterTab("resolved")}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      filterTab === "resolved"
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg scale-105"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <FaCheckCircle />
                    Resolved ({resolved})
                  </button>
                  <button
                    onClick={() => setFilterTab("pending")}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      filterTab === "pending"
                        ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg scale-105"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <FaClock />
                    Pending ({pending})
                  </button>
                  <button
                    onClick={() => setFilterTab("escalated")}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      filterTab === "escalated"
                        ? "bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-lg scale-105"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <FaExclamationTriangle />
                    Escalated ({escalated})
                  </button>
                </div>
              </div>

              {/* Complaints Table */}
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xl">
                <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-slate-50 to-blue-50">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Complaints Overview</h2>
                      <p className="text-sm text-gray-600 mt-1">Showing {finalFilteredComplaints.length} complaints</p>
                    </div>
                    
                    {/* Search and Filter Controls */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        placeholder="Search by ID, title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition text-sm"
                      />
                      <select
                        value={departmentFilter}
                        onChange={(e) => setDepartmentFilter(e.target.value)}
                        className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition text-sm bg-white"
                      >
                        <option value="all">All Departments</option>
                        <option value="Sewage">Sewage</option>
                        <option value="Electricity">Electricity</option>
                        <option value="Road & Transport">Road & Transport</option>
                        <option value="Disaster">Disaster</option>
                        <option value="Miscellaneous">Miscellaneous</option>
                      </select>
                      <button
                        onClick={downloadReport}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg whitespace-nowrap"
                      >
                        <FaDownload /> Download
                      </button>
                    </div>
                  </div>
                </div>

                {finalFilteredComplaints.length === 0 ? (
                  <div className="px-6 py-12 text-center text-gray-500">No complaints found</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-slate-100 to-blue-100 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">C_ID</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Department</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Raised Date</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Resolved Date</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Rating</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {finalFilteredComplaints.map((complaint) => {
                          const statusColor = complaint.status === "Resolved" ? 'bg-emerald-100 text-emerald-800' : 
                            complaint.status === "In Progress" ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800';

                          return (
                            <tr key={complaint.id} className="hover:bg-blue-50 transition">
                              <td className="px-6 py-4 text-sm font-mono text-gray-600">{complaint.complaintId || complaint.id.substring(0, 8)}</td>
                              <td className="px-6 py-4 text-sm text-gray-900">{complaint.department || 'N/A'}</td>
                              <td className="px-6 py-4 text-sm text-gray-600">{formatDate(complaint.createdAt)}</td>
                              <td className="px-6 py-4 text-sm text-gray-600">
                                {complaint.status === "Resolved" ? formatDate(complaint.updatedAt) : 'N/A'}
                              </td>
                              <td className="px-6 py-4 text-sm">
                                {complaint.rating ? (
                                  <div className="flex items-center gap-1">
                                    <FaStar className="text-yellow-400" />
                                    <span className="font-semibold text-gray-900">{complaint.rating}</span>
                                  </div>
                                ) : (
                                  <span className="text-gray-400">N/A</span>
                                )}
                              </td>
                              <td className="px-6 py-4 text-sm">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColor}`}>
                                  {complaint.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-sm">
                                <button
                                  onClick={() => { setSelectedComplaintId(complaint.id); setChatOpen(true); }}
                                  className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition"
                                >
                                  <FaComments /> Chat
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === "departments" && (
            <div className="space-y-8">
              {/* Department Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departmentData.map((dept, idx) => {
                  const resolvedCount = complaints.filter(c => c.department === dept.key && c.status === 'Resolved').length;
                  const pendingCount = complaints.filter(c => c.department === dept.key && c.status === 'Pending').length;
                  const resolveRate = dept.count > 0 ? Math.round((resolvedCount / dept.count) * 100) : 0;
                  
                  return (
                    <div key={dept.key} className={`group relative p-6 bg-gradient-to-br ${dept.bgColor} rounded-2xl border-2 ${dept.borderColor} hover:border-opacity-100 hover:shadow-2xl hover:scale-105 transition-all duration-500 overflow-hidden`}>
                      {/* Decorative background */}
                      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${dept.color} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`} />
                      
                      <div className="relative z-10">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-14 h-14 bg-gradient-to-br ${dept.color} rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-[360deg] transition-all duration-700`}>
                              <span className="text-3xl">
                                {idx === 0 ? '💧' : idx === 1 ? '⚡' : idx === 2 ? '🛣️' : idx === 3 ? '🚨' : '📋'}
                              </span>
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-gray-900">{dept.name}</h3>
                              <p className="text-xs text-gray-600">Department</p>
                            </div>
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Total Complaints</span>
                            <span className={`text-2xl font-bold bg-gradient-to-r ${dept.color} bg-clip-text text-transparent`}>{dept.count}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Resolved</span>
                            <span className="text-lg font-semibold text-emerald-600">{resolvedCount}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Pending</span>
                            <span className="text-lg font-semibold text-amber-600">{pendingCount}</span>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-gray-700">Resolution Rate</span>
                            <span className="text-xs font-bold text-gray-900">{resolveRate}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${dept.color} rounded-full transition-all duration-1000`}
                              style={{ width: `${resolveRate}%` }}
                            />
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className="flex items-center gap-2">
                          <div className={`flex-1 px-3 py-2 bg-white/50 rounded-lg text-center`}>
                            <p className="text-xs text-gray-600">Avg. Time</p>
                            <p className="text-sm font-bold text-gray-900">2-4 days</p>
                          </div>
                          <div className={`flex-1 px-3 py-2 bg-white/50 rounded-lg text-center`}>
                            <p className="text-xs text-gray-600">Priority</p>
                            <p className="text-sm font-bold text-gray-900">{pendingCount > 5 ? 'High' : 'Normal'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Department Performance Comparison */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Department Performance Comparison</h2>
                <div className="space-y-6">
                  {departmentData.map((dept) => {
                    const resolvedCount = complaints.filter(c => c.department === dept.key && c.status === 'Resolved').length;
                    const resolveRate = dept.count > 0 ? Math.round((resolvedCount / dept.count) * 100) : 0;
                    
                    return (
                      <div key={dept.key} className="group">
                        <div className="flex items-center gap-4 mb-2">
                          <div className={`w-10 h-10 bg-gradient-to-br ${dept.color} rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                            <span className="text-xl">
                              {dept.name === 'Sewage' ? '💧' : dept.name === 'Electricity' ? '⚡' : dept.name === 'Road & Transport' ? '🛣️' : dept.name === 'Disaster' ? '🚨' : '📋'}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-semibold text-gray-900">{dept.name}</span>
                              <span className="text-sm font-bold text-gray-700">{resolveRate}% resolved</span>
                            </div>
                            <div className="flex gap-2">
                              <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                                <div 
                                  className={`h-full bg-gradient-to-r ${dept.color} transition-all duration-1000 flex items-center justify-center`}
                                  style={{ width: `${resolveRate}%` }}
                                >
                                  {resolveRate > 20 && <span className="text-white text-xs font-bold">{resolvedCount}/{dept.count}</span>}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200 p-6 hover:scale-105 transition-transform">
                  <p className="text-sm text-gray-600 mb-1">Most Active</p>
                  <p className="text-2xl font-bold text-blue-600">{departmentData.sort((a, b) => b.count - a.count)[0]?.name || 'N/A'}</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-200 p-6 hover:scale-105 transition-transform">
                  <p className="text-sm text-gray-600 mb-1">Best Performance</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {departmentData.map(d => ({
                      ...d,
                      rate: d.count > 0 ? complaints.filter(c => c.department === d.key && c.status === 'Resolved').length / d.count : 0
                    })).sort((a, b) => b.rate - a.rate)[0]?.name || 'N/A'}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border-2 border-amber-200 p-6 hover:scale-105 transition-transform">
                  <p className="text-sm text-gray-600 mb-1">Needs Attention</p>
                  <p className="text-2xl font-bold text-amber-600">
                    {departmentData.filter(d => complaints.filter(c => c.department === d.key && c.status === 'Pending').length > 3).length}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl border-2 border-violet-200 p-6 hover:scale-105 transition-transform">
                  <p className="text-sm text-gray-600 mb-1">Total Departments</p>
                  <p className="text-2xl font-bold text-violet-600">{departments.length}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "reports" && (
            <div className="space-y-8">
              {/* Download Report Button */}
              <div className="flex justify-end">
                <button
                  onClick={downloadAnalyticsReport}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-xl"
                >
                  <FaDownload /> Download Analytics Report
                </button>
              </div>

              {/* Department Issues Pie Chart */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Department-wise Complaint Distribution</h2>
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  {/* Pie Chart */}
                  <div className="relative w-64 h-64">
                    <svg viewBox="0 0 200 200" className="transform -rotate-90">
                      {(() => {
                        let offset = 0;
                        const radius = 80;
                        const circumference = 2 * Math.PI * radius;
                        
                        return departmentPercentages.map((dept, idx) => {
                          const dashArray = (dept.percentage / 100) * circumference;
                          const circle = (
                            <circle 
                              key={dept.key}
                              cx="100" 
                              cy="100" 
                              r={radius} 
                              fill="none" 
                              className={`stroke-current transition-all duration-500 hover:stroke-width-45`}
                              strokeWidth="40"
                              strokeDasharray={`${dashArray} ${circumference}`}
                              strokeDashoffset={-offset}
                              style={{ 
                                stroke: idx === 0 ? '#3b82f6' : 
                                       idx === 1 ? '#f59e0b' : 
                                       idx === 2 ? '#64748b' : 
                                       idx === 3 ? '#ef4444' : '#8b5cf6'
                              }}
                            />
                          );
                          offset += dashArray;
                          return circle;
                        });
                      })()}
                      <circle cx="100" cy="100" r="50" fill="white" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-gray-900">{totalDeptComplaints}</p>
                        <p className="text-sm text-gray-600">Total</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Legend */}
                  <div className="flex-1 space-y-3">
                    {departmentPercentages.map((dept) => (
                      <div key={dept.key} className={`flex items-center justify-between p-4 bg-gradient-to-r ${dept.bgColor} rounded-xl border ${dept.borderColor} hover:scale-105 transition-transform`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${dept.color}`}></div>
                          <span className="font-semibold text-gray-900">{dept.name}</span>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-bold bg-gradient-to-r ${dept.color} bg-clip-text text-transparent`}>{dept.count}</p>
                          <p className="text-sm text-gray-600">{dept.percentage}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Department-wise Bar Chart */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Department Complaints Overview</h2>
                <div className="space-y-4">
                  {departmentData.map((dept) => {
                    const maxValue = Math.max(...departmentData.map(d => d.count), 1);
                    const percentage = (dept.count / maxValue) * 100;
                    
                    return (
                      <div key={dept.key} className="group">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-sm font-semibold text-gray-700 w-32">{dept.name}</span>
                          <div className="flex-1 bg-gray-100 rounded-full h-10 overflow-hidden relative">
                            <div 
                              className={`h-full bg-gradient-to-r ${dept.color} rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-4 group-hover:scale-105`}
                              style={{ width: `${percentage}%` }}
                            >
                              <span className="text-white font-bold text-sm">{dept.count}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Daily Complaints Report */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Daily Complaints Report (Last 7 Days)</h2>
                <div className="space-y-4">
                  {dailyData.map((data, idx) => {
                    const maxValue = Math.max(...dailyData.map(d => d.count), 1);
                    const percentage = (data.count / maxValue) * 100;
                    const colors = ['from-blue-500 to-cyan-500', 'from-violet-500 to-purple-500', 'from-emerald-500 to-teal-500', 
                                   'from-orange-500 to-red-500', 'from-pink-500 to-rose-500', 'from-indigo-500 to-blue-500', 'from-amber-500 to-yellow-500'];
                    
                    return (
                      <div key={idx} className="group">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-sm font-semibold text-gray-700 w-28">{data.day}</span>
                          <div className="flex-1 bg-gray-100 rounded-full h-10 overflow-hidden relative">
                            <div 
                              className={`h-full bg-gradient-to-r ${colors[idx]} rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-4 group-hover:scale-105`}
                              style={{ width: `${percentage}%` }}
                            >
                              <span className="text-white font-bold text-sm">{data.count}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border-2 border-blue-200 p-6 hover:scale-105 transition-transform">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Resolution Rate</h3>
                  <p className="text-5xl font-bold text-blue-600 mb-1">{total > 0 ? Math.round((resolved / total) * 100) : 0}%</p>
                  <p className="text-sm text-gray-600">{resolved} of {total} resolved</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border-2 border-emerald-200 p-6 hover:scale-105 transition-transform">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Pending Cases</h3>
                  <p className="text-5xl font-bold text-emerald-600 mb-1">{pending}</p>
                  <p className="text-sm text-gray-600">Awaiting action</p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200 p-6 hover:scale-105 transition-transform">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Escalated</h3>
                  <p className="text-5xl font-bold text-amber-600 mb-1">{escalated}</p>
                  <p className="text-sm text-gray-600">In progress</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Chat Modal */}
      {chatOpen && (
        <ChatModal
          complaintId={selectedComplaintId}
          userRole="chief"
          onClose={() => setChatOpen(false)}
        />
      )}
    </div>
  );
}