import React from 'react';
import { INCIDENT_REPORTS } from '../data';
import { Radio } from 'lucide-react';

export const IncidentTicker = () => {
    return (
        <div className="bg-[#0F172A] text-gray-200 h-10 flex items-center overflow-hidden shrink-0 z-20 border-t border-[#1E293B]">
            <div className="bg-[#10B981] text-white font-bold h-full px-4 flex items-center shadow-[4px_0_10px_rgba(0,0,0,0.5)] whitespace-nowrap gap-2 uppercase tracking-wide text-xs relative z-10 w-44">
                <Radio size={16} className="animate-pulse" /> Live Updates
            </div>

            <div className="flex-1 relative overflow-hidden flex h-full items-center">
                <div className="absolute whitespace-nowrap animate-marquee flex items-center">
                    {INCIDENT_REPORTS.map((report, idx) => (
                        <React.Fragment key={idx}>
                            <span className="mx-8 font-medium text-sm text-yellow-300">
                                {report}
                            </span>
                            <span className="text-gray-500">•</span>
                        </React.Fragment>
                    ))}
                    {/* Duplicate for seamless looping */}
                    {INCIDENT_REPORTS.map((report, idx) => (
                        <React.Fragment key={`dup-${idx}`}>
                            <span className="mx-8 font-medium text-sm text-yellow-300">
                                {report}
                            </span>
                            <span className="text-gray-500">•</span>
                        </React.Fragment>
                    ))}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}} />
        </div>
    );
};
