import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    getCandidates,
    getInterviewFlow,
    updateCandidateStage,
} from '../services/positionService';
import type { Candidate, InterviewFlow } from '../types/position';

export type PositionBoardState =
    | { status: 'loading' }
    | { status: 'error'; error: string }
    | {
          status: 'ready';
          positionName: string;
          interviewFlow: InterviewFlow;
          candidates: Candidate[];
          moveCandidate: (candidateId: number, targetStepId: number) => Promise<void>;
          toastMessage: string | null;
          clearToast: () => void;
      };

const INVALID_ID_ERROR = 'Identificador de posición no válido.';
const LOAD_ERROR = 'No se pudo cargar la posición.';

export const usePositionBoard = (positionId: string | undefined): PositionBoardState => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [positionName, setPositionName] = useState<string | null>(null);
    const [interviewFlow, setInterviewFlow] = useState<InterviewFlow | null>(null);
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const stepsById = useMemo(() => {
        if (!interviewFlow) {
            return new Map<number, InterviewFlow['interviewSteps'][number]>();
        }

        return new Map(interviewFlow.interviewSteps.map((step) => [step.id, step]));
    }, [interviewFlow]);

    useEffect(() => {
        if (!positionId) {
            setError(INVALID_ID_ERROR);
            setLoading(false);
            return;
        }

        const loadPositionData = async () => {
            setLoading(true);
            setError(null);

            const [flowResult, candidatesResult] = await Promise.all([
                getInterviewFlow(positionId),
                getCandidates(positionId),
            ]);

            if (!flowResult.ok) {
                setError(flowResult.error);
                setLoading(false);
                return;
            }

            if (!candidatesResult.ok) {
                setError(candidatesResult.error);
                setLoading(false);
                return;
            }

            setPositionName(flowResult.data.positionName);
            setInterviewFlow(flowResult.data.interviewFlow);
            setCandidates(candidatesResult.data);
            setLoading(false);
        };

        void loadPositionData();
    }, [positionId]);

    const moveCandidate = useCallback(
        async (candidateId: number, targetStepId: number) => {
            const candidate = candidates.find((item) => item.id === candidateId);
            const destinationStep = stepsById.get(targetStepId);

            if (!candidate || !destinationStep || candidate.currentInterviewStep === destinationStep.name) {
                return;
            }

            const previousStepName = candidate.currentInterviewStep;

            setCandidates((prev) =>
                prev.map((item) =>
                    item.id === candidateId
                        ? { ...item, currentInterviewStep: destinationStep.name }
                        : item,
                ),
            );

            const result = await updateCandidateStage(String(candidateId), String(destinationStep.id));

            if (!result.ok) {
                setCandidates((prev) =>
                    prev.map((item) =>
                        item.id === candidateId
                            ? { ...item, currentInterviewStep: previousStepName }
                            : item,
                    ),
                );
                setToastMessage(result.error);
            }
        },
        [candidates, stepsById],
    );

    const clearToast = useCallback(() => {
        setToastMessage(null);
    }, []);

    if (loading) {
        return { status: 'loading' };
    }

    if (error || !positionName || !interviewFlow) {
        return { status: 'error', error: error ?? LOAD_ERROR };
    }

    return {
        status: 'ready',
        positionName,
        interviewFlow,
        candidates,
        moveCandidate,
        toastMessage,
        clearToast,
    };
};
