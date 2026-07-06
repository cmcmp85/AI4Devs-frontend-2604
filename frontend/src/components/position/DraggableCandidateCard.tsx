import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'react-bootstrap-icons';
import type { Candidate, InterviewStep, MoveStageHandler } from '../../types/position';
import { buildCandidateDndId } from '../../utils/kanbanDndIds';
import { scrollIntoViewOnFocus } from '../../utils/scrollIntoViewOnFocus';
import CandidateCard from './CandidateCard';

type DraggableCandidateCardProps = {
    candidate: Candidate;
    interviewSteps: InterviewStep[];
    onMoveStage: MoveStageHandler;
};

const DraggableCandidateCard: React.FC<DraggableCandidateCardProps> = ({
    candidate,
    interviewSteps,
    onMoveStage,
}) => {
    const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, isDragging } =
        useDraggable({
            id: buildCandidateDndId(candidate.id),
            data: { candidate },
        });

    const style: React.CSSProperties = {
        transform: CSS.Translate.toString(transform),
        opacity: isDragging ? 0.6 : undefined,
    };

    return (
        <div ref={setNodeRef} style={style} className="kanban-card-draggable-wrapper">
            <div className="d-flex gap-2 align-items-start">
                <button
                    type="button"
                    ref={setActivatorNodeRef}
                    className="kanban-drag-handle btn btn-sm btn-outline-secondary"
                    aria-label={`Arrastrar ${candidate.fullName} a otra fase`}
                    onFocus={scrollIntoViewOnFocus}
                    {...listeners}
                    {...attributes}
                >
                    <GripVertical aria-hidden="true" />
                </button>
                <div className="flex-grow-1">
                    <CandidateCard
                        candidate={candidate}
                        interviewSteps={interviewSteps}
                        onMoveStage={onMoveStage}
                    />
                </div>
            </div>
        </div>
    );
};

export default DraggableCandidateCard;
