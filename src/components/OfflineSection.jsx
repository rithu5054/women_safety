import React from 'react';
import { WifiOff, Send, MessageSquare } from 'lucide-react';

export const OfflineSection = () => {
    return (
        <div className="bg-[#0F172A] text-white p-6 rounded-3xl shadow-sm border border-[#1E293B] flex flex-col h-full w-full lg:min-h-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-[#0F172A] to-slate-900">
            <h3 className="text-xl font-bold flex items-center gap-2 text-indigo-400 mb-3 tracking-wide">
                <WifiOff size={22} /> 📱 Offline Mode <span className="text-gray-400 text-xs ml-auto">- Without Internet</span>
            </h3>

            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                No signal? You can still get safe routes via SMS. Save this number to your contacts.
            </p>

            <div className="bg-gray-800 p-4 rounded-lg border border-gray-600 space-y-3">
                <div>
                    <span className="text-xs text-indigo-300 font-bold uppercase tracking-wider block mb-1">Step 1: Text Us</span>
                    <div className="bg-black/50 p-2 rounded text-sm font-mono text-green-400 flex items-center gap-2 break-all">
                        <MessageSquare size={14} className="text-gray-400 shrink-0" />
                        SAFETY [from] to [to] 👉 +91 98765 43210
                    </div>
                </div>

                <div>
                    <span className="text-xs text-indigo-300 font-bold uppercase tracking-wider block mb-1">Step 2: Example</span>
                    <div className="bg-blue-900/30 border border-blue-800 p-2 rounded text-sm text-blue-200">
                        "SAFETY Gandhipuram to RS Puram"
                    </div>
                </div>

                <div>
                    <span className="text-xs text-indigo-300 font-bold uppercase tracking-wider block mb-1">Step 3: Instant Reply</span>
                    <div className="bg-green-900/30 border border-green-800 p-2 rounded text-sm text-green-200 flex gap-2">
                        <BotIcon className="shrink-0 mt-0.5" />
                        "Safe route: Use Avinashi Road. Avoid Ukadam. Time 18 mins. Police: 100"
                    </div>
                </div>
            </div>
        </div>
    );
};

// Quick functional component inline for SVG
const BotIcon = ({ className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16" height="16"
        viewBox="0 0 24 24"
        fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        className={className}
    >
        <path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" ry="2" />
        <path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" />
    </svg>
);
