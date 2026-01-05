'use client';

import React, { useState } from 'react';
import { Video, Navigation, Gauge, Camera, MapPin, Crosshair, Target, AlertTriangle, Sun, Flashlight, Volume2, Grid, Maximize } from 'lucide-react';
import { useIncident } from '@/context/IncidentContext';

export function LiveFeed() {
    const { state, viewMode, setViewMode } = useIncident();
    const [thermalMode, setThermalMode] = useState(false);
    const [spotlightOn, setSpotlightOn] = useState(false);
    const [broadcasting, setBroadcasting] = useState(false);

    const isGrid = viewMode === 'grid';
    const mainDrone = state.drones.find(d => d.id === 'D01');
    const perimeterDrone = state.drones.find(d => d.id === 'D02');

    return (
        <div className="relative w-full bg-black rounded-xl border border-zinc-800 overflow-hidden group shadow-2xl aspect-video flex flex-col">

            {/* Main Feed Container */}
            <div className={`relative flex-1 flex ${isGrid ? 'gap-0.5 bg-zinc-900' : ''}`}>

                {/* FEED 1: Main Drone (Always Visible) */}
                <div className={`relative ${isGrid ? 'w-1/2' : 'w-full'} h-full bg-zinc-900 overflow-hidden`}>
                    {/* Simulated Video Background */}
                    <div className="absolute inset-0">
                        <div className={`absolute inset-0 bg-[url('/security-feed.jpg')] bg-cover bg-center ${thermalMode ? 'hue-rotate-180 saturate-50' : ''}`}></div>
                        <div className="scanline absolute inset-0 z-10"></div>
                        {spotlightOn && (
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_60%,_rgba(255,255,255,0.4)_0%,_transparent_40%)] z-5"></div>
                        )}
                    </div>

                    {/* HUD Overlay - Simplified if in Grid Mode */}
                    <div className="absolute inset-0 z-20 p-3 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <div className="flex gap-1.5 items-center">
                                <div className="bg-red-500/90 backdrop-blur text-white text-[9px] px-1.5 py-0.5 rounded font-mono tracking-tight flex items-center gap-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                    REC
                                </div>
                                <div className="bg-black/70 backdrop-blur text-zinc-300 text-[9px] px-1.5 py-0.5 rounded border border-white/10 font-mono">
                                    D01 • CAM
                                </div>
                                {thermalMode && !isGrid && (
                                    <div className="bg-orange-500/20 backdrop-blur text-orange-400 text-[9px] px-1.5 py-0.5 rounded border border-orange-500/30 font-mono">
                                        THERMAL
                                    </div>
                                )}
                                {broadcasting && (
                                    <div className="bg-red-500/20 backdrop-blur text-red-400 text-[9px] px-1.5 py-0.5 rounded border border-red-500/30 font-mono animate-pulse">
                                        🔊 BROADCASTING
                                    </div>
                                )}
                            </div>
                            {!isGrid && (
                                <div className="bg-black/70 backdrop-blur rounded border border-white/10 px-2 py-1 flex gap-3">
                                    <div className="flex items-center gap-1">
                                        <Gauge className="w-3 h-3 text-emerald-400" />
                                        <span className="text-white text-[10px] font-mono">{mainDrone?.altitude}m</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Navigation className="w-3 h-3 text-blue-400" />
                                        <span className="text-white text-[10px] font-mono">127°</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* AI Bounding Box - Covers both intruders */}
                        <div className="absolute top-[15%] left-[5%] w-[55%] h-[75%] pointer-events-none">
                            <div className="absolute inset-0 border-2 border-red-500/80 rounded shadow-[0_0_30px_rgba(239,68,68,0.5)] animate-pulse" />
                            <div className="absolute top-0 left-0 w-5 h-5 border-l-2 border-t-2 border-red-500" />
                            <div className="absolute top-0 right-0 w-5 h-5 border-r-2 border-t-2 border-red-500" />
                            <div className="absolute bottom-0 left-0 w-5 h-5 border-l-2 border-b-2 border-red-500" />
                            <div className="absolute bottom-0 right-0 w-5 h-5 border-r-2 border-b-2 border-red-500" />
                            {!isGrid && (
                                <div className="absolute -top-7 left-0 flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-red-500" />
                                    <span className="bg-red-500 text-white text-xs px-2 py-1 font-semibold rounded">2 INTRUDERS</span>
                                    <span className="bg-black/80 text-white text-xs px-2 py-1 font-mono rounded">98%</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* FEED 2: Perimeter Drone (Visible in Grid) */}
                {isGrid && (
                    <div className="relative w-1/2 h-full bg-zinc-925 overflow-hidden border-l border-zinc-800">
                        {perimeterDrone?.status === 'ACTIVE' ? (
                            <>
                                <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1563205764-6e129743ea81?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center grayscale mix-blend-screen"></div>
                                <div className="absolute inset-0 z-20 p-3">
                                    <div className="flex gap-1.5 items-center">
                                        <div className="bg-emerald-500/90 backdrop-blur text-white text-[9px] px-1.5 py-0.5 rounded font-mono tracking-tight flex items-center gap-1">
                                            LIVE
                                        </div>
                                        <div className="bg-black/70 backdrop-blur text-zinc-300 text-[9px] px-1.5 py-0.5 rounded border border-white/10 font-mono">
                                            D02 • PERIMETER
                                        </div>
                                    </div>
                                    <div className="absolute bottom-3 left-3 bg-black/50 px-2 py-1 rounded text-[10px] text-zinc-400 font-mono">
                                        SCANNING SECTOR 4...
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600 gap-2">
                                <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-zinc-500 animate-spin"></div>
                                <span className="text-[10px] font-mono tracking-wider">DEPLOYING D02...</span>
                            </div>
                        )}
                    </div>
                )}

            </div>


            {/* Bottom Controls Bar */}
            <div className="h-10 border-t border-zinc-800 bg-zinc-900/80 backdrop-blur flex justify-between items-center px-3">

                {/* Left: GPS */}
                <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-zinc-500" />
                    <span className="text-[10px] font-mono text-zinc-400">37.7749°N, 122.4194°W</span>
                </div>

                {/* Right: Controls */}
                <div className="flex gap-2">
                    {/* View Toggle */}
                    <button
                        onClick={() => setViewMode(viewMode === 'single' ? 'grid' : 'single')}
                        className={`text-[9px] px-2 py-1 rounded font-medium transition-all flex items-center gap-1.5 ${viewMode === 'grid' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'}`}
                    >
                        {viewMode === 'single' ? <Grid className="w-3 h-3" /> : <Maximize className="w-3 h-3" />}
                        {viewMode === 'single' ? 'Grid View' : 'Single Cam'}
                    </button>

                    <div className="w-px h-4 bg-zinc-700 mx-1"></div>

                    <button
                        onClick={() => setThermalMode(!thermalMode)}
                        className={`text-[9px] px-2 py-1 rounded font-medium transition-all flex items-center gap-1.5 ${thermalMode ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'}`}
                    >
                        <Sun className="w-3 h-3" />
                        Thermal
                    </button>
                    <button
                        onClick={() => setSpotlightOn(!spotlightOn)}
                        className={`text-[9px] px-2 py-1 rounded font-medium transition-all flex items-center gap-1.5 ${spotlightOn ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'}`}
                    >
                        <Flashlight className="w-3 h-3" />
                        Spotlight
                    </button>
                    <button
                        onClick={() => setBroadcasting(!broadcasting)}
                        className={`text-[9px] px-2 py-1 rounded font-medium transition-all flex items-center gap-1.5 ${broadcasting ? 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse' : 'bg-zinc-800 text-zinc-400 border border-zinc-700'}`}
                    >
                        <Volume2 className="w-3 h-3" />
                        Broadcast
                    </button>
                </div>
            </div>
        </div>
    );
}
