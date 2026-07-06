import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import type { Candidate, InterviewStep, MoveStageHandler } from '../../types/position';
import { buildStepDndId } from '../../utils/kanbanDndIds';
import DraggableCandidateCard from './DraggableCandidateCard';

type KanbanColumnProps = {
    phase: InterviewStep;
    candidates: Candidate[];
    interviewSteps: InterviewStep[];
    onMoveStage: MoveStageHandler;
};

const KanbanColumn: React.FC<KanbanColumnProps> = ({
    phase,
    candidates,
    interviewSteps,
    onMoveStage,
}) => {
    const titleId = `step-title-${phase.id}`;

    const { setNodeRef, isOver } = useDroppable({
        id: buildStepDndId(phase.id),
        data: { phase },
    });

    const bodyClassName = [
        'kanban-column__body',
        'bg-light',
        'rounded',
        'p-2',
        isOver ? 'kanban-column__body--over' : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <section className="kanban-column" aria-labelledby={titleId}>
            <h2 id={titleId} className="h5 kanban-column__title text-center mb-3">
                {phase.name}
            </h2>
            <div ref={setNodeRef} className={bodyClassName}>
                {candidates.length === 0 ? (
                    <p className="kanban-text-secondary small text-center mb-0 py-3">Sin candidatos</p>
                ) : (
                    <ul className="list-unstyled mb-0">
                        {candidates.map((candidate) => (
                            <li key={candidate.id} className="mb-2">
                                <DraggableCandidateCard
                                    candidate={candidate}
                                    interviewSteps={interviewSteps}
                                    onMoveStage={onMoveStage}
                                />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
};

export default KanbanColumn;
