'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// Types
type Phase = 'ALERT' | 'RESPONSE' | 'EVIDENCE';

interface DroneState {
    id: string;
    name: string;
    status: 'ACTIVE' | 'EN_ROUTE' | 'STANDBY' | 'RTH';
    battery: number;
    altitude: number;
    speed: number;
    thermalMode: boolean;
    spotlightOn: boolean;
    broadcasting: boolean;
}

interface IncidentState {
    phase: Phase;
    missionTime: number;
    dispatched: boolean;
    policeNotified: boolean;
    evidenceCount: number;
    drones: DroneState[];
}

interface IncidentContextType {
    state: IncidentState;
    viewMode: 'single' | 'grid';
    setViewMode: (mode: 'single' | 'grid') => void;
    setPhase: (phase: Phase) => void;
    dispatchSecurity: () => void;
    notifyPolice: () => void;
    deployDrone2: () => void;
    toggleThermal: (droneId: string) => void;
    toggleSpotlight: (droneId: string) => void;
    toggleBroadcast: (droneId: string) => void;
    incrementMissionTime: () => void;
    addEvidence: () => void;
}

const initialState: IncidentState = {
    phase: 'ALERT',
    missionTime: 0,
    dispatched: false,
    policeNotified: false,
    evidenceCount: 3,
    drones: [
        {
            id: 'D01',
            name: 'Drone-01',
            status: 'ACTIVE',
            battery: 78,
            altitude: 23,
            speed: 4.2,
            thermalMode: false,
            spotlightOn: false,
            broadcasting: false,
        },
        {
            id: 'D02',
            name: 'Drone-02',
            status: 'EN_ROUTE',
            battery: 92,
            altitude: 18,
            speed: 8.1,
            thermalMode: false,
            spotlightOn: false,
            broadcasting: false,
        },
    ],
};

const IncidentContext = createContext<IncidentContextType | null>(null);

export function IncidentProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<IncidentState>(initialState);
    const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');

    const setPhase = useCallback((phase: Phase) => {
        setState((prev) => ({ ...prev, phase }));
    }, []);

    const dispatchSecurity = useCallback(() => {
        setState((prev) => ({ ...prev, dispatched: true }));
    }, []);

    const notifyPolice = useCallback(() => {
        setState((prev) => ({ ...prev, policeNotified: true }));
    }, []);

    const deployDrone2 = useCallback(() => {
        setState((prev) => ({
            ...prev,
            drones: prev.drones.map(d => d.id === 'D02' ? { ...d, status: 'ACTIVE' } : d)
        }));
    }, []);

    const toggleThermal = useCallback((droneId: string) => {
        setState((prev) => ({
            ...prev,
            drones: prev.drones.map((d) =>
                d.id === droneId ? { ...d, thermalMode: !d.thermalMode } : d
            ),
        }));
    }, []);

    const toggleSpotlight = useCallback((droneId: string) => {
        setState((prev) => ({
            ...prev,
            drones: prev.drones.map((d) =>
                d.id === droneId ? { ...d, spotlightOn: !d.spotlightOn } : d
            ),
        }));
    }, []);

    const toggleBroadcast = useCallback((droneId: string) => {
        setState((prev) => ({
            ...prev,
            drones: prev.drones.map((d) =>
                d.id === droneId ? { ...d, broadcasting: !d.broadcasting } : d
            ),
        }));
    }, []);

    const incrementMissionTime = useCallback(() => {
        setState((prev) => ({ ...prev, missionTime: prev.missionTime + 1 }));
    }, []);

    const addEvidence = useCallback(() => {
        setState((prev) => ({ ...prev, evidenceCount: prev.evidenceCount + 1 }));
    }, []);

    return (
        <IncidentContext.Provider
            value={{
                state,
                viewMode,
                setViewMode,
                setPhase,
                dispatchSecurity,
                notifyPolice,
                deployDrone2,
                toggleThermal,
                toggleSpotlight,
                toggleBroadcast,
                incrementMissionTime,
                addEvidence,
            }}
        >
            {children}
        </IncidentContext.Provider>
    );
}

export function useIncident() {
    const context = useContext(IncidentContext);
    if (!context) {
        throw new Error('useIncident must be used within an IncidentProvider');
    }
    return context;
}
