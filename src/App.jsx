import React, { useState } from 'react';
import { RoutePlanner } from './components/RoutePlanner';
import { MapView } from './components/MapView';
import { Chatbot } from './components/Chatbot';
import { SOSButton } from './components/SOSButton';
import { OfflineSection } from './components/OfflineSection';
import { PredictiveAlert } from './components/PredictiveAlert';
import { IncidentTicker } from './components/IncidentTicker';
import { LOCATIONS } from './data';
import {
  ShieldCheck, Home, Map, Navigation, AlertTriangle,
  ShieldAlert, MessageSquare, LayoutGrid, Search, Bell, User, Zap, ArrowRight, Menu
} from 'lucide-react';

const HeroBanner = ({ setActiveTab }) => (
  <div className="bg-[#0F172A] w-full rounded-3xl p-8 md:p-12 mb-8 relative overflow-hidden flex flex-col md:flex-row shadow-xl shrink-0 min-h-[min-content]">
    <div className="w-full md:w-[60%] lg:w-[55%] z-30 relative flex flex-col items-center md:items-start text-center md:text-left justify-center py-4">
      <div className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold mb-6 tracking-wider border border-white/10 shadow-sm backdrop-blur-sm">
        <Zap size={14} className="text-[#10B981]" /> AI-POWERED URBAN SAFETY
      </div>
      <div className="hero-text w-full flex flex-col items-center md:items-start mb-6 z-40">
        <h2 className="text-4xl sm:text-5xl md:text-[3.25rem] lg:text-[4rem] font-extrabold text-white mb-6 leading-[1.2] drop-shadow-lg">
          SMART CITIES.<br />
          <span className="text-[#10B981]">SAFE</span> NIGHTS.
        </h2>
        <p className="text-gray-200 text-lg sm:text-xl font-medium max-w-lg leading-relaxed drop-shadow-md">
          Every woman deserves to walk home safely — anytime, anywhere.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 z-40">
        <button
          onClick={() => setActiveTab('heatmap')}
          className="bg-[#10B981] hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-900/40"
        >
          Check Safety Map <ArrowRight size={18} />
        </button>
        <button
          onClick={() => setActiveTab('route')}
          className="bg-white/5 hover:bg-white/10 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center transition-colors border border-white/10"
        >
          Find Safe Route
        </button>
      </div>
    </div>
    <div className="md:w-[45%] hidden md:flex items-center justify-end z-10 pl-10">
      {/* Abstract Phone Graphic */}
      <div className="w-[280px] h-[360px] border-[6px] border-[#1E293B] rounded-[2.5rem] bg-[#0F172A] p-4 flex flex-col gap-4 relative shadow-2xl overflow-hidden before:content-[''] before:absolute before:inset-0 before:shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
        <div className="w-16 h-1.5 bg-[#334155] rounded-full mx-auto mb-1"></div>
        {/* Internal App Map Sim */}
        <div className="flex-1 bg-[#020617] rounded-2xl relative border border-[#1E293B] overflow-hidden">
          {/* Map dots */}
          <div className="absolute top-12 left-8 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.8)]"></div>
          <div className="absolute bottom-20 left-24 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_15px_rgba(250,204,21,0.8)]"></div>
          <div className="absolute top-24 right-10 w-3 h-3 bg-[#10B981] rounded-full shadow-[0_0_15px_rgba(16,185,129,0.8)]"></div>

          {/* Connection lines sim */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 20 20 Q 50 60 80 40" stroke="#10B981" strokeWidth="1" fill="none" strokeDasharray="2 2" />
          </svg>
        </div>
        {/* Bottom elements */}
        <div className="flex gap-2 h-14 pb-2">
          <div className="flex-1 bg-[#10B981]/20 rounded-xl border border-[#10B981]/30"></div>
          <div className="flex-1 bg-[#1E293B] rounded-xl border border-[#334155]"></div>
        </div>
      </div>
    </div>
    {/* Background Glows */}
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#10B981]/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/10 blur-[60px] rounded-full translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>
  </div>
);

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'heatmap', label: 'Safety Heatmap', icon: Map },
  { id: 'route', label: 'Safe Route', icon: Navigation },
  { id: 'report', label: 'Report Unsafe', icon: AlertTriangle },
  { id: 'emergency', label: 'Emergency Mode', icon: ShieldAlert },
  { id: 'sms', label: 'SMS Simulator', icon: MessageSquare },
  { id: 'admin', label: 'Admin Panel', icon: LayoutGrid },
];

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [fromLoc, setFromLoc] = useState(() => LOCATIONS.find(l => l.id === 'gandhipuram'));
  const [toLoc, setToLoc] = useState(() => LOCATIONS.find(l => l.id === 'rs_puram'));
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [reportedAreas, setReportedAreas] = useState(() => {
    return JSON.parse(localStorage.getItem('reportedAreas')) || [];
  });
  const [isDemo, setIsDemo] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleReport = (area) => {
    const updated = [...reportedAreas, area];
    setReportedAreas(updated);
    localStorage.setItem('reportedAreas', JSON.stringify(updated));
  };

  return (
    <div className="h-screen flex bg-white text-gray-900 font-sans overflow-hidden">

      {/* Sidebar - Desktop */}
      <aside className={`w-64 border-r border-gray-200 flex flex-col justify-between shrink-0 bg-white transition-transform z-40
        absolute lg:relative h-full ${mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div>
          <div className="h-[72px] flex items-center px-6 gap-3 border-b border-gray-100 lg:border-none">
            <ShieldCheck size={28} className="text-[#10B981]" />
            <span className="font-extrabold text-xl tracking-tight text-gray-800">SAFECITY AI</span>
            <button className="ml-auto lg:hidden" onClick={() => setMobileMenuOpen(false)}>×</button>
          </div>
          <nav className="px-4 py-4 flex flex-col gap-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-xl font-semibold text-[15px] transition-all ${isActive
                    ? 'bg-[#10B981]/10 text-[#10B981]'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                    }`}
                >
                  <Icon size={20} className={isActive ? "text-[#10B981]" : ""} />
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>
        <div className="mb-8 mx-6 text-center">
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div className="text-[10px] font-bold text-gray-500 mb-1 tracking-wider">SMART SAFETY NETWORK</div>
            <div className="text-[10px] text-gray-400">v1.0.0 Stable</div>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC]">
        {/* Topbar */}
        <header className="h-[72px] border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shrink-0 bg-white shadow-sm z-30">
          <div className="flex items-center gap-4 flex-1">
            <button className="lg:hidden text-gray-600" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="relative max-w-md w-full hidden sm:block">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search areas, safety scores..."
                className="w-full bg-gray-100/50 border border-gray-200 rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:border-[#10B981]/40 focus:bg-white transition-all focus:ring-2 focus:ring-[#10B981]/10"
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-gray-500 hover:text-gray-800 relative transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-gray-800 leading-tight">Civic Authority</div>
                <div className="text-[11px] text-gray-500 font-medium">Admin Level 4</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#10B981]/10 text-[#10B981] flex items-center justify-center border border-[#10B981]/20">
                <User size={18} />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-4 lg:p-8 pb-32">
          <div className="max-w-7xl mx-auto h-full">

            {activeTab === 'home' && (
              <div className="flex flex-col h-full animate-fade-in-up">
                <HeroBanner setActiveTab={setActiveTab} />

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-200 p-5 h-[400px] flex flex-col">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Map size={18} className="text-[#10B981]" /> Live Overview</h3>
                    <div className="flex-1 rounded-2xl overflow-hidden border border-gray-100 relative z-0">
                      {/* Disable map interactivity on home page slightly by wrapping it or just putting it as is */}
                      <MapView from={fromLoc} to={toLoc} showHeatmap={true} reportedAreas={reportedAreas} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-6">
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 flex flex-col items-center justify-center gap-4 h-full">
                      <h3 className="font-bold text-gray-800 w-full text-left">Quick Actions</h3>
                      <SOSButton customClass="w-full py-4 text-lg shadow-red-500/30" />
                      <button
                        onClick={() => setActiveTab('report')}
                        className="w-full py-3 bg-gray-50 hover:bg-gray-100 rounded-xl font-bold flex flex-col items-center justify-center gap-1 border border-gray-200 transition-colors text-gray-700"
                      >
                        <AlertTriangle size={20} className="text-orange-500" />
                        Report Unsafe Area
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {(activeTab === 'heatmap' || activeTab === 'route') && (
              <div className="h-[calc(100vh-160px)] flex flex-col lg:flex-row gap-6 animate-fade-in-up">
                <div className="w-full lg:w-2/3 bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden relative z-0">
                  <MapView
                    from={fromLoc}
                    to={toLoc}
                    showHeatmap={activeTab === 'heatmap' || showHeatmap}
                    reportedAreas={reportedAreas}
                  />
                </div>
                <div className="w-full lg:w-1/3 flex flex-col gap-5 overflow-y-auto hide-scrollbar pb-10">
                  <RoutePlanner
                    from={fromLoc}
                    to={toLoc}
                    setFrom={setFromLoc}
                    setTo={setToLoc}
                    showHeatmap={showHeatmap}
                    setShowHeatmap={setShowHeatmap}
                    onReport={handleReport}
                    isDemo={isDemo}
                  />
                  <OfflineSection />
                </div>
              </div>
            )}

            {activeTab === 'report' && (
              <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-200 p-8 animate-fade-in-up">
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-2 text-gray-800">
                  <AlertTriangle className="text-orange-500" /> Report Unsafe Area
                </h2>
                <p className="text-gray-500 mb-6">Your report helps keep the community safe. All submissions are monitored.</p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Select Area</label>
                    <select className="w-full border border-gray-300 rounded-xl p-3 focus:border-[#10B981] outline-none bg-gray-50">
                      <option>Select location...</option>
                      {LOCATIONS.map(l => <option key={l.id}>{l.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                    <textarea rows="4" className="w-full border border-gray-300 rounded-xl p-3 focus:border-[#10B981] outline-none bg-gray-50 placeholder-gray-400" placeholder="What happened or what is unsafe here?"></textarea>
                  </div>
                  <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors">
                    Submit Report Anonymous
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'emergency' && (
              <div className="max-w-md mx-auto h-[60vh] flex items-center justify-center animate-fade-in-up">
                <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-10 flex flex-col items-center gap-6 w-full text-center">
                  <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
                    <ShieldAlert size={48} className="text-red-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Emergency Mode</h2>
                    <p className="text-sm text-gray-500">Tap the button below to instantly alert authorities and emergency contacts.</p>
                  </div>
                  <SOSButton customClass="w-full py-4 text-2xl shadow-red-500/40 shadow-xl" />
                </div>
              </div>
            )}

            {activeTab === 'sms' && (
              <div className="max-w-2xl mx-auto animate-fade-in-up">
                <OfflineSection />
              </div>
            )}

            {activeTab === 'admin' && (
              <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-200 p-8 text-center animate-fade-in-up">
                <LayoutGrid size={48} className="text-gray-300 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Admin Panel</h2>
                <p className="text-gray-500">You need Level 5 clearance to access incident management.</p>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Global Elements */}
      <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-40 bg-white">
        <IncidentTicker />
      </div>
      <Chatbot />
    </div>
  );
}

export default App;
