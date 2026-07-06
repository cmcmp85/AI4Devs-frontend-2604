import type { ApiResult } from '../types/api';
import type {
    Candidate,
    InterviewFlowHttpResponse,
    InterviewFlowResponse,
    UpdateCandidateStagePayload,
} from '../types/position';

const API_BASE_URL = 'http://localhost:3010';

type ApiErrorBody = {
    message?: string;
    error?: string;
};

const isApiErrorBody = (value: unknown): value is ApiErrorBody =>
    typeof value === 'object' && value !== null;

const parseErrorMessage = async (response: Response): Promise<string> => {
    try {
        const errorBody: unknown = await response.json();
        if (isApiErrorBody(errorBody)) {
            if (typeof errorBody.message === 'string') {
                return errorBody.message;
            }
            if (typeof errorBody.error === 'string') {
                return errorBody.error;
            }
        }
    } catch {
        // Response body is not JSON or empty.
    }

    return `Error en la petición (${response.status})`;
};

const request = async <T>(url: string, options?: RequestInit): Promise<ApiResult<T>> => {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options?.headers,
            },
            ...options,
        });

        if (!response.ok) {
            const error = await parseErrorMessage(response);
            return { ok: false, error, status: response.status };
        }

        if (response.status === 204) {
            return { ok: true, data: undefined as T };
        }

        const data = (await response.json()) as T;
        return { ok: true, data };
    } catch {
        return {
            ok: false,
            error: 'No se pudo conectar con el servidor. Comprueba tu conexión de red.',
        };
    }
};

const unwrapInterviewFlow = (
    payload: InterviewFlowResponse | InterviewFlowHttpResponse,
): InterviewFlowResponse => {
    if ('positionName' in payload) {
        return payload;
    }

    return payload.interviewFlow;
};

export const getInterviewFlow = async (positionId: string): Promise<ApiResult<InterviewFlowResponse>> => {
    const result = await request<InterviewFlowResponse | InterviewFlowHttpResponse>(
        `${API_BASE_URL}/positions/${positionId}/interviewFlow`,
    );

    if (!result.ok) {
        return result;
    }

    return { ok: true, data: unwrapInterviewFlow(result.data) };
};

export const getCandidates = async (positionId: string): Promise<ApiResult<Candidate[]>> => {
    return request<Candidate[]>(`${API_BASE_URL}/positions/${positionId}/candidates`);
};

export const updateCandidateStage = async (
    candidateId: string,
    newInterviewStepId: string,
): Promise<ApiResult<null>> => {
    const payload: Pick<UpdateCandidateStagePayload, 'currentInterviewStep'> = {
        currentInterviewStep: newInterviewStepId,
    };

    const result = await request<null>(`${API_BASE_URL}/candidates/${candidateId}/stage`, {
        method: 'PUT',
        body: JSON.stringify(payload),
    });

    if (!result.ok) {
        return result;
    }

    return { ok: true, data: null };
};
