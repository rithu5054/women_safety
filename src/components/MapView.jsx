import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Circle, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LOCATIONS, SAFE_CHECKPOINTS, getSafetyScore, getZoneColor } from '../data';

// Fix leaflet icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

// Custom Icons
const safeIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const policeIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

// Component to dynamically adjust map bounds
const MapBounds = ({ from, to }) => {
    const map = useMap();
    useEffect(() => {
        if (from && to) {
            const bounds = L.latLngBounds([from.lat, from.lng], [to.lat, to.lng]);
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [from, to, map]);
    return null;
};

export const MapView = ({ from, to, showHeatmap, reportedAreas }) => {
    const currentHour = new Date().getHours();

    // Create "smart" routing that curves to avoid bad zones (simulation)
    // For the demo: Gandhipuram to RS Puram avoiding Ukadam
    const getSimulatedRoute = () => {
        if (!from || !to) return [];

        // Add a waypoint to "avoid" red zones
        const waypoint = {
            lat: (from.lat + to.lat) / 2 + 0.015, // Curve upwards
            lng: (from.lng + to.lng) / 2
        };

        return [
            [from.lat, from.lng],
            [waypoint.lat, waypoint.lng],
            [to.lat, to.lng]
        ];
    };

    const routePositions = getSimulatedRoute();

    return (
        <MapContainer center={[11.0168, 76.9558]} zoom={13} className="h-full w-full rounded-xl">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapBounds from={from} to={to} />

            {/* Draw Zones */}
            {showHeatmap && LOCATIONS.map((loc) => {
                const score = getSafetyScore(loc.id, currentHour);
                const color = getZoneColor(score);
                return (
                    <Circle
                        key={loc.id}
                        center={[loc.lat, loc.lng]}
                        radius={1200}
                        pathOptions={{
                            color: color,
                            fillColor: color,
                            fillOpacity: 0.3,
                            weight: 1
                        }}
                    >
                        <Popup>
                            <div className="text-center">
                                <strong>{loc.name}</strong><br />
                                Safety Score: {score}/100<br />
                                Status: {color.toUpperCase()} Zone
                            </div>
                        </Popup>
                    </Circle>
                );
            })}

            {/* Draw Safe Checkpoints */}
            {SAFE_CHECKPOINTS.map((checkpoint) => (
                <Marker
                    key={checkpoint.id}
                    position={[checkpoint.lat, checkpoint.lng]}
                    icon={checkpoint.type === 'police' ? policeIcon : safeIcon}
                >
                    <Popup>
                        <strong>{checkpoint.name}</strong><br />
                        Type: {checkpoint.type.toUpperCase()}<br />
                        Safe Haven
                    </Popup>
                </Marker>
            ))}

            {/* Draw Route Line */}
            {routePositions.length > 0 && (
                <Polyline
                    positions={routePositions}
                    color="#10B981"
                    weight={6}
                    opacity={0.8}
                    dashArray="10, 10"
                />
            )}

            {/* Highlight From and To */}
            {from && (
                <Marker position={[from.lat, from.lng]}>
                    <Popup>Start: {from.name}</Popup>
                </Marker>
            )}
            {to && (
                <Marker position={[to.lat, to.lng]}>
                    <Popup>Destination: {to.name}</Popup>
                </Marker>
            )}
        </MapContainer>
    );
};
