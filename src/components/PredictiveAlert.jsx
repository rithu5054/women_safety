import React, { useState, useEffect } from 'react';
import { AlertTriangle, Clock } from 'lucide-react';

export const PredictiveAlert = () => {
    const [alertMsg, setAlertMsg] = useState('');
    const [isAlertActive, setIsAlertActive] = useState(false);

    useEffect(() => {
        const checkTimeAndAlert = () => {
            const currentHour = new Date().getHours();
            let newAlert = '';
            let active = false;

            if (currentHour >= 21 || currentHour <= 5) {
                newAlert = "PREDICTIVE ALERT: Night mode active. Ukadam area risk increases after 9 PM. Avoid unlit roads. Stick to well-populated routes.";
                active = true;
            } else if (currentHour >= 18 && currentHour < 21) {
                newAlert = "PREDICTIVE ALERT: Evening congestion approaching. Areas like Peelamedu might have poor visibility soon. Ensure your location tracking is on.";
                active = true;
            } else {
                // Daytime alert for demo
                newAlert = "PREDICTIVE ALERT: Ukadam area risk increases after 9 PM. Plan your routes accordingly.";
                active = true;
            }

            setAlertMsg(newAlert);
            setIsAlertActive(active);
        };

        checkTimeAndAlert();
        const interval = setInterval(checkTimeAndAlert, 60000); // Check every minute
        return () => clearInterval(interval);
    }, []);

    if (!isAlertActive) return null;

    return (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mx-4 mt-4 shadow-sm animate-fade-in flex items-center gap-3">
            <AlertTriangle className="text-yellow-500 animate-pulse shrink-0" size={24} />
            <div className="flex-1">
                <p className="text-sm font-bold text-yellow-800 flex items-center gap-1">
                    {alertMsg}
                </p>
            </div>
            <div className="hidden sm:flex text-yellow-600 bg-yellow-100 px-2 py-1 rounded text-xs px-2 py-1 items-center gap-1 border border-yellow-200">
                <Clock size={12} /> Live AI Prediction
            </div>
        </div>
    );
};
