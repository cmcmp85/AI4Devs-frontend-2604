import React from 'react';
import type { InterviewStep, MoveStageHandler } from '../../types/position';
import { scrollIntoViewOnFocus } from '../../utils/scrollIntoViewOnFocus';

type CandidateStageSelectProps = {
    candidateId: number;
    currentStepId: number | '';
    interviewSteps: InterviewStep[];
    onMoveStage: MoveStageHandler;
};

const CandidateStageSelect: React.FC<CandidateStageSelectProps> = ({
    candidateId,
    currentStepId,
    interviewSteps,
    onMoveStage,
}) => {
    const selectId = `move-candidate-${candidateId}`;

    return (
        <>
            <label htmlFor={selectId} className="form-label small mb-1">
                Mover a fase
            </label>
            <select
                id={selectId}
                className="form-select form-select-sm kanban-move-select"
                value={currentStepId}
                onChange={(event) => onMoveStage(candidateId, Number(event.target.value))}
                onFocus={scrollIntoViewOnFocus}
            >
                {interviewSteps.map((step) => (
                    <option key={step.id} value={step.id}>
                        {step.name}
                    </option>
                ))}
            </select>
        </>
    );
};

export default CandidateStageSelect;
