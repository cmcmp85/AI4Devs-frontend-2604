import type { Candidate, InterviewStep } from '../types/position';

export const groupCandidatesByStep = (
    steps: InterviewStep[],
    candidates: Candidate[],
): Map<string, Candidate[]> => {
    const grouped = new Map<string, Candidate[]>();

    steps.forEach((step) => {
        grouped.set(step.name, []);
    });

    candidates.forEach((candidate) => {
        const stepCandidates = grouped.get(candidate.currentInterviewStep);
        if (stepCandidates) {
            stepCandidates.push(candidate);
        }
    });

    return grouped;
};
