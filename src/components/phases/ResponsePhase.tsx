'use client';

import React, { useState, useEffect } from 'react';
import { Signal, Database, Clock, Shield } from 'lucide-react';
import { LiveFeed } from '@/components/dashboard/LiveFeed';
import { TacticalMap } from '@/components/dashboard/TacticalMap';
import { IncidentTimeline } from '@/components/dashboard/IncidentTimeline';
import { DroneFleetStatus } from '@/components/dashboard/DroneFleetStatus';
import { EvidenceFilmstrip } from '@/components/dashboard/EvidenceFilmstrip';

interface ResponsePhaseProps {
    onResolve: () => void;
}

function formatMissionTime(seconds: number): string {
    const baseHour = 2;
    const baseMinute = 34;
    const baseSecond = 8;
    const totalSeconds = baseSecond + seconds;
    const totalMinutes = baseMinute + Math.floor(totalSeconds / 60);
    const displaySeconds = totalSeconds % 60;
    const displayMinutes = totalMinutes % 60;
    const displayHour = baseHour + Math.floor(totalMinutes / 60);
    return `${String(displayHour).padStart(2, '0')}:${String(displayMinutes).padStart(2, '0')}:${String(displaySeconds).padStart(2, '0')}`;
}

export function ResponsePhase({ onResolve }: ResponsePhaseProps) {
    const [dispatched, setDispatched] = useState(false);
    const [simulationTime, setSimulationTime] = useState(40);

    useEffect(() => {
        const interval = setInterval(() => {
            setSimulationTime((prev) => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex-1 flex flex-col h-full bg-zinc-950 relative overflow-hidden">

            {/* HEADER */}
            <header className="h-14 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-900/80 backdrop-blur-md z-20">
                <div className="flex items-center gap-5">
                    <img src="/flytbase-logo.svg" alt="FlytBase" className="h-6 w-auto" />
                    <div className="h-5 w-px bg-zinc-700" />
                    <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-red-400 text-sm font-semibold tracking-wide uppercase">Active Intrusion</span>
                    </div>
                    <div className="h-5 w-px bg-zinc-700" />
                    <span className="text-zinc-100 text-sm font-medium">Case #2492-AX</span>
                    <span className="text-zinc-500 text-sm">• Luxury Auto Dock</span>
                </div>

                <div className="flex items-center gap-3 bg-zinc-800/60 px-4 py-1.5 rounded-full border border-zinc-700">
                    <Clock className="w-4 h-4 text-zinc-400" />
                    <span className="text-sm font-mono text-white">{formatMissionTime(simulationTime)} AM</span>
                </div>

                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-4 text-xs text-zinc-400">
                        <div className="flex items-center gap-1.5">
                            <Signal className="w-3.5 h-3.5 text-emerald-500" />
                            <span>LINK OK</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Database className="w-3.5 h-3.5 text-emerald-500" />
                            <span>REC</span>
                        </div>
                    </div>
                    <button
                        onClick={onResolve}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-5 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                        <Shield className="w-4 h-4" />
                        Resolve Incident
                    </button>
                </div>
            </header>

            {/* MAIN DASHBOARD - 2 Column Layout */}
            <div className="flex-1 p-4 flex gap-4 overflow-hidden">

                {/* LEFT: Live Feed (Takes most space) */}
                <div className="flex-1 flex flex-col gap-4 min-w-0">
                    {/* Live Feed - Hero element */}
                    <LiveFeed />

                    {/* Bottom Row: Map + Drone Status */}
                    <div className="flex gap-4 flex-1">
                        <div className="flex-1">
                            <TacticalMap />
                        </div>
                        <div className="w-80">
                            <DroneFleetStatus />
                        </div>
                    </div>
                </div>

                {/* RIGHT: Timeline Panel */}
                <div className="w-96 flex-shrink-0">
                    <IncidentTimeline
                        onDispatch={() => setDispatched(true)}
                        dispatched={dispatched}
                        simulationTime={simulationTime}
                    />
                </div>
            </div>

            {/* Evidence Strip */}
            <EvidenceFilmstrip />
        </div>
    );
}
