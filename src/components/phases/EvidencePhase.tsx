'use client';

import React from 'react';
import { CheckCircle, FileText, Video as VideoIcon, Map as MapIcon, Shield, Share2, Download } from 'lucide-react';

interface EvidencePhaseProps {
    onReset: () => void;
}

export function EvidencePhase({ onReset }: EvidencePhaseProps) {
    return (
        <div className="h-full flex flex-col items-center justify-center bg-zinc-950 p-8">

            <div className="max-w-3xl w-full">
                {/* Header */}
                <div className="text-center mb-12">
                    <img src="/flytbase-logo.svg" alt="FlytBase" className="h-6 w-auto mx-auto mb-6 opacity-70" />
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 mb-4">
                        <Shield className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Incident Resolved</h1>
                    <p className="text-zinc-400">Case #2492-AX • Duration: 4m 12s • Zone 4</p>
                </div>

                {/* Evidence Grid */}
                <div className="grid grid-cols-2 gap-6 mb-8">

                    {/* Primary Evidence Package */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-zinc-100 font-medium flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                                Legal Evidence Package
                            </h3>
                            <span className="bg-emerald-500/10 text-emerald-500 text-xs px-2 py-1 rounded font-mono">READY</span>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center gap-3 p-3 bg-zinc-950/50 rounded-lg border border-zinc-800/50">
                                <VideoIcon className="w-5 h-5 text-zinc-500" />
                                <div className="flex-1 overflow-hidden">
                                    <div className="text-sm text-zinc-300 truncate">Feed_Drone_01_raw.mp4</div>
                                    <div className="text-xs text-zinc-500 flex gap-2">
                                        <span>242 MB</span> <span>•</span> <span>Timestamped</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-zinc-950/50 rounded-lg border border-zinc-800/50">
                                <MapIcon className="w-5 h-5 text-zinc-500" />
                                <div className="flex-1 overflow-hidden">
                                    <div className="text-sm text-zinc-300 truncate">Telemetry_Log_Full.json</div>
                                    <div className="text-xs text-zinc-500 flex gap-2">
                                        <span>12 KB</span> <span>•</span> <span>GPS/Altitude</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-zinc-950/50 rounded-lg border border-zinc-800/50">
                                <FileText className="w-5 h-5 text-zinc-500" />
                                <div className="flex-1 overflow-hidden">
                                    <div className="text-sm text-zinc-300 truncate">AI_Analysis_Report.pdf</div>
                                    <div className="text-xs text-zinc-500 flex gap-2">
                                        <span>1.4 MB</span> <span>•</span> <span>Auto-Generated</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-4">
                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex-1 flex flex-col justify-center gap-4">
                            <h3 className="text-zinc-100 font-medium">Post-Incident Actions</h3>

                            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                                <Share2 className="w-4 h-4" />
                                Secure Share with Police
                            </button>

                            <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                                <Download className="w-4 h-4" />
                                Download Archive
                            </button>
                        </div>
                    </div>
                </div>

                <div className="text-center">
                    <button onClick={onReset} className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">
                        Return to Monitoring
                    </button>
                </div>

            </div>
        </div>
    );
}
