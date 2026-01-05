'use client';

import React from 'react';
import { AlertPhase } from '@/components/phases/AlertPhase';
import { ResponsePhase } from '@/components/phases/ResponsePhase';
import { EvidencePhase } from '@/components/phases/EvidencePhase';
import { IncidentProvider, useIncident } from '@/context/IncidentContext';

function DashboardContent() {
  const { state, setPhase } = useIncident();

  if (state.phase === 'ALERT') {
    return <AlertPhase onAcknowledge={() => setPhase('RESPONSE')} />;
  }

  if (state.phase === 'RESPONSE') {
    return <ResponsePhase onResolve={() => setPhase('EVIDENCE')} />;
  }

  return <EvidencePhase onReset={() => setPhase('ALERT')} />;
}

export default function DashboardController() {
  return (
    <IncidentProvider>
      <DashboardContent />
    </IncidentProvider>
  );
}
