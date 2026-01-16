import React, { useState, useRef, useEffect } from "react";
import { FaCloudUploadAlt, FaCheckCircle, FaClock, FaFileAlt, FaUser, FaBars, FaTimes, FaEdit, FaSave, FaStar, FaEnvelope, FaComments } from "react-icons/fa";
import { toast } from 'react-toastify';
import apiService from "../services/api";
import ChatModal from "../components/ChatModal";

const initialComplaints = [];

function ComplaintCard({ complaint, onRate, onMessage, onOpenChat }) {
  const statusColor = complaint.status === "Resolved" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700";
  const statusIcon = complaint.status === "Resolved" ? <FaCheckCircle /> : <FaClock />;
  const [showRating, setShowRating] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [rating, setRating] = useState(complaint.rating || 0);
  const [message, setMessage] = useState("");

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const formatTime = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const handleRatingSubmit = () => {
    onRate(complaint._id, rating);
    setShowRating(false);
  };

  const handleMessageSubmit = () => {
    onMessage(complaint._id, message);
    setShowMessage(false);
    setMessage("");
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      {complaint.imageUrl && (
        <div className="relative overflow-hidden h-48">
          <img
            src={complaint.imageUrl || "/placeholder.svg"}
            alt={complaint.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">{complaint.title}</h3>
        <div className="space-y-2 mb-4">
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <span className="font-semibold text-gray-800">Description:</span>
            <span className="line-clamp-2">{complaint.description}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-semibold text-gray-800">Location:</span> {complaint.location}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-semibold text-gray-800">Duration:</span> {complaint.duration}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-semibold text-gray-800">Raised on:</span> {formatDate(complaint.createdAt)}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-semibold text-gray-800">Time:</span> {formatTime(complaint.createdAt)}
          </div>
        </div>
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold ${statusColor} shadow-sm`}>
          {statusIcon}
          {complaint.status}
        </div>
        
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => setShowRating(!showRating)}
            className="flex-1 px-3 py-2 bg-amber-500 text-white rounded-lg text-xs font-bold hover:bg-amber-600 transition flex items-center justify-center gap-1"
          >
            <FaStar /> Rate
          </button>
          <button
            onClick={() => onOpenChat(complaint._id)}
            className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg text-xs font-bold hover:bg-blue-600 transition flex items-center justify-center gap-1"
          >
            <FaComments /> Chat
          </button>
        </div>

        {showRating && (
          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
            <div className="flex gap-1 mb-2">
              {[1,2,3,4,5].map(star => (
                <FaStar
                  key={star}
                  className={`cursor-pointer text-xl ${star <= rating ? 'text-amber-500' : 'text-gray-300'}`}
                  onClick={() => setRating(star)}
                />
              ))}
            </div>
            <button
              onClick={handleRatingSubmit}
              className="w-full px-3 py-2 bg-amber-500 text-white rounded-lg text-xs font-bold hover:bg-amber-600 transition"
            >
              Submit Rating
            </button>
          </div>
        )}

        {showMessage && (
          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message to chief..."
              className="w-full px-3 py-2 border rounded-lg text-sm mb-2 resize-none"
              rows="3"
            />
            <button
              onClick={handleMessageSubmit}
              className="w-full px-3 py-2 bg-blue-500 text-white rounded-lg text-xs font-bold hover:bg-blue-600 transition"
            >
              Send Message
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ComplaintForm({ onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    duration: "",
    imageUrl: ""
  });
  const [previewPhoto, setPreviewPhoto] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreviewPhoto(ev.target.result);
      setForm({ ...form, imageUrl: ev.target.result });
    };
    reader.readAsDataURL(file);
  };

  const handleImageUrlChange = (e) => {
    setForm({ ...form, imageUrl: e.target.value });
    setPreviewPhoto(e.target.value);
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPreviewPhoto(ev.target.result);
        setForm({ ...form, imageUrl: ev.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.category || !form.location || !form.duration) return;

    setLoading(true);
    
    try {
      const complaintData = {
        title: form.title,
        description: form.description,
        category: form.category,
        location: form.location,
        duration: form.duration,
        imageUrl: form.imageUrl || "",
      };
      
      const data = await apiService.createComplaint(complaintData);
      
      // Add the saved complaint from backend to UI
      const savedComplaint = data?.complaint || {
        ...form,
        _id: Date.now(),
        status: 'Pending',
        imageUrl: form.imageUrl
      };
      
      onSubmit(savedComplaint);
      
      // Reset form after successful save
      setForm({ title: "", description: "", category: "", location: "", duration: "", imageUrl: "" });
      setPreviewPhoto("");
      toast.success('Complaint submitted successfully!');
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-white via-blue-50 to-violet-50 rounded-3xl border-2 border-gray-200 shadow-2xl p-10 mb-12 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-400/10 to-violet-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-400/10 to-blue-400/10 rounded-full blur-2xl" />
      
      <div className="relative z-10">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent mb-8">Submit a Complaint</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Title *</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Eg: Damaged streetlight at Main Road"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Description *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the issue in detail..."
            required
            rows="4"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Department *</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
          >
            <option value="">Select Department</option>
            <option value="Sewage">Sewage</option>
            <option value="Electricity">Electricity</option>
            <option value="Road & Transport">Road & Transport</option>
            <option value="Disaster">Disaster</option>
            <option value="Miscellaneous">Miscellaneous</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Location *</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Ward 3, near city library"
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Duration of Problem *</label>
            <input
              name="duration"
              value={form.duration}
              onChange={handleChange}
              placeholder="Eg: 4 days"
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">Upload Photo</label>
          <div
            className="border-2 border-dashed border-blue-300 rounded-xl bg-gradient-to-br from-blue-50 to-violet-50 hover:from-blue-100 hover:to-violet-100 transition p-8 text-center cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
          >
            <FaCloudUploadAlt className="text-5xl text-blue-500 mx-auto mb-3" />
            <p className="font-bold text-gray-900 mb-1">Click or drag & drop to upload</p>
            <p className="text-xs text-gray-600">PNG, JPG or GIF (optional)</p>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </div>

          <div className="mt-3">
            <input
              type="text"
              placeholder="Or paste image URL here"
              value={form.imageUrl}
              onChange={handleImageUrlChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition text-sm"
            />
          </div>

          {previewPhoto && (
            <div className="mt-4">
              <img src={previewPhoto || "/placeholder.svg"} alt="Preview" className="h-40 mx-auto rounded-xl border-2 border-gray-200 shadow-lg" />
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold py-4 rounded-xl hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </form>
      </div>
    </div>
  );
}

export default function CitizenDashboard() {
  const [complaints, setComplaints] = useState(initialComplaints);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("complaints");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedComplaintId, setSelectedComplaintId] = useState(null);
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch user profile
        const userData = await apiService.getProfile();
        if (userData.user) {
          setProfileData({
            name: userData.user.name || "",
            email: userData.user.email || "",
            phone: userData.user.phone || "",
            address: userData.user.address || ""
          });
        }
        
        // Fetch complaints
        const data = await apiService.getMyComplaints();
        setComplaints(data.complaints || []);
      } catch (err) {
        console.error('Failed to fetch data', err);
        toast.error('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddComplaint = (data) => {
    setComplaints([data, ...complaints]);
  };

  const handleRate = async (id, rating) => {
    try {
      await apiService.addRating(id, rating);
      setComplaints(complaints.map(c => c._id === id ? {...c, rating} : c));
      toast.success('Rating submitted!');
    } catch (err) {
      toast.error('Failed to submit rating');
    }
  };

  const handleMessage = async (id, message) => {
    try {
      await apiService.sendMessage(id, message);
      toast.success('Message sent to chief!');
    } catch (err) {
      toast.error('Failed to send message');
    }
  };

  const handleOpenChat = (complaintId) => {
    setSelectedComplaintId(complaintId);
    setChatOpen(true);
  };

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = () => {
    setEditMode(false);
    toast.success('Profile updated successfully!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading your complaints...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white transform transition-transform duration-300 shadow-2xl border-r border-white/10 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-6 relative">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">Dashboard</h2>
              <p className="text-xs text-slate-400 mt-1">Manage your complaints</p>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white hover:text-blue-400 transition">
              <FaTimes className="text-xl" />
            </button>
          </div>

          <nav className="space-y-3">
            <button
              onClick={() => { setActiveTab("complaints"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                activeTab === "complaints"
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 shadow-xl shadow-blue-500/50 scale-105"
                  : "hover:bg-white/10 hover:translate-x-1"
              }`}
            >
              <FaFileAlt className="text-xl" />
              <span>Complaints</span>
            </button>

            <button
              onClick={() => { setActiveTab("profile"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                activeTab === "profile"
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 shadow-xl shadow-blue-500/50 scale-105"
                  : "hover:bg-white/10 hover:translate-x-1"
              }`}
            >
              <FaUser className="text-xl" />
              <span>My Profile</span>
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
                {activeTab === "complaints" ? "Submit Complaint" : "My Profile"}
              </h1>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold shadow-lg">
              <FaUser />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 px-6 py-8 overflow-y-auto">
          {activeTab === "complaints" ? (
            <ComplaintForm onSubmit={handleAddComplaint} />
          ) : (
            <>
              <div className="max-w-4xl mx-auto mb-8">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                  <div className="flex justify-between items-start mb-8">
                    <div className="text-center flex-1">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4 shadow-lg">
                        <FaUser />
                      </div>
                      <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent mb-2">My Profile</h2>
                    </div>
                    <button
                      onClick={() => editMode ? handleSaveProfile() : setEditMode(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg"
                    >
                      {editMode ? <><FaSave /> Save</> : <><FaEdit /> Edit</>}
                    </button>
                  </div>

                  {editMode ? (
                    <div className="space-y-4 mb-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                        <input
                          name="name"
                          value={profileData.name}
                          onChange={handleProfileChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                        <input
                          name="email"
                          type="email"
                          value={profileData.email}
                          onChange={handleProfileChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Phone</label>
                        <input
                          name="phone"
                          value={profileData.phone}
                          onChange={handleProfileChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
                        <input
                          name="address"
                          value={profileData.address}
                          onChange={handleProfileChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 mb-6">
                      <div className="p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl">
                        <p className="text-sm font-semibold text-gray-600 mb-1">Name</p>
                        <p className="text-lg font-bold text-gray-900">{profileData.name}</p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl">
                        <p className="text-sm font-semibold text-gray-600 mb-1">Email</p>
                        <p className="text-lg font-bold text-gray-900">{profileData.email}</p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl">
                        <p className="text-sm font-semibold text-gray-600 mb-1">Phone</p>
                        <p className="text-lg font-bold text-gray-900">{profileData.phone}</p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl">
                        <p className="text-sm font-semibold text-gray-600 mb-1">Address</p>
                        <p className="text-lg font-bold text-gray-900">{profileData.address}</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-violet-50 rounded-xl">
                      <p className="text-sm font-semibold text-gray-600 mb-1">Total Complaints</p>
                      <p className="text-2xl font-bold text-gray-900">{complaints.length}</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl">
                      <p className="text-sm font-semibold text-gray-600 mb-1">Resolved</p>
                      <p className="text-2xl font-bold text-gray-900">{complaints.filter(c => c.status === "Resolved").length}</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl">
                      <p className="text-sm font-semibold text-gray-600 mb-1">Pending</p>
                      <p className="text-2xl font-bold text-gray-900">{complaints.filter(c => c.status !== "Resolved").length}</p>
                    </div>
                  </div>
                </div>
              </div>

              <section className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Complaints</h2>
                {complaints.length === 0 ? (
                  <div className="text-center py-16 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl">
                    <FaFileAlt className="text-6xl text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg font-semibold">No complaints yet. Submit one to get started!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {complaints.map(comp => <ComplaintCard key={comp._id || comp.id} complaint={comp} onRate={handleRate} onMessage={handleMessage} onOpenChat={handleOpenChat} />)}
                  </div>
                )}
              </section>
            </>
          )}
        </main>
      </div>

      {/* Chat Modal */}
      {chatOpen && (
        <ChatModal
          complaintId={selectedComplaintId}
          userRole="citizen"
          onClose={() => setChatOpen(false)}
        />
      )}
    </div>
  );
}
