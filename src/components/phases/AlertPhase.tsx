'use client';

import React, { useEffect, useState } from 'react';
import { AlertTriangle, Users, Scan, ShieldCheck, ArrowRight } from 'lucide-react';

interface AlertPhaseProps {
    onAcknowledge: () => void;
}

export function AlertPhase({ onAcknowledge }: AlertPhaseProps) {
    const [timer, setTimer] = useState(0);

    // Simulate elapsed time since trigger (02:34:08 AM)
    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Auto-launch when countdown reaches 0
    useEffect(() => {
        if (timer >= 60) {
            onAcknowledge();
        }
    }, [timer, onAcknowledge]);

    return (
        <div className="h-full w-full flex flex-col items-center justify-center relative overflow-hidden bg-black">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-black to-black animate-pulse-red opacity-50"></div>
            <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>

            <div className="z-10 flex flex-col items-center max-w-2xl w-full p-8 rounded-2xl border border-red-500/30 bg-black/80 backdrop-blur-xl shadow-[0_0_50px_rgba(239,68,68,0.2)]">

                {/* FlytBase Logo */}
                <img src="/flytbase-logo.svg" alt="FlytBase" className="h-6 w-auto mb-4 opacity-80" />

                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="text-red-500 font-mono tracking-widest text-sm">SECURITY ALERT • 02:34:08 AM</span>
                </div>

                <h1 className="text-5xl font-bold text-white mb-2 tracking-tight text-center">
                    MOTION DETECTED
                </h1>
                <p className="text-zinc-500 text-lg mb-8">Zone 4: Luxury Auto Dock</p>

                {/* AI Assessment Card */}
                <div className="w-full bg-zinc-900/80 rounded-xl border border-zinc-800 p-6 mb-8 flex items-center justify-between">
                    <div className="flex gap-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-red-500/10 rounded-lg">
                                <Users className="w-6 h-6 text-red-500" />
                            </div>
                            <div>
                                <div className="text-zinc-400 text-xs uppercase tracking-wider font-semibold mb-1">Detected</div>
                                <div className="text-white font-medium text-lg">2 Individuals</div>
                            </div>
                        </div>
                        <div className="w-px h-12 bg-zinc-800"></div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-red-500/10 rounded-lg">
                                <Scan className="w-6 h-6 text-red-500" />
                            </div>
                            <div>
                                <div className="text-zinc-400 text-xs uppercase tracking-wider font-semibold mb-1">Identity</div>
                                <div className="text-white font-medium text-lg">Unauthorized</div>
                            </div>
                        </div>
                    </div>

                    <div className="text-right">
                        <div className="text-zinc-500 text-xs font-mono mb-1">Confidence</div>
                        <div className="text-emerald-500 text-2xl font-bold font-mono">98%</div>
                    </div>
                </div>

                {/* Live Snippet (Static Image for now) */}
                <div className="w-full h-48 bg-zinc-900 rounded-lg border border-zinc-800 mb-8 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-60 grayscale mix-blend-luminosity"></div>
                    <div className="scanline absolute inset-0"></div>
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded font-mono animate-pulse">LIVE</div>

                    {/* Bounding Box Overlay */}
                    <div className="absolute top-1/2 left-1/3 w-20 h-32 border border-red-500 rounded-sm -translate-y-8"></div>
                </div>

                {/* Actions */}
                <div className="w-full flex gap-4 items-center">
                    <button
                        onClick={onAcknowledge}
                        className="flex-[2] bg-white hover:bg-zinc-200 text-black font-semibold py-4 rounded-xl transition-all transform active:scale-95 flex items-center justify-center gap-2 group"
                    >
                        <div className="relative">
                            <ShieldCheck className="w-5 h-5 transition-transform group-hover:scale-110" />
                            <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-0 group-hover:opacity-20"></div>
                        </div>
                        <span>Verify & Launch Response</span>
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>

                    <button
                        className="flex-1 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-600 text-zinc-400 font-medium py-4 rounded-xl transition-all"
                        onClick={() => setTimer(-1)}
                    >
                        {timer === -1 ? 'Monitoring Resumed' : 'False Alarm / Stand Down'}
                    </button>

                    {timer !== -1 && (
                        <div className="flex flex-col items-center justify-center relative w-14 h-14">
                            {/* SVG Countdown Ring */}
                            <svg className="absolute inset-0 w-full h-full -rotate-90">
                                <circle cx="28" cy="28" r="26" stroke="#3f3f46" strokeWidth="2" fill="none" />
                                <circle
                                    cx="28" cy="28" r="26"
                                    stroke="#ef4444" strokeWidth="2" fill="none"
                                    strokeDasharray="163"
                                    strokeDashoffset={163 - (163 * timer) / 60}
                                    className="transition-all duration-1000 ease-linear"
                                />
                            </svg>
                            <span className="text-zinc-300 font-mono text-sm font-bold z-10">{60 - timer > 0 ? 60 - timer : 0}s</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
