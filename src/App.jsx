import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Box, Search, QrCode, Laptop, CreditCard, Sparkles, 
  CheckCircle2, ArrowRight, ChevronDown, ShieldCheck, 
  RefreshCw, BarChart2, Zap, AlertCircle, Building, Filter
} from 'lucide-react';

const App = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState('hardware');
  const [openFaq, setOpenFaq] = useState(null);
  const [teamSize, setTeamSize] = useState(100);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  // Tabbed Showcase Data
  const tabData = {
    hardware: {
      title: "Real-Time Hardware Fleet Control",
      desc: "Track every laptop, monitor, and phone across remote employees worldwide. Know exact assignments, location status, and device health instantly.",
      stat: "100% Asset Visibility",
      metric: "Zero missing gear during offboarding"
    },
    saas: {
      title: "Automated Ghost SaaS Reclamation",
      desc: "Detect inactive software licenses automatically. If an employee hasn't opened an assigned tool in 45 days, Nakutal revokes it and cuts the monthly cost.",
      stat: "$24,000 / yr",
      metric: "Average saved per 100 employees"
    },
    predictive: {
      title: "AI Predictive Maintenance Engine",
      desc: "Stop getting caught off guard by failing hardware. Our AI analyzes battery wear, thermal logs, and model age to recommend hardware swaps before crashes happen.",
      stat: "72 Hours Ahead",
      metric: "Proactive failure warnings"
    },
    offboarding: {
      title: "One-Click HR Offboarding Checklists",
      desc: "When an employee leaves, generate a 1-click retrieval package. Automatically lock accounts, ship return boxes, and update inventory instantly.",
      stat: "15 Min Setup",
      metric: "Complete offboarding workflow"
    }
  };

  // FAQ Items
  const faqs = [
    { q: "How long does it take to set up Nakutal AI?", a: "Most companies are fully running in under 30 minutes. You can import existing spreadsheets or connect directly to Google Workspace / Microsoft 365 for instant discovery." },
    { q: "Do we need special barcode scanners for hardware?", a: "No special hardware required. Any smartphone camera using the Nakutal iOS or Android app acts as a high-speed industrial barcode scanner." },
    { q: "How does Nakutal detect unused software licenses?", a: "Through secure read-only integrations with SAML/SSO providers (Okta, Azure AD, Google) and app usage APIs, tracking last-login timestamps without recording personal data." },
    { q: "Is our internal company data secure?", a: "Yes. Nakutal operates on a zero-trust architecture with end-to-end encryption, regular SOC 2 audits, and strict role-based access controls." }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      
      {/* SECTION 1: NAVIGATION */}
      <nav className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20">
              <Box className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Nakutal<span className="text-blue-600">.AI</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">Platform</a>
            <a href="#showcase" className="hover:text-blue-600 transition-colors">Solutions</a>
            <a href="#calculator" className="hover:text-blue-600 transition-colors">ROI Calculator</a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
          </div>

          <a href="#waitlist" className="px-5 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-blue-600 transition-all font-semibold text-sm shadow-sm">
            Request Access
          </a>
        </div>
      </nav>

      {/* SECTION 2: HERO (Split Screen Layout) */}
      <section className="pt-36 pb-20 px-6 max-w-7xl mx-auto min-h-[85vh] flex items-center">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen IT Asset Intelligence
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6">
              The command center for every <span className="text-blue-600">laptop, license, and device</span> you own.
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Eliminate lost remote hardware, reclaim thousands in ghost software subscriptions, and predict equipment failures before they derail your team.
            </p>

            <form id="waitlist" onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
              {submitted ? (
                <div className="w-full p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Our team will reach out shortly!
                </div>
              ) : (
                <>
                  <input 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder="Enter work email" 
                    required 
                    className="flex-1 bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3.5 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all text-sm"
                  />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all shrink-0">
                    Get Access <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </form>
          </motion.div>

          {/* Right Hero UI Panel Mockup */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-5">
            <div className="bg-slate-900 rounded-2xl p-5 shadow-2xl border border-slate-800 text-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                </div>
                <span className="text-xs font-mono text-slate-400">Live Asset Console</span>
              </div>

              {/* Search Bar Visual */}
              <div className="bg-slate-800 rounded-lg p-2.5 flex items-center gap-2 text-xs text-slate-400 mb-4 border border-slate-700">
                <Search className="w-4 h-4 text-blue-400" />
                <span>Search by serial, user, or license key...</span>
              </div>

              {/* Live Rows */}
              <div className="space-y-2.5">
                <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg"><Laptop className="w-4 h-4" /></div>
                    <div>
                      <div className="text-xs font-bold text-white">MacBook Pro 16" (M3)</div>
                      <div className="text-[10px] text-slate-400">Assigned: Sarah Jenkins (Design)</div>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">Healthy</span>
                </div>

                <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg"><CreditCard className="w-4 h-4" /></div>
                    <div>
                      <div className="text-xs font-bold text-white">Figma Enterprise (12 Seats)</div>
                      <div className="text-[10px] text-slate-400">4 Unused seats detected</div>
                    </div>
                  </div>
                  <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full">Auto-Reclaim</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 3: METRICS TICKER BAR */}
      <section className="py-10 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-extrabold text-slate-900">99.8%</div>
            <div className="text-xs font-medium text-slate-500 mt-1">Asset Audit Accuracy</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-blue-600">30 Min</div>
            <div className="text-xs font-medium text-slate-500 mt-1">Average Onboarding Setup</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">$350+</div>
            <div className="text-xs font-medium text-slate-500 mt-1">Saved Per Employee / Year</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-blue-600">0%</div>
            <div className="text-xs font-medium text-slate-500 mt-1">Unreturned Offboarding Laptops</div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TABBED INTERACTIVE PRODUCT TOUR */}
      <section id="showcase" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Complete Visibility Across Your Tech Stack</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Select a capability to see how Nakutal automates daily IT operations.</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: 'hardware', label: 'Hardware Fleet' },
            { id: 'saas', label: 'SaaS License Reclaimer' },
            { id: 'predictive', label: 'Predictive Health' },
            { id: 'offboarding', label: 'HR Offboarding' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Panel */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div>
                <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider">Module Spotlight</span>
                <h3 className="text-3xl font-bold text-slate-900 mt-2 mb-4">{tabData[activeTab].title}</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">{tabData[activeTab].desc}</p>
                
                <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-6">
                  <div>
                    <div className="text-2xl font-extrabold text-blue-600">{tabData[activeTab].stat}</div>
                    <div className="text-xs text-slate-500">{tabData[activeTab].metric}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-4 text-xs font-bold text-slate-500 uppercase">
                  <Zap className="w-4 h-4 text-blue-600" /> Automated System Action
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs text-slate-700 space-y-2">
                  <p className="text-emerald-600">✓ Connecting to corporate directory...</p>
                  <p className="text-slate-800">→ Analyzing active user tokens...</p>
                  <p className="text-blue-600">★ Action: {tabData[activeTab].title} verified.</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 5: BENTO BOX FEATURE GRID */}
      <section id="features" className="py-24 px-6 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Built for Modern IT & Finance Teams</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">An asymmetrical view of our platform's most powerful capabilities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bento Card 1 (Large - Spans 2 Columns) */}
            <div className="md:col-span-2 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              <QrCode className="w-10 h-10 text-blue-600 mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Mobile Smartphone Barcode Ingestion</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Turn any smartphone camera into an enterprise barcode scanner. Scan incoming laptop boxes in batches of 50 in under two minutes with automatic serial extraction.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                No external hardware required
              </div>
            </div>

            {/* Bento Card 2 (Standard) */}
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              <ShieldCheck className="w-10 h-10 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Warranty Expiration Alerts</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Receive automated alerts 30 days before manufacturer warranties end so you never pay out-of-pocket for hardware repairs.
              </p>
            </div>

            {/* Bento Card 3 (Standard) */}
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              <BarChart2 className="w-10 h-10 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Quarterly Budget Forecasts</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Predict exactly how many laptops and software seats you need to purchase next quarter based on your HR hiring pipeline.
              </p>
            </div>

            {/* Bento Card 4 (Large - Spans 2 Columns) */}
            <div className="md:col-span-2 bg-slate-900 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between">
              <div>
                <CreditCard className="w-10 h-10 text-blue-400 mb-6" />
                <h3 className="text-2xl font-bold mb-3">The "Ghost SaaS" Auto-Reclaimer</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Companies waste up to 30% of their software budget on abandoned seats. Nakutal identifies duplicate tools (like paying for both Zoom and Google Meet) and unused logins automatically.
                </p>
              </div>
              <div className="text-xs font-mono text-emerald-400">
                ⚡ Automatically saving companies an average of $2,000/month
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: INTERACTIVE ROI & SAVINGS CALCULATOR */}
      <section id="calculator" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-3xl p-8 lg:p-14 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold mb-4">Calculate Your Estimated Asset Waste</h2>
            <p className="text-blue-100 text-sm">Slide to your total company headcount to see estimated yearly loss from missing gear and unused SaaS.</p>
          </div>

          <div className="max-w-xl mx-auto bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-blue-100">Company Size (Employees)</span>
              <span className="text-2xl font-extrabold text-white">{teamSize} Employees</span>
            </div>
            
            <input 
              type="range" 
              min="20" 
              max="500" 
              value={teamSize} 
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full accent-white cursor-pointer h-2 bg-blue-900/50 rounded-lg mb-8"
            />

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10 text-center">
              <div>
                <div className="text-xs text-blue-200 mb-1">Estimated Yearly Waste</div>
                <div className="text-3xl font-extrabold text-amber-300">${(teamSize * 320).toLocaleString()}</div>
              </div>
              <div>
                <div className="text-xs text-blue-200 mb-1">Nakutal Yearly Net Savings</div>
                <div className="text-3xl font-extrabold text-emerald-300">${(teamSize * 280).toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: ACCORDION FAQ */}
      <section id="faq" className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-600">Everything you need to know about implementing Nakutal AI.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-2xl bg-white overflow-hidden">
              <button 
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-6 text-left font-bold text-slate-900 flex justify-between items-center hover:text-blue-600 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === index ? 'rotate-180 text-blue-600' : ''}`} />
              </button>
              {openFaq === index && (
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8: FINAL CTA & FOOTER */}
      <footer className="py-20 px-6 bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-6">Ready to regain control of your assets?</h2>
          <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
            Join forward-thinking IT and Finance leaders automating hardware and SaaS management.
          </p>

          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-base shadow-lg shadow-blue-600/30 transition-all inline-flex items-center gap-2 mb-16">
            Request Early Access Now <ArrowRight className="w-5 h-5" />
          </button>

          <div className="border-t border-slate-800 pt-8 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>&copy; 2026 Nakutal AI. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-slate-300 cursor-pointer">Privacy</span>
              <span className="hover:text-slate-300 cursor-pointer">Terms</span>
              <span className="hover:text-slate-300 cursor-pointer">Security</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;
