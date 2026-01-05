'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
    Users, Scan, Sparkles, ShieldCheck, ArrowRight, Siren, FileVideo, MapPin,
    CheckCircle, ExternalLink, Plane, Eye, Radio, Clock, Camera, Shield
} from 'lucide-react';
import { useIncident } from '@/context/IncidentContext';

interface TimelineEvent {
    id: string;
    time: string;
    timeOffset: number; // seconds from 2:34:08
    title: string;
    description?: string;
    type: 'system' | 'drone' | 'operator' | 'ai' | 'action';
    icon: React.ElementType;
    status: 'past' | 'current' | 'future';
}

const SCENARIO_EVENTS: Omit<TimelineEvent, 'status'>[] = [
    {
        id: 'e1',
        time: '02:34:08 AM',
        timeOffset: 0,
        title: 'Motion + CCTV Triggered',
        description: 'AI validates: 2 individuals, not authorized personnel',
        type: 'system',
        icon: Scan,
    },
    {
        id: 'e2',
        time: '02:34:25 AM',
        timeOffset: 17,
        title: 'Drone Auto-Launches',
        description: 'From rooftop dock (automated charging station)',
        type: 'drone',
        icon: Plane,
    },
    {
        id: 'e3',
        time: '02:34:48 AM',
        timeOffset: 40,
        title: 'Operator Alert Received',
        description: 'Initial AI assessment delivered',
        type: 'operator',
        icon: Eye,
    },
    {
        id: 'e4',
        time: '02:35:15 AM',
        timeOffset: 67,
        title: 'Live Feed Confirms Intrusion',
        description: '2 individuals near high-value section',
        type: 'drone',
        icon: Camera,
    },
    {
        id: 'e5',
        time: '02:35:45 AM',
        timeOffset: 97,
        title: 'Additional Drones Deployed',
        description: 'Perimeter scan + evidence capture initiated',
        type: 'operator',
        icon: Radio,
    },
    {
        id: 'e6',
        time: '02:36:20 AM',
        timeOffset: 132,
        title: 'Security Team Dispatched',
        description: 'Live intel: location, count, movement patterns',
        type: 'action',
        icon: ShieldCheck,
    },
    {
        id: 'e7',
        time: '02:37:05 AM',
        timeOffset: 177,
        title: 'Police Notified',
        description: 'Real-time video feed + GPS coordinates shared',
        type: 'action',
        icon: Siren,
    },
    {
        id: 'e8',
        time: '02:38:00 AM',
        timeOffset: 232,
        title: 'Evidence Package Complete',
        description: 'All activity documented, AI-tagged evidence secured',
        type: 'system',
        icon: FileVideo,
    },
];

interface IncidentTimelineProps {
    onDispatch: () => void;
    dispatched: boolean;
    simulationTime: number; // seconds since 2:34:08
}

