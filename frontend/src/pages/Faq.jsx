import { useState } from "react";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

const faqList = [
  {
    question: "What is GrievX?",
    answer: "GrievX is a smart civic complaint management platform that connects citizens, administrators, and supervisors for rapid, transparent issue resolution. Anyone can submit complaints, track their progress, and interact with authorities.",
  },
  {
    question: "Who can use GrievX?",
    answer: "GrievX is built for: (1) Citizens who want to report and follow civic complaints; (2) Admins who manage, assign, and resolve issues; (3) Supervisors who monitor overdue complaints and overall system health.",
  },
  {
    question: "How do I file a complaint?",
    answer: "Sign up, log in as a citizen, and go to your dashboard. Click 'Create Complaint', fill out the details, optionally attach images, and submit. You can track its status throughout the process.",
  },
  {
    question: "How will I know if my complaint is resolved?",
    answer: "Each complaint's dashboard status is updated in real-time. Notifications or emails may also be sent when there is a change in your complaint's status.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes, GrievX uses authentication and privacy best practices. Your personal details and complaints are only visible to authorized personnel handling your case.",
  },
  {
    question: "Which areas can I report issues for?",
    answer: "GrievX covers every district and taluka in Maharashtra. Complaints are routed to the correct authority based on your location details.",
  },
  {
    question: "What if my complaint is ignored or delayed?",
    answer: "Supervisors and Chiefs monitor all overdue complaints. You can also view the escalation path and contact details for authorities if necessary.",
  },
  {
    question: "How is GrievX different?",
    answer: "GrievX is designed for fast, transparent, and accountable resolution, with analytics for authorities, mobile-friendly access, and locally-relevant area mapping.",
  }
];

export default function FAQ() {
  const [open, setOpen] = useState(-1);

  const toggle = (idx) => setOpen(open === idx ? -1 : idx);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-violet-600/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/30 rounded-full blur-3xl" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <FaQuestionCircle className="text-4xl text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Find answers to common questions about GrievX</p>
        </div>
      </div>

      {/* FAQ List */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 pt-8">
        <div className="space-y-4">
          {faqList.map((item, idx) => (
            <div key={idx} className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-blue-500/30 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300">
              <button
                className="w-full flex justify-between items-start gap-4 px-8 py-6 hover:bg-blue-500/10 transition text-left"
                onClick={() => toggle(idx)}
                aria-expanded={open === idx}
              >
                <span className="text-lg font-bold text-white flex-1">{item.question}</span>
                <FaChevronDown className={`text-blue-400 text-xl transition-transform flex-shrink-0 mt-1 ${open === idx ? 'rotate-180' : ''}`} />
              </button>

              <div className={`overflow-hidden transition-all duration-300 ${open === idx ? 'max-h-96' : 'max-h-0'}`}>
                <div className="px-8 py-6 bg-slate-900/50 border-t border-blue-500/20">
                  <p className="text-gray-300 leading-relaxed">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}