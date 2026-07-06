import React from 'react';
import type { Candidate, InterviewStep, MoveStageHandler } from '../../types/position';
import { formatAverageScore } from '../../utils/formatAverageScore';
import CandidateStageSelect from './CandidateStageSelect';

type CandidateCardProps = {
    candidate: Candidate;
    interviewSteps: InterviewStep[];
    onMoveStage: MoveStageHandler;
};

const CandidateCard: React.FC<CandidateCardProps> = ({
    candidate,
    interviewSteps,
    onMoveStage,
}) => {
    const scoreLabel = formatAverageScore(candidate.averageScore);
    const currentStep = interviewSteps.find((step) => step.name === candidate.currentInterviewStep);
    const currentStepId = currentStep?.id ?? interviewSteps[0]?.id ?? '';

    return (
        <article
            aria-label={`${candidate.fullName}, fase actual: ${candidate.currentInterviewStep}, puntuación media: ${scoreLabel}`}
            className="card shadow-sm mb-0"
        >
            <div className="card-body py-2 px-3">
                <h3 className="h6 card-title mb-1">{candidate.fullName}</h3>
                <p className="kanban-text-secondary small mb-2">Puntuación media: {scoreLabel}</p>
                <CandidateStageSelect
                    candidateId={candidate.id}
                    currentStepId={currentStepId}
                    interviewSteps={interviewSteps}
                    onMoveStage={onMoveStage}
                />
            </div>
        </article>
    );
};

export default CandidateCard;
