export const LOCATIONS = [
    { id: 'rs_puram', name: 'RS Puram', lat: 11.0085, lng: 76.9467, baseSafetyScore: 90, zone: 'green' },
    { id: 'saibaba_colony', name: 'Saibaba Colony', lat: 11.0267, lng: 76.9450, baseSafetyScore: 85, zone: 'green' },
    { id: 'gandhipuram', name: 'Gandhipuram', lat: 11.0183, lng: 76.9725, baseSafetyScore: 65, zone: 'yellow' },
    { id: 'peelamedu', name: 'Peelamedu', lat: 11.0245, lng: 77.0050, baseSafetyScore: 60, zone: 'yellow' },
    { id: 'ukadam', name: 'Ukadam', lat: 10.9922, lng: 76.9631, baseSafetyScore: 40, zone: 'red' },
    { id: 'singanallur', name: 'Singanallur', lat: 10.9997, lng: 77.0261, baseSafetyScore: 45, zone: 'red' }
];

export const SAFE_CHECKPOINTS = [
    { id: 'p1', type: 'police', name: 'B2 Police Station', lat: 11.0100, lng: 76.9500 },
    { id: 'p2', type: 'police', name: 'Gandhipuram Police Station', lat: 11.0190, lng: 76.9700 },
    { id: 's1', type: 'shop', name: '24/7 Pharmacy', lat: 11.0250, lng: 76.9460 },
    { id: 's2', type: 'shop', name: 'All Night Store', lat: 11.0230, lng: 77.0000 }
];

export const INCIDENT_REPORTS = [
    "⚠️ Incident reported near Ukadam (2 hours ago)",
    "🚓 Police patrol increased in Singanallur due to a recent report",
    "💡 Street lights successfully repaired in RS Puram",
    "✅ All clear in Saibaba Colony - High safety score",
];

export const getSafetyScore = (locationId, currentHour) => {
    const loc = LOCATIONS.find(l => l.id === locationId);
    if (!loc) return 0;
    let score = loc.baseSafetyScore;
    // Night reduces score by 20
    if (currentHour >= 20 || currentHour <= 5) {
        score = Math.max(0, score - 20);
    }
    return score;
};

export const getZoneColor = (score) => {
    if (score >= 80) return 'green';
    if (score >= 50) return 'yellow';
    return 'red';
};
