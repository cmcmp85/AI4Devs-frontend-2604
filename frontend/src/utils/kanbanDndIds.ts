import type { Candidate, InterviewStep } from '../types/position';

export const buildCandidateDndId = (candidateId: number): string => `candidate-${candidateId}`;

export const buildStepDndId = (stepId: number): string => `step-${stepId}`;

export const parseCandidateDndId = (id: string | number): number | null => {
    const idString = String(id);
    if (!idString.startsWith('candidate-')) {
        return null;
    }

    const candidateId = Number(idString.replace('candidate-', ''));
    return Number.isNaN(candidateId) ? null : candidateId;
};

export const resolveDropTargetStep = (
    overId: string | number,
    activeCandidateId: number,
    candidates: Candidate[],
    sortedSteps: InterviewStep[],
    stepsById: Map<number, InterviewStep>,
): InterviewStep | undefined => {
    const overIdString = String(overId);

    if (overIdString.startsWith('step-')) {
        const stepId = Number(overIdString.replace('step-', ''));
        return stepsById.get(stepId);
    }

    if (overIdString.startsWith('candidate-')) {
        const overCandidateId = Number(overIdString.replace('candidate-', ''));
        if (overCandidateId === activeCandidateId) {
            return undefined;
        }

        const overCandidate = candidates.find((item) => item.id === overCandidateId);
        return overCandidate
            ? sortedSteps.find((step) => step.name === overCandidate.currentInterviewStep)
            : undefined;
    }

    return undefined;
};