export function IncidentTimeline({ onDispatch, dispatched, simulationTime }: IncidentTimelineProps) {
    const { deployDrone2, setViewMode } = useIncident();
    const scrollRef = useRef<HTMLDivElement>(null);
    const [policeNotified, setPoliceNotified] = useState(false);

    // Compute which events should be visible based on simulation time
    const visibleEvents = SCENARIO_EVENTS.filter(e => e.timeOffset <= simulationTime).map(e => ({
        ...e,
        status: (e.timeOffset === Math.max(...SCENARIO_EVENTS.filter(ev => ev.timeOffset <= simulationTime).map(ev => ev.timeOffset)))
            ? 'current' as const
            : 'past' as const,
    }));

    // Auto-scroll when new events appear
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [visibleEvents.length, dispatched, policeNotified]);

    const getEventColor = (type: TimelineEvent['type'], status: TimelineEvent['status']) => {
        if (status === 'current') return 'text-blue-400 border-blue-500';
        switch (type) {
            case 'drone': return 'text-emerald-400 border-emerald-500/30';
            case 'operator': return 'text-yellow-400 border-yellow-500/30';
            case 'action': return 'text-orange-400 border-orange-500/30';
            case 'ai': return 'text-purple-400 border-purple-500/30';
            default: return 'text-zinc-400 border-zinc-700';
        }
    };

    const getNodeColor = (type: TimelineEvent['type'], status: TimelineEvent['status']) => {
        if (status === 'current') return 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]';
        switch (type) {
            case 'drone': return 'bg-emerald-500/50';
            case 'operator': return 'bg-yellow-500/50';
            case 'action': return 'bg-orange-500/50';
            case 'ai': return 'bg-purple-500/50';
            default: return 'bg-zinc-700';
        }
    };

    return (
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl flex flex-col h-full overflow-hidden">
            {/* Header */}
            <div className="p-2.5 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-zinc-500" />
                    <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">Live Timeline</span>
                </div>
                <span className="text-[9px] font-mono text-blue-400">{visibleEvents.length}/{SCENARIO_EVENTS.length} events</span>
            </div>

            {/* Timeline Feed */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-2.5 space-y-2">
                {visibleEvents.map((event) => {
                    const Icon = event.icon;
                    const colorClass = getEventColor(event.type, event.status);
                    const nodeColor = getNodeColor(event.type, event.status);

                    return (
                        <div
                            key={event.id}
                            className={`relative pl-4 border-l-2 ${event.status === 'current' ? 'border-blue-500/50' : 'border-zinc-800'} pb-2 ${event.status === 'current' ? 'animate-in fade-in slide-in-from-left-2 duration-500' : ''}`}
                        >
                            {/* Timeline Node */}
                            <div className={`absolute -left-[5px] top-0 w-2 h-2 rounded-full ${nodeColor}`}></div>

                            {/* Time */}
                            <span className={`text-[9px] font-mono ${event.status === 'current' ? 'text-blue-400 font-semibold' : 'text-zinc-500'}`}>
                                {event.time}
                            </span>

                            {/* Event Card */}
                            <div className={`mt-1 bg-zinc-900/80 border rounded p-2 ${event.status === 'current' ? 'border-blue-500/30' : 'border-zinc-800'}`}>
                                <div className="flex items-start gap-2">
                                    <Icon className={`w-3 h-3 mt-0.5 ${colorClass.split(' ')[0]}`} />
                                    <div className="flex-1 min-w-0">
                                        <p className={`text-[11px] font-medium ${event.status === 'current' ? 'text-zinc-100' : 'text-zinc-300'}`}>
                                            {event.title}
                                        </p>
                                        {event.description && (
                                            <p className="text-[10px] text-zinc-500 mt-0.5 leading-relaxed">
                                                {event.description}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* AI Recommendation (appears after event 4) */}
                {simulationTime >= 67 && simulationTime < 132 && !dispatched && (
                    <div className="mt-2 bg-gradient-to-b from-blue-500/10 to-transparent border border-blue-500/20 rounded-lg p-2">
                        <div className="flex items-center gap-1.5 mb-1">
                            <Sparkles className="w-2.5 h-2.5 text-blue-400" />
                            <span className="text-blue-200 text-[10px] font-medium">AI Recommendation</span>
                        </div>
                        <p className="text-zinc-300 text-[10px] leading-relaxed">
                            Deploy additional drones for perimeter coverage and dispatch security team immediately.
                        </p>
                        <div className="mt-2 space-y-1.5">
                            {/* Deploy Drone 2 Action */}
                            <button
                                onClick={() => {
                                    deployDrone2();
                                    setViewMode('grid');
                                }}
                                className="w-full bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 text-[10px] font-medium py-1.5 px-2 rounded flex items-center justify-between group transition-all"
                            >
                                <span className="flex items-center gap-1.5">
                                    <Plane className="w-3 h-3" />
                                    Deploy Perimeter Drone (D02)
                                </span>
                                <ExternalLink className="w-2.5 h-2.5" />
                            </button>

                            <button
                                onClick={onDispatch}
                                className="w-full bg-zinc-100 hover:bg-white text-black text-[10px] font-medium py-1.5 px-2 rounded flex items-center justify-between group transition-all"
                            >
                                <span className="flex items-center gap-1.5">
                                    <Shield className="w-3 h-3" />
                                    Dispatch Security Team
                                </span>
                                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                            </button>
                            {!policeNotified && (
                                <button
                                    onClick={() => setPoliceNotified(true)}
                                    className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-medium py-1.5 px-2 rounded flex items-center justify-between"
                                >
                                    <span className="flex items-center gap-1.5">
                                        <Siren className="w-3 h-3 text-orange-400" />
                                        Notify Police
                                    </span>
                                    <ExternalLink className="w-2.5 h-2.5 text-zinc-500" />
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Confirmations */}
                {dispatched && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-1.5 rounded text-[10px] flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3" />
                        Security Team Dispatched • ETA 2m
                    </div>
                )}
                {policeNotified && (
                    <div className="bg-orange-500/10 border border-orange-500/20 text-orange-400 p-1.5 rounded text-[10px] flex items-center gap-1.5">
                        <Siren className="w-3 h-3" />
                        Police Notified • Live Link Shared
                    </div>
                )}
            </div>

            {/* Footer: Evidence Status */}
            <div className="p-2 border-t border-zinc-800 bg-zinc-925">
                <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] text-zinc-500 uppercase tracking-wider font-semibold">Evidence</span>
                    <span className="text-[9px] text-emerald-500 font-mono">
                        {simulationTime >= 232 ? 'COMPLETE' : 'RECORDING'}
                    </span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-1">
                    <div
                        className="bg-emerald-500 h-1 rounded-full transition-all duration-1000"
                        style={{ width: `${Math.min((simulationTime / 232) * 100, 100)}%` }}
                    ></div>
                </div>
            </div>
        </div>
    );
}
