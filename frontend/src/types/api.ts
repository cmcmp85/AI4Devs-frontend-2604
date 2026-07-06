export type ApiSuccess<T> = {
    ok: true;
    data: T;
};

export type ApiFailure = {
    ok: false;
    error: string;
    status?: number;
};

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;
