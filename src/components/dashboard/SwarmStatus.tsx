'use client';

import React from 'react';
import { Battery, Signal, Wind, Zap } from 'lucide-react';

export function SwarmStatus() {
    return (
        <div className="bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-xl p-3 flex items-center justify-between">

            {/* System Status */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                    <div className="text-zinc-100 text-xs font-medium">Swarm Health</div>
                    <div className="text-emerald-500 text-[10px] font-mono tracking-wider">OPTIMAL • 3 UNITS ACTIVE</div>
                </div>
            </div>

            <div className="h-8 w-px bg-zinc-800 mx-2"></div>

            {/* Aggregated Metrics */}
            <div className="flex gap-4">
                <div className="flex flex-col items-center">
                    <Battery className="w-3 h-3 text-zinc-500 mb-1" />
                    <span className="text-zinc-300 text-xs font-mono">82%</span>
                </div>
                <div className="flex flex-col items-center">
                    <Signal className="w-3 h-3 text-zinc-500 mb-1" />
                    <span className="text-zinc-300 text-xs font-mono">5G</span>
                </div>
                <div className="flex flex-col items-center">
                    <Wind className="w-3 h-3 text-zinc-500 mb-1" />
                    <span className="text-zinc-300 text-xs font-mono">Calm</span>
                </div>
            </div>

        </div>
    );
}
