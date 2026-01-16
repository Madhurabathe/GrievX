import { FaClipboardList, FaCheckCircle, FaHourglassHalf, FaExclamationTriangle, FaTachometerAlt, FaChartPie, FaBars, FaTimes, FaDownload, FaClock } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useAuth } from "../Context/AuthContext";
import { toast } from 'react-toastify';

export default function DepartmentDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [filterTab, setFilterTab] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const res = await fetch(`${API}/api/v1/complaints`, { credentials: 'include' });
      
      if (res.ok) {
        const cData = await res.json();
        const deptComplaints = (cData.complaints || []).filter(c => c.category === user?.department);
        setComplaints(deptComplaints);
      }
    } catch (err) {
      console.error('Failed to load data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (id) => {
    try {
      const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const res = await fetch(`${API}/api/v1/complaints/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: 'Resolved' })
      });
      
      if (res.ok) {
        setComplaints(complaints.map(c => c._id === id ? { ...c, status: 'Resolved' } : c));
        toast.success('Complaint resolved!');
      } else {
        toast.error('Failed to update status');
      }
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const total = complaints.length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;
  const pending = complaints.filter(c => c.status === 'Pending').length;
  const inProgress = complaints.filter(c => c.status === 'In Progress').length;

  const filteredComplaints = filterTab === 'all' ? complaints :
    filterTab === 'resolved' ? complaints.filter(c => c.status === 'Resolved') :
    filterTab === 'pending' ? complaints.filter(c => c.status === 'Pending') :
    complaints.filter(c => c.status === 'In Progress');

  const downloadReport = () => {
    const csv = [
      ['ID', 'Title', 'Status', 'Date', 'Department'],
      ...filteredComplaints.map(c => [c._id, c.title, c.status, new Date(c.createdAt).toLocaleDateString(), user?.department])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${user?.department}_report.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white transform transition-transform duration-300 shadow-2xl border-r border-white/10 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">{user?.department}</h2>
              <p className="text-xs text-slate-400 mt-1">Department Admin</p>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white">
              <FaTimes className="text-xl" />
            </button>
          </div>

          <nav className="space-y-3">
            {[
              { id: 'dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
              { id: 'reports', icon: FaChartPie, label: 'Reports' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 shadow-xl scale-105'
                    : 'hover:bg-white/10'
                }`}
              >
                <tab.icon className="text-xl" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
          <div className="px-6 py-4 flex items-center justify-between">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-700">
              <FaBars className="text-2xl" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">
              {activeTab === 'dashboard' ? 'Dashboard' : 'Reports'}
            </h1>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold shadow-lg">
              {user?.name?.[0]}
            </div>
          </div>
        </header>

        <main className="flex-1 px-6 py-8 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : activeTab === 'dashboard' ? (
            <>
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
                        <FaHourglassHalf className="text-white text-xl" />
                      </div>
                      <span className="text-xs font-semibold text-amber-600 bg-amber-100 px-3 py-1 rounded-full">Active</span>
                    </div>
                    <p className="text-4xl font-bold text-amber-600 mb-1">{pending}</p>
                    <p className="text-sm text-gray-600">Pending</p>
                  </div>
                </div>

                <div className="group relative bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl border-2 border-violet-200 p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                        <FaExclamationTriangle className="text-white text-xl" />
                      </div>
                      <span className="text-xs font-semibold text-violet-600 bg-violet-100 px-3 py-1 rounded-full">Progress</span>
                    </div>
                    <p className="text-4xl font-bold text-violet-600 mb-1">{inProgress}</p>
                    <p className="text-sm text-gray-600">In Progress</p>
                  </div>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-6 mb-8">
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => setFilterTab('all')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      filterTab === 'all'
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <FaClipboardList />
                    Total Complaints ({total})
                  </button>
                  <button
                    onClick={() => setFilterTab('resolved')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      filterTab === 'resolved'
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <FaCheckCircle />
                    Resolved ({resolved})
                  </button>
                  <button
                    onClick={() => setFilterTab('pending')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      filterTab === 'pending'
                        ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <FaClock />
                    Pending ({pending})
                  </button>
                  <button
                    onClick={() => setFilterTab('inprogress')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      filterTab === 'inprogress'
                        ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <FaExclamationTriangle />
                    In Progress ({inProgress})
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xl">
                <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-slate-50 to-blue-50 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Department Complaints</h2>
                    <p className="text-sm text-gray-600 mt-1">Showing {filteredComplaints.length} complaints</p>
                  </div>
                  <button onClick={downloadReport} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg">
                    <FaDownload /> Export
                  </button>
                </div>

                {filteredComplaints.length === 0 ? (
                  <div className="px-6 py-12 text-center text-gray-500">No complaints</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-slate-100 to-blue-100 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">ID</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Title</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Date</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredComplaints.map((c) => (
                          <tr key={c._id} className="hover:bg-blue-50 transition">
                            <td className="px-6 py-4 text-sm font-mono text-gray-600">{c.complaintId || c._id.substring(0, 8)}</td>
                            <td className="px-6 py-4 text-sm text-gray-900 font-medium">{c.title}</td>
                            <td className="px-6 py-4 text-sm">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' :
                                c.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                                'bg-blue-100 text-blue-800'
                              }`}>
                                {c.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">{new Date(c.createdAt).toLocaleDateString()}</td>
                            <td className="px-6 py-4 text-sm">
                              {c.status !== 'Resolved' ? (
                                <button
                                  onClick={() => handleResolve(c._id)}
                                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform shadow-md text-xs"
                                >
                                  <FaCheckCircle /> Resolve
                                </button>
                              ) : (
                                <span className="text-emerald-600 font-semibold flex items-center gap-2 text-xs">
                                  <FaCheckCircle /> Resolved
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="space-y-8">
              <div className="flex justify-end">
                <button onClick={downloadReport} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-xl">
                  <FaDownload /> Download Full Report
                </button>
              </div>

              {/* Status Distribution */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Status Distribution</h2>
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="relative w-64 h-64">
                    <svg viewBox="0 0 200 200" className="transform -rotate-90">
                      {(() => {
                        const data = [resolved, pending, inProgress];
                        const colors = ['#10b981', '#f59e0b', '#8b5cf6'];
                        let offset = 0;
                        const radius = 80;
                        const circumference = 2 * Math.PI * radius;
                        
                        return data.map((val, idx) => {
                          const percentage = total > 0 ? val / total : 0;
                          const dashArray = percentage * circumference;
                          const circle = (
                            <circle 
                              key={idx}
                              cx="100" 
                              cy="100" 
                              r={radius} 
                              fill="none" 
                              strokeWidth="40"
                              strokeDasharray={`${dashArray} ${circumference}`}
                              strokeDashoffset={-offset}
                              style={{ stroke: colors[idx] }}
                              className="transition-all duration-500"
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
                        <p className="text-3xl font-bold text-gray-900">{total}</p>
                        <p className="text-sm text-gray-600">Total</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-200 hover:scale-105 transition-transform">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
                        <span className="font-semibold text-gray-900">Resolved</span>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-emerald-600">{resolved}</p>
                        <p className="text-sm text-gray-600">{total > 0 ? Math.round((resolved/total)*100) : 0}%</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border-2 border-amber-200 hover:scale-105 transition-transform">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-amber-500"></div>
                        <span className="font-semibold text-gray-900">Pending</span>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-amber-600">{pending}</p>
                        <p className="text-sm text-gray-600">{total > 0 ? Math.round((pending/total)*100) : 0}%</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl border-2 border-violet-200 hover:scale-105 transition-transform">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-violet-500"></div>
                        <span className="font-semibold text-gray-900">In Progress</span>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-violet-600">{inProgress}</p>
                        <p className="text-sm text-gray-600">{total > 0 ? Math.round((inProgress/total)*100) : 0}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Complaint Statistics</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Total', value: total, color: 'from-blue-500 to-cyan-500' },
                    { label: 'Resolved', value: resolved, color: 'from-emerald-500 to-teal-500' },
                    { label: 'Pending', value: pending, color: 'from-amber-500 to-orange-500' },
                    { label: 'In Progress', value: inProgress, color: 'from-violet-500 to-purple-500' }
                  ].map((item) => {
                    const maxValue = Math.max(total, 1);
                    const percentage = (item.value / maxValue) * 100;
                    
                    return (
                      <div key={item.label} className="group">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-sm font-semibold text-gray-700 w-28">{item.label}</span>
                          <div className="flex-1 bg-gray-100 rounded-full h-10 overflow-hidden relative">
                            <div 
                              className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-4 group-hover:scale-105`}
                              style={{ width: `${percentage}%` }}
                            >
                              <span className="text-white font-bold text-sm">{item.value}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border-2 border-blue-200 p-6 hover:scale-105 transition-transform">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Resolution Rate</h3>
                  <p className="text-5xl font-bold text-blue-600 mb-1">{total > 0 ? Math.round((resolved / total) * 100) : 0}%</p>
                  <p className="text-sm text-gray-600">{resolved} of {total} resolved</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border-2 border-emerald-200 p-6 hover:scale-105 transition-transform">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Avg. Response Time</h3>
                  <p className="text-5xl font-bold text-emerald-600 mb-1">2-4</p>
                  <p className="text-sm text-gray-600">Days</p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200 p-6 hover:scale-105 transition-transform">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Active Cases</h3>
                  <p className="text-5xl font-bold text-amber-600 mb-1">{pending + inProgress}</p>
                  <p className="text-sm text-gray-600">Needs attention</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
