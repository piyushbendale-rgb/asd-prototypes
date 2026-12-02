// PROTOTYPE: new — how the Recommendation Updates page reads the generator's status codes: a tone for the
// pill, the step of the update pipeline each code belongs to, and plain dates ("3 Sep 2026, 6:24 PM").
import React from 'react';
import dayjs from 'dayjs';
import { StatusTone, StepState } from '@/components/ui/pages/personalization-settings/recommendation-updates/styles/Index.style';

export const toneOf = (code?: string | null): StatusTone => {
    if (!code) return 'warn';
    if (code.startsWith('Failed')) return 'bad';
    if (['Completed', 'FinishedGenerator', 'Finished'].includes(code)) return 'ok';
    if (/Cancel|Paused|Unknown/.test(code)) return 'warn';
    return 'run';
};

// Same rule as the console's header: Update is offered when nothing is running.
export const isUpdateEnabled = (code?: string | null) =>
    !code || ['Completed', 'Unknown', 'CancelledByUser', 'UpdatesPaused'].includes(code) || code.includes('Failed');

// Pipeline step for a code: 0 starting up, 1 pulling data, 2 generating, 3 live.
const STEP: Record<string, number> = {
    QueuedForOrchestration: 0, StartingOrchestration: 0, BuildingContainer: 0, FailedOrchestration: 0,
    RunningExtractor: 1, FinishedExtractor: 1, FailedExtractor: 1, Running: 1, Failed: 1,
    QueuedGenerator: 2, RunningGenerator: 2, FailedGenerator: 2, FinishedGenerator: 3, Completed: 3,
};

export const stepOf = (code?: string | null) => (code ? STEP[code] : undefined);

export const stepState = (code: string | undefined | null, index: number): StepState => {
    const step = stepOf(code);
    if (step === undefined) return 'off';
    if (code?.startsWith('Failed') && index === step) return 'fail';
    if (code === 'Completed' || index < step) return 'done';
    if (index === step && toneOf(code) === 'run') return 'now';
    return 'todo';
};

export const formatDate = (value: string | null | undefined, withTime = true) =>
    value ? dayjs(value).format(withTime ? 'D MMM YYYY, h:mm A' : 'D MMM YYYY') : '';

export const daysSince = (value: string) => Math.max(0, dayjs().startOf('day').diff(dayjs(value).startOf('day'), 'day'));

// Turns "… <b>bold</b> …" in a translation into React nodes (no HTML injection).
export const withBold = (text: string): React.ReactNode =>
    text.split(/<b>(.*?)<\/b>/g).map((part, index) => (index % 2 === 1 ? <b key={index}>{part}</b> : part));
