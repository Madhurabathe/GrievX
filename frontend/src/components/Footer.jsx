import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaArrowRight, FaHeart, FaShieldAlt, FaClock, FaUsers } from "react-icons/fa"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl"></div>
      </div>
      
      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Enhanced Brand Section */}
          <div className="col-span-1 lg:col-span-1">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl flex items-center justify-center">
                  <FaShieldAlt className="text-white text-lg" />
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent tracking-tight">GrievX</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Empowering residents, enabling change. Smart civic complaint management for a better tomorrow.
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <FaUsers className="text-blue-400" />
                <span>Trusted by 50K+ citizens</span>
              </div>
            </div>
            
            {/* Enhanced Social Links */}
            <div className="flex gap-3 pt-4">
              <a
                href="https://github.com/VedantDhepe"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group flex items-center justify-center w-11 h-11 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all duration-300 hover:scale-110"
              >
                <FaGithub size={18} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://www.linkedin.com/in/vedant-dhepe-460985252/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group flex items-center justify-center w-11 h-11 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all duration-300 hover:scale-110"
              >
                <FaLinkedin size={18} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="mailto:grievX@gmail.com"
                aria-label="Email"
                className="group flex items-center justify-center w-11 h-11 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all duration-300 hover:scale-110"
              >
                <FaEnvelope size={16} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="tel:+917972261841"
                aria-label="Phone"
                className="group flex items-center justify-center w-11 h-11 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all duration-300 hover:scale-110"
              >
                <FaPhoneAlt size={16} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Enhanced Quick Links */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-400 to-violet-400 rounded-full"></div>
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/"
                  className="text-slate-400 hover:text-blue-400 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                >
                  <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-slate-400 hover:text-blue-400 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                >
                  <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  className="text-slate-400 hover:text-blue-400 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                >
                  <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/login"
                  className="text-slate-400 hover:text-blue-400 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                >
                  <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Enhanced Support */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-emerald-400 to-blue-400 rounded-full"></div>
              Support
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:grievX@gmail.com"
                  className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 bg-slate-800/50 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                    <FaEnvelope size={14} />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Email Support</div>
                    <div className="text-xs text-slate-500">grievX@gmail.com</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="tel:+917972261841"
                  className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 bg-slate-800/50 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                    <FaPhoneAlt size={14} />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Phone Support</div>
                    <div className="text-xs text-slate-500">+91-7972261841</div>
                  </div>
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-500 text-sm pt-2">
                <FaClock size={14} className="text-emerald-400" />
                <span>Available 24/7 for assistance</span>
              </li>
            </ul>
          </div>

          {/* Newsletter/CTA */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold text-white mb-6">Get Involved</h4>
            <p className="text-gray-400 text-sm mb-4">
              Help us improve civic engagement. Contribute to a better community.
            </p>
            <a
              href="https://github.com/VedantDhepe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-all duration-200"
            >
              View on GitHub
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-400 text-sm text-center md:text-left">
            <p>&copy; {currentYear} GrievX. All rights reserved.</p>
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
