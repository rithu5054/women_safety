import React, { useState } from 'react';
import { AlertCircle, Phone, MapPin, Share2 } from 'lucide-react';

export const SOSButton = ({ customClass = '' }) => {
    const [showPopup, setShowPopup] = useState(false);
    const [isSent, setIsSent] = useState(false);

    // Store in simple state for demo, though requested local storage
    const emergencyContacts = JSON.parse(localStorage.getItem('emergencyContacts')) || [
        { name: "Police", number: "100" },
        { name: "Women Helpline", number: "1091" },
        { name: "Family", number: "+91 98765 43210" }
    ];

    const handleSOS = () => {
        setShowPopup(true);
        // Simulate slight delay for sending
        setTimeout(() => {
            setIsSent(true);
        }, 800);
    };

    const closeSOS = () => {
        setShowPopup(false);
        setIsSent(false); // reset
    };

    return (
        <>
            <button
                onClick={handleSOS}
                className={`bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-bold shadow-[0_0_15px_rgba(220,38,38,0.7)] flex items-center justify-center gap-2 transition-all transform hover:scale-105 uppercase tracking-wide border-2 border-red-400 ${customClass}`}
            >
                <AlertCircle size={22} className="animate-pulse" />
                S O S
            </button>

            {/* SOS Popup Modal */}
            {showPopup && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-scale-in">
                        {/* Header */}
                        <div className={`p-6 text-center text-white ${isSent ? 'bg-red-600' : 'bg-orange-500'}`}>
                            <AlertCircle size={48} className={`mx-auto mb-2 ${isSent ? 'animate-bounce' : 'animate-pulse'}`} />
                            <h2 className="text-2xl font-bold uppercase tracking-widest">
                                {isSent ? 'Alert Sent!' : 'Sending SOS...'}
                            </h2>
                            {isSent && <p className="text-red-100 font-medium mt-1">Family and police notified</p>}
                        </div>

                        {/* Body */}
                        <div className="p-6 bg-gray-50 flex flex-col gap-4">
                            <h4 className="text-gray-500 font-bold text-xs uppercase tracking-wider mb-1">Emergency Contacts Alerted</h4>
                            <div className="flex flex-col gap-3">
                                {emergencyContacts.map((contact, i) => (
                                    <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200">
                                        <div className="bg-red-100 p-2 rounded-full text-red-600">
                                            <Phone size={18} />
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-800">{contact.name}</div>
                                            <div className="text-sm text-gray-500">{contact.number}</div>
                                        </div>
                                        {isSent && <div className="ml-auto text-green-500 text-xs font-bold">✓ Sent</div>}
                                    </div>
                                ))}
                            </div>

                            <div className="h-px bg-gray-200 my-2"></div>

                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors">
                                <MapPin size={20} />
                                Share Live Location
                            </button>

                            <button
                                onClick={closeSOS}
                                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-xl transition-colors"
                            >
                                Mark as Safe / Disarm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
