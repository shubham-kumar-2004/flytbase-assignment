'use client';

import React from 'react';
import { Film, Image as ImageIcon, FileJson, CheckCircle } from 'lucide-react';

export function EvidenceFilmstrip() {
    return (
        <div className="absolute bottom-3 left-3 z-30 pointer-events-none">
            <div className="flex items-end gap-2">
                <div className="bg-black/80 backdrop-blur rounded px-2 py-1 text-[10px] text-zinc-400 uppercase tracking-wider mb-1 flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    <span>Evidence: <span className="text-emerald-400">12 items</span></span>
                </div>

                <div className="flex gap-1.5 p-1">
                    {/* Item 1 (Newest) */}
                    <div className="w-16 h-12 bg-zinc-900 border border-emerald-500/50 rounded overflow-hidden relative group">
                        <Film className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                        <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                        <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur px-1 py-0.5 flex justify-center">
                            <span className="text-[7px] text-white font-mono">PERSON</span>
                        </div>
                    </div>

                    {/* Item 2 */}
                    <div className="w-16 h-12 bg-zinc-900 border border-zinc-700/50 rounded overflow-hidden relative opacity-70 group">
                        <ImageIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur px-1 py-0.5 flex justify-center">
                            <span className="text-[7px] text-zinc-300 font-mono">VEHICLE</span>
                        </div>
                    </div>

                    {/* Item 3 */}
                    <div className="w-16 h-12 bg-zinc-900 border border-zinc-700/50 rounded overflow-hidden relative opacity-40 group">
                        <FileJson className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur px-1 py-0.5 flex justify-center">
                            <span className="text-[7px] text-zinc-500 font-mono">FACE_ID</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
