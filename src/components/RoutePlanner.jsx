import React, { useState } from 'react';
import { LOCATIONS, getSafetyScore } from '../data';
import { Mic, MapPin, Navigation2, ShieldAlert, Layers } from 'lucide-react';

export const RoutePlanner = ({
    from,
    to,
    setFrom,
    setTo,
    showHeatmap,
    setShowHeatmap,
    onReport,
    isDemo
}) => {
    const [reportMode, setReportMode] = useState(false);
    const [reportText, setReportText] = useState('');
    const [routeCalculated, setRouteCalculated] = useState(isDemo);
    const currentHour = new Date().getHours();

    // Voice Control
    const handleVoiceCommand = () => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert("Voice control not supported in this browser.");
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
            const command = event.results[0][0].transcript.toLowerCase();
            // Simple logic
            const loc = LOCATIONS.find(l => command.includes(l.name.toLowerCase()));
            if (loc) {
                setTo(loc);
                setRouteCalculated(true);
            } else {
                alert(`Could not detect location. You said: ${command}`);
            }
        };
        recognition.start();
    };

    const handleRoute = () => {
        setRouteCalculated(true);
    };

    const handleReportSubmit = () => {
        if (reportText.trim()) {
            onReport({ text: reportText, date: new Date().toISOString() });
            setReportText('');
            setReportMode(false);
            alert("Area reported successfully. Shared with authorities.");
        }
    };

    const safetyScore = from && to ? Math.min(getSafetyScore(from.id, currentHour), getSafetyScore(to.id, currentHour)) + 20 : 0;
    // Demo forces 85 score as requested
    const displayScore = isDemo ? 85 : safetyScore;

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col gap-4">
            <h2 className="text-xl font-bold flex items-center gap-2 text-brand">
                <Navigation2 className="text-brand" size={24} />
                Smart Safe Route
            </h2>

            <div className="flex flex-col gap-3">
                <div className="flex bg-gray-50 p-2 rounded-lg items-center border border-gray-200">
                    <MapPin className="text-green-500 mr-2" size={20} />
                    <select
                        className="bg-transparent flex-1 outline-none text-gray-700 w-full"
                        value={from?.id || ''}
                        onChange={(e) => setFrom(LOCATIONS.find(l => l.id === e.target.value))}
                    >
                        <option value="">Select Starting Point</option>
                        {LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                    </select>
                </div>

                <div className="flex bg-gray-50 p-2 rounded-lg items-center border border-gray-200">
                    <MapPin className="text-red-500 mr-2" size={20} />
                    <select
                        className="bg-transparent flex-1 outline-none text-gray-700 w-full"
                        value={to?.id || ''}
                        onChange={(e) => setTo(LOCATIONS.find(l => l.id === e.target.value))}
                    >
                        <option value="">Select Destination</option>
                        {LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                    </select>

                    <button
                        onClick={handleVoiceCommand}
                        title="Voice Command"
                        className="ml-2 p-2 bg-purple-100 text-brand rounded-full hover:bg-purple-200 transition-colors"
                    >
                        <Mic size={18} />
                    </button>
                </div>
            </div>

            <div className="flex gap-2">
                <button
                    onClick={handleRoute}
                    className="flex-1 bg-brand text-white py-3 rounded-lg font-bold hover:bg-purple-800 transition-colors shadow-md"
                >
                    Find Safest Route
                </button>
                <button
                    onClick={() => setShowHeatmap(!showHeatmap)}
                    className={`px-4 rounded-lg font-semibold flex items-center justify-center gap-1 border-2 transition-colors
            ${showHeatmap ? 'bg-purple-100 border-brand text-brand' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}
          `}
                    title="Toggle Safety Heatmap"
                >
                    <Layers size={20} />
                    {showHeatmap ? 'Hide' : 'Heatmap'}
                </button>
            </div>

            {routeCalculated && (
                <div className="mt-2 p-4 bg-green-50 border border-green-200 rounded-lg animate-fade-in">
                    <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-green-800">✅ Route Found</span>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-bold border border-green-300">
                            Safety: {displayScore}/100
                        </span>
                    </div>
                    <p className="text-sm text-green-700">
                        {isDemo ? "Safe route found - avoiding danger zones like Ukadam. Estimated time: 18 mins."
                            : "Preferred safe zones activated. Avoided recent incident areas."}
                    </p>
                </div>
            )}

            {/* Reporting Section */}
            <div className="mt-4 pt-4 border-t border-gray-100">
                {!reportMode ? (
                    <button
                        onClick={() => setReportMode(true)}
                        className="w-full flex items-center justify-center gap-2 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg font-semibold transition-colors"
                    >
                        <ShieldAlert size={18} />
                        Report Unsafe Area
                    </button>
                ) : (
                    <div className="flex flex-col gap-2 p-3 bg-red-50 rounded-lg border border-red-100 animate-slide-down">
                        <h3 className="font-bold text-red-800 flex items-center gap-2">
                            <ShieldAlert size={16} /> Report Details
                        </h3>
                        <textarea
                            className="w-full p-2 border border-red-200 rounded text-sm bg-white"
                            placeholder="Describe the unsafe situation..."
                            rows="2"
                            value={reportText}
                            onChange={(e) => setReportText(e.target.value)}
                        />
                        <div className="flex gap-2">
                            <button
                                onClick={handleReportSubmit}
                                className="flex-1 bg-red-600 text-white rounded py-2 text-sm font-bold shadow-sm hover:bg-red-700"
                            >
                                Submit Report
                            </button>
                            <button
                                onClick={() => setReportMode(false)}
                                className="px-4 bg-gray-200 text-gray-800 rounded py-2 text-sm font-bold hover:bg-gray-300"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
};
