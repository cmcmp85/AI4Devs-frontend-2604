import { useCallback, useMemo } from 'react';
import {
    DragEndEvent,
    PointerSensor,
    TouchSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import type { Candidate, InterviewStep, MoveStageHandler } from '../types/position';
import { parseCandidateDndId, resolveDropTargetStep } from '../utils/kanbanDndIds';

type UseKanbanDragDropParams = {
    candidates: Candidate[];
    sortedSteps: InterviewStep[];
    stepsById: Map<number, InterviewStep>;
    onMove: MoveStageHandler;
};

export const useKanbanDragDrop = ({
    candidates,
    sortedSteps,
    stepsById,
    onMove,
}: UseKanbanDragDropParams) => {
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 8 },
        }),
        useSensor(TouchSensor, {
            activationConstraint: { delay: 200, tolerance: 5 },
        }),
    );

    const handleDragEnd = useCallback(
        (event: DragEndEvent) => {
            const { active, over } = event;
            if (!over) {
                return;
            }

            const candidateId = parseCandidateDndId(active.id);
            if (candidateId === null) {
                return;
            }

            const targetStep = resolveDropTargetStep(
                over.id,
                candidateId,
                candidates,
                sortedSteps,
                stepsById,
            );

            if (!targetStep) {
                return;
            }

            void onMove(candidateId, targetStep.id);
        },
        [candidates, onMove, sortedSteps, stepsById],
    );

    return useMemo(
        () => ({
            sensors,
            handleDragEnd,
        }),
        [handleDragEnd, sensors],
    );
};
