import React, { useMemo } from 'react';
import { DndContext, pointerWithin } from '@dnd-kit/core';
import { useKanbanDragDrop } from '../../hooks/useKanbanDragDrop';
import type { Candidate, InterviewFlow, MoveStageHandler } from '../../types/position';
import { groupCandidatesByStep } from '../../utils/groupCandidatesByStep';
import { sortInterviewSteps } from '../../utils/sortInterviewSteps';
import KanbanColumn from './KanbanColumn';
import KanbanErrorToast from './KanbanErrorToast';

type PositionKanbanProps = {
    interviewFlow: InterviewFlow;
    candidates: Candidate[];
    onMoveStage: MoveStageHandler;
    toastMessage: string | null;
    onClearToast: () => void;
};

const PositionKanban: React.FC<PositionKanbanProps> = ({
    interviewFlow,
    candidates,
    onMoveStage,
    toastMessage,
    onClearToast,
}) => {
    const sortedSteps = useMemo(
        () => sortInterviewSteps(interviewFlow.interviewSteps),
        [interviewFlow.interviewSteps],
    );

    const stepsById = useMemo(
        () => new Map(sortedSteps.map((step) => [step.id, step])),
        [sortedSteps],
    );

    const candidatesByStep = useMemo(
        () => groupCandidatesByStep(sortedSteps, candidates),
        [sortedSteps, candidates],
    );

    const { sensors, handleDragEnd } = useKanbanDragDrop({
        candidates,
        sortedSteps,
        stepsById,
        onMove: onMoveStage,
    });

    return (
        <>
            <DndContext sensors={sensors} collisionDetection={pointerWithin} onDragEnd={handleDragEnd}>
                <div className="position-kanban">
                    {sortedSteps.map((step) => (
                        <KanbanColumn
                            key={step.id}
                            phase={step}
                            candidates={candidatesByStep.get(step.name) ?? []}
                            interviewSteps={sortedSteps}
                            onMoveStage={onMoveStage}
                        />
                    ))}
                </div>
            </DndContext>

            <KanbanErrorToast message={toastMessage} onClose={onClearToast} />
        </>
    );
};

export default PositionKanban;
