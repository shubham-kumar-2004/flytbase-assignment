'use client';

import React from 'react';
import { PlaneTakeoff } from 'lucide-react';

export function TacticalMap() {
    return (
        <div className="h-48 grid grid-cols-2 gap-4">
            {/* Map */}
            <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 relative overflow-hidden bg-grid-pattern">
                <div className="absolute top-3 left-3 z-10 bg-zinc-900/80 backdrop-blur border border-zinc-700 px-2 py-1 rounded text-xs text-zinc-300">
                    Tactical View
                </div>

                {/* Simulated Map Elements */}
                {/* Building */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-zinc-700/50 rounded-sm rotate-12"></div>

                {/* Drone 1 Icon */}
                <div className="absolute top-[40%] left-[45%] w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)] z-20"></div>
                <div className="absolute top-[40%] left-[45%] w-24 h-24 border border-blue-500/20 rounded-full transform -translate-x-10 -translate-y-10"></div>

                {/* Intruder Icon */}
                <div className="absolute top-[42%] left-[48%] w-3 h-3 bg-red-500 rotate-45 z-20"></div>

                {/* Drone 2 (Launching) */}
                <div className="absolute bottom-4 right-10 w-3 h-3 bg-emerald-500 rounded-full z-20 animate-pulse"></div>
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <path d="M 280 120 L 250 80" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" fill="none"></path>
                </svg>
            </div>

            {/* Drone 2 Deployment Status (Phase 2 Focus) */}
            <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-zinc-100 text-sm font-medium">Drone-02 (Perimeter)</h3>
                        <p className="text-zinc-500 text-xs mt-1">Autonomous Launch Sequence</p>
                    </div>
                    <PlaneTakeoff className="w-4 h-4 text-emerald-500" />
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between text-xs text-zinc-400">
                        <span>Status</span>
                        <span className="text-emerald-400">En Route</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full w-2/3"></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                        <span>ETA: 14s</span>
                        <span>DIST: 120m</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
