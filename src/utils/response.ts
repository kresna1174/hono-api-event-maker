import type { Context } from "hono";
import type { StatusCode } from "hono/utils/http-status";

type ArrayResponse<T> = {
    data: T[];
};

type MessageResponse<T = string> = {
    message: T;
};

type SuccessResponse<T> = ArrayResponse<T> | MessageResponse<T>;

type ErrorResponse = {
    error: string;
    code?: string;
    details?: any;
};

export class ResponseUtil {

static success<T>(
    c: Context,
    data: T,
    status: StatusCode = 200
) {

    const response: SuccessResponse<T> = {
        data,
    };

    return c.json(response, status);
}

static created<T>(c: Context, data: T, message?: string) {
    return this.success(c, data, message, 201);
}

static error(
    c: Context,
    error: string,
    code?: string,
    status: StatusCode = 400,
    details?: any
) {
    const response: ErrorResponse = {
        error,
    };

    if (code) {
        response.code = code;
    }

    if (details) {
        response.details = details;
    }

    return c.json(response, status);
}

static notFound(c: Context, message: string = 'Resource not found') {
    return this.error(c, message, 'NOT_FOUND', 404);
}

static unauthorized(c: Context, message: string = 'Unauthorized') {
    return this.error(c, message, 'UNAUTHORIZED', 401);
}

static forbidden(c: Context, message: string = 'Forbidden') {
    return this.error(c, message, 'FORBIDDEN', 403);
}

static validationError(c: Context, details: any) {
    return this.error(
        c,
        'Validation failed',
        'VALIDATION_ERROR',
        400,
        details
    );
}

static internalError(
    c: Context,
    message: string = 'Internal server error'
) {
    return this.error(c, message, 'INTERNAL_ERROR', 500);
}

static paginated<T>(
    c: Context,
    data: T[]
) {
    const response: SuccessResponse<T[]> = {
        success: true,
        data,
    };

    return c.json(response, 200);
    }
}


