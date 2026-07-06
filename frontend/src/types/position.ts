export type InterviewStep = {
    id: number;
    interviewFlowId: number;
    interviewTypeId: number;
    name: string;
    orderIndex: number;
};

export type InterviewFlow = {
    id: number;
    description: string;
    interviewSteps: InterviewStep[];
};

export type InterviewFlowResponse = {
    positionName: string;
    interviewFlow: InterviewFlow;
};

export type InterviewFlowHttpResponse = {
    interviewFlow: InterviewFlowResponse;
};

export type Candidate = {
    id: number;
    applicationId?: number;
    fullName: string;
    currentInterviewStep: string;
    averageScore: number;
};

export type UpdateCandidateStagePayload = {
    applicationId: string;
    currentInterviewStep: string;
};

export type MoveStageHandler = (
    candidateId: number,
    targetStepId: number,
) => void | Promise<void>;

export type PositionBoardReady = {
    positionName: string;
    interviewFlow: InterviewFlow;
    candidates: Candidate[];
};
