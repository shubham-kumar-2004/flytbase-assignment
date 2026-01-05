'use client';

import React from 'react';
import { ShieldAlert, LayoutGrid, Map as MapIcon, History } from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="bg-zinc-950 text-zinc-400 font-sans antialiased h-screen w-screen overflow-hidden flex select-none">
      {/* SIDEBAR */}
      <aside className="w-16 h-full border-r border-zinc-800 flex flex-col items-center py-6 bg-zinc-925 z-20">
        <div className="mb-8">
          <span className="text-zinc-100 font-semibold tracking-tighter text-lg">FB</span>
        </div>

        <nav className="flex flex-col gap-6 w-full items-center">
          <button className="p-2 rounded-lg text-zinc-100 bg-zinc-800 ring-1 ring-zinc-700 shadow-lg group relative">
            <ShieldAlert className="w-5 h-5 text-red-500" />
            <span className="absolute left-10 bg-zinc-800 text-zinc-100 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
              Active Incident
            </span>
          </button>
          
          <button className="p-2 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 transition-colors">
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 transition-colors">
            <MapIcon className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 transition-colors">
            <History className="w-5 h-5" />
          </button>
        </nav>

        <div className="mt-auto flex flex-col gap-4 items-center">
          <div className="h-8 w-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center">
            <span className="text-xs font-medium text-zinc-300">OP</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-full relative">
        {children}
      </main>
    </div>
  );
}
