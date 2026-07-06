import type { InterviewStep } from '../types/position';

export const sortInterviewSteps = (steps: InterviewStep[]): InterviewStep[] =>
    [...steps].sort((a, b) => a.orderIndex - b.orderIndex);
