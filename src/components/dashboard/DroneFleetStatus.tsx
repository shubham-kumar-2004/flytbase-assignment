'use client';

import React from 'react';
import {
    Navigation,
    Gauge,
    Signal,
    Battery,
    Thermometer,
    Wind,
    MapPin,
    Radio,
    Camera,
    RotateCcw
} from 'lucide-react';

interface DroneData {
    id: string;
    name: string;
    model: string;
    status: 'ACTIVE' | 'EN_ROUTE' | 'STANDBY' | 'RTH';
    battery: number;
    altitude: number;
    speed: number;
    heading: number;
    gimbalPitch: number;
    signalStrength: number;
    gps: { lat: number; lng: number };
    flightTime: string;
    distanceFromOperator: number;
}

const activeDrone: DroneData = {
    id: 'D01',
    name: 'Drone-01',
    model: 'DJI M300 RTK',
    status: 'ACTIVE',
    battery: 78,
    altitude: 23,
    speed: 4.2,
    heading: 127,
    gimbalPitch: -45,
    signalStrength: 94,
    gps: { lat: 37.7749, lng: -122.4194 },
    flightTime: '04:32',
    distanceFromOperator: 142,
};

const secondaryDrone: DroneData = {
    id: 'D02',
    name: 'Drone-02',
    model: 'DJI M30T',
    status: 'EN_ROUTE',
    battery: 92,
    altitude: 18,
    speed: 8.1,
    heading: 245,
    gimbalPitch: 0,
    signalStrength: 88,
    gps: { lat: 37.7751, lng: -122.4189 },
    flightTime: '00:47',
    distanceFromOperator: 120,
};

function TelemetryValue({
    icon: Icon,
    label,
    value,
    unit,
    highlight = false
}: {
    icon: React.ElementType;
    label: string;
    value: string | number;
    unit?: string;
    highlight?: boolean;
}) {
    return (
        <div className="flex items-center gap-2">
            <Icon className={`w-3 h-3 ${highlight ? 'text-emerald-400' : 'text-zinc-500'}`} />
            <div className="flex flex-col">
                <span className="text-[9px] text-zinc-500 uppercase tracking-wider">{label}</span>
                <span className={`text-xs font-mono ${highlight ? 'text-emerald-400' : 'text-zinc-200'}`}>
                    {value}{unit && <span className="text-zinc-500 ml-0.5">{unit}</span>}
                </span>
            </div>
        </div>
    );
}

function DroneCard({ drone, isPrimary = false }: { drone: DroneData; isPrimary?: boolean }) {
    const statusColors = {
        ACTIVE: 'bg-emerald-500',
        EN_ROUTE: 'bg-blue-500',
        STANDBY: 'bg-zinc-500',
        RTH: 'bg-orange-500',
    };

    return (
        <div className={`bg-zinc-900/80 backdrop-blur border rounded-xl p-3 ${isPrimary ? 'border-emerald-500/30' : 'border-zinc-800'}`}>
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${statusColors[drone.status]} ${drone.status === 'ACTIVE' ? 'animate-pulse' : ''}`} />
                    <span className="text-zinc-100 text-xs font-medium">{drone.name}</span>
                    <span className="text-zinc-600 text-[10px]">{drone.model}</span>
                </div>
                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${drone.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-400' :
                    drone.status === 'EN_ROUTE' ? 'bg-blue-500/10 text-blue-400' :
                        'bg-zinc-800 text-zinc-400'
                    }`}>
                    {drone.status.replace('_', ' ')}
                </span>
            </div>

            {/* Telemetry Grid */}
            <div className="grid grid-cols-4 gap-3 mb-3">
                <TelemetryValue icon={Gauge} label="ALT" value={drone.altitude} unit="m" highlight />
                <TelemetryValue icon={Navigation} label="SPD" value={drone.speed.toFixed(1)} unit="m/s" />
                <TelemetryValue icon={RotateCcw} label="HDG" value={`${drone.heading}°`} />
                <TelemetryValue icon={Camera} label="GMB" value={`${drone.gimbalPitch}°`} />
            </div>

            {/* Secondary Metrics */}
            <div className="flex items-center justify-between pt-2 border-t border-zinc-800/50">
                <div className="flex items-center gap-4">
                    {/* Battery */}
                    <div className="flex items-center gap-1.5">
                        <Battery className={`w-3 h-3 ${drone.battery > 50 ? 'text-emerald-400' : drone.battery > 20 ? 'text-yellow-400' : 'text-red-400'}`} />
                        <span className="text-xs font-mono text-zinc-300">{drone.battery}%</span>
                    </div>

                    {/* Signal */}
                    <div className="flex items-center gap-1.5">
                        <Signal className={`w-3 h-3 ${drone.signalStrength > 70 ? 'text-emerald-400' : 'text-yellow-400'}`} />
                        <span className="text-xs font-mono text-zinc-300">{drone.signalStrength}%</span>
                    </div>

                    {/* Flight Time */}
                    <div className="flex items-center gap-1.5">
                        <Radio className="w-3 h-3 text-zinc-500" />
                        <span className="text-xs font-mono text-zinc-400">{drone.flightTime}</span>
                    </div>
                </div>

                {/* Distance */}
                <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-zinc-500" />
                    <span className="text-[10px] font-mono text-zinc-500">{drone.distanceFromOperator}m</span>
                </div>
            </div>
        </div>
    );
}

export function DroneFleetStatus() {
    return (
        <div className="flex flex-col gap-3">
            {/* Environmental Context Bar */}
            <div className="bg-zinc-900/60 backdrop-blur border border-zinc-800 rounded-lg px-3 py-2 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Wind className="w-3.5 h-3.5 text-zinc-500" />
                        <span className="text-xs text-zinc-400">Wind: <span className="text-zinc-200 font-mono">4.2 m/s NW</span></span>
                    </div>
                    <div className="w-px h-4 bg-zinc-800" />
                    <div className="flex items-center gap-2">
                        <Thermometer className="w-3.5 h-3.5 text-zinc-500" />
                        <span className="text-xs text-zinc-400">Temp: <span className="text-zinc-200 font-mono">18°C</span></span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[10px] text-emerald-400 uppercase tracking-wider">Clear for Flight</span>
                </div>
            </div>

            {/* Drone Cards */}
            <DroneCard drone={activeDrone} isPrimary />
            <DroneCard drone={secondaryDrone} />
        </div>
    );
}
