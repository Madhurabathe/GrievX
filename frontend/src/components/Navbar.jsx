"use client"

import { useState, useRef, useEffect } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../Context/AuthContext"
import { FaUserCircle, FaBars, FaTimes, FaShieldAlt, FaBell, FaCog } from "react-icons/fa"

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const dropdownRef = useRef()
  const mobileRef = useRef()

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
      if (mobileRef.current && !mobileRef.current.contains(e.target)) {
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinkStyles =
    "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 text-slate-300 hover:text-white hover:bg-white/10 backdrop-blur-sm"
  const activeLinkStyles = "text-white bg-white/20 shadow-lg"

  return (
    <nav
      className={`w-full sticky top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 shadow-2xl' 
          : 'bg-gradient-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-sm border-b border-slate-700/30'
      }`}
    >
      <div className="max-w-7xl mx-auto pl-0 pr-4 sm:pr-6 lg:pr-8">
        <div className="flex justify-between h-16">
          {/* Enhanced Logo */}
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => navigate('/')}>
            <div className="relative">
              <img src="/grievx_icon.png" alt="GrievX Logo" className="h-12 w-12 object-contain rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-violet-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">GrievX</span>
              <span className="text-xs text-slate-400 -mt-1 group-hover:text-slate-300 transition-colors">Civic Platform</span>
            </div>
          </div>

          {/* Enhanced Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={({ isActive }) => `${navLinkStyles} ${isActive ? activeLinkStyles : ""}`}>
              Home
            </NavLink>
            <NavLink to="/track" className={({ isActive }) => `${navLinkStyles} ${isActive ? activeLinkStyles : ""}`}>
              Track
            </NavLink>
            <NavLink to="/faq" className={({ isActive }) => `${navLinkStyles} ${isActive ? activeLinkStyles : ""}`}>
              FAQ
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `${navLinkStyles} ${isActive ? activeLinkStyles : ""}`}>
              About
            </NavLink>
          </div>

     
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                {user.role === "admin" && (
                  <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                      `${navLinkStyles} bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg ${isActive ? "from-blue-700 to-blue-800" : ""}`
                    }
                  >
                    <FaShieldAlt className="inline mr-2 text-xs" />
                    Admin
                  </NavLink>
                )}
                {user.role === "citizen" && (
                  <NavLink
                    to="/citizenDashboard"
                    className={({ isActive }) =>
                      `${navLinkStyles} bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 shadow-lg ${isActive ? "from-emerald-700 to-emerald-800" : ""}`
                    }
                  >
                    Citizen
                  </NavLink>
                )}
                {user.role === "chief" && (
                  <NavLink
                    to="/chiefDashboard"
                    className={({ isActive }) =>
                      `${navLinkStyles} bg-gradient-to-r from-violet-600 to-violet-700 text-white hover:from-violet-700 hover:to-violet-800 shadow-lg ${isActive ? "from-violet-700 to-violet-800" : ""}`
                    }
                  >
                    Chief
                  </NavLink>
                )}

                <div className="relative ml-3" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 transition-all duration-300 shadow-lg hover:shadow-xl group"
                    aria-label="Account menu"
                    aria-expanded={dropdownOpen}
                  >
                    <FaUserCircle size={24} className="text-blue-400 group-hover:text-blue-300 transition-colors" />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-3 w-64 bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700/50 py-3 z-50">
                      <div className="px-5 py-4 border-b border-slate-700/50">
                        <div className="font-semibold text-white text-lg">{user.name}</div>
                        <div className="text-xs text-slate-400 capitalize mt-1 flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            user.role === 'admin' ? 'bg-blue-400' : 
                            user.role === 'citizen' ? 'bg-emerald-400' : 'bg-violet-400'
                          }`}></div>
                          {user.role}
                        </div>
                      </div>
                      <div className="px-2 py-2">
                        <button className="w-full text-left px-4 py-3 text-slate-300 hover:bg-slate-700/50 font-medium text-sm transition-all rounded-xl mx-1 flex items-center gap-3">
                          <FaCog className="text-slate-400" />
                          Settings
                        </button>
                        <button
                          onClick={() => {
                            setDropdownOpen(false)
                            logout()
                            navigate("/login")
                          }}
                          className="w-full text-left px-4 py-3 mt-1 text-red-400 hover:bg-red-500/10 font-medium text-sm transition-all rounded-xl mx-1 flex items-center gap-3"
                        >
                          <FaTimes className="text-red-400" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <NavLink
                to="/login"
                className="px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                Sign In
              </NavLink>
            )}
          </div>

     {/* Enhanced mobile menu btn */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-3 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        {/* Enhanced mobile menu */}
        {mobileMenuOpen && (
          <div ref={mobileRef} className="md:hidden pb-6 border-t border-slate-700/50 bg-slate-800/50 backdrop-blur-xl">
            <div className="flex flex-col gap-2 mt-4 px-4">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => `${navLinkStyles} block ${isActive ? activeLinkStyles : ""}`}
              >
                Home
              </NavLink>
              <NavLink
                to="/faq"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => `${navLinkStyles} block ${isActive ? activeLinkStyles : ""}`}
              >
                FAQ
              </NavLink>
              <NavLink
                to="/track"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => `${navLinkStyles} block ${isActive ? activeLinkStyles : ""}`}
              >
                Track
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => `${navLinkStyles} block ${isActive ? activeLinkStyles : ""}`}
              >
                About
              </NavLink>

              <div className="pt-4 border-t border-slate-700/50 mt-4">
                {user ? (
                  <>
                    {user.role === "admin" && (
                      <NavLink
                        to="/dashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `block ${navLinkStyles} bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 ${isActive ? "from-blue-700 to-blue-800" : ""}`
                        }
                      >
                        Admin Dashboard
                      </NavLink>
                    )}
                    {user.role === "citizen" && (
                      <NavLink
                        to="/citizenDashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `block ${navLinkStyles} bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 ${isActive ? "from-emerald-700 to-emerald-800" : ""}`
                        }
                      >
                        Citizen Dashboard
                      </NavLink>
                    )}
                    {user.role === "chief" && (
                      <NavLink
                        to="/chiefDashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `block ${navLinkStyles} bg-gradient-to-r from-violet-600 to-violet-700 text-white hover:from-violet-700 hover:to-violet-800 ${isActive ? "from-violet-700 to-violet-800" : ""}`
                        }
                      >
                        Chief Dashboard
                      </NavLink>
                    )}
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false)
                        logout()
                        navigate("/login")
                      }}
                      className="w-full text-left px-4 py-3 mt-3 text-red-400 hover:bg-red-500/10 font-medium text-sm transition-all rounded-xl flex items-center gap-3"
                    >
                      <FaTimes className="text-red-400" />
                      Logout
                    </button>
                  </>
                ) : (
                  <NavLink
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700 transition-all text-center"
                  >
                    Sign In
                  </NavLink>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
