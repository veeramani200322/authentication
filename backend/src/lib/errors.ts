export class AppError extends Error {
    readonly statusCode: number;
    readonly code: string;
    readonly details?: unknown;
   
constructor (statusCode: number, code: string, message: string, details?: unknown) {
        super(message);
        this.name = new.target.name;
        this.statusCode = statusCode;
        this.code = code;
        this.details = details
        Error.captureStackTrace?.(this, new.target);
    }
}

export class BadRequestError extends AppError {
    constructor(message = "Bad request", details?: unknown){
        super(400, "BAD_REQUEST", message, details);
    }
}


export class ValidationError extends AppError{
    constructor(message = "Validation failed", details?: unknown){
        super(400, "VALIDATION_ERROR", message, details);
    }
}

export class NotFoundError extends AppError{
    constructor(message = "Not found", details?: unknown){
        super(404, "NOT_FOUND", message, details);
    }
}


export class ConflictError extends AppError{
    constructor(message = "Conflict", details?: unknown){
        super(409, "CONFLICT", message, details);
    }
}


export class TooManyRequestsError extends AppError{
  readonly retryAfterSeconds?: number;

  constructor(message = "Too many requests", retryAfterSeconds?: number){
    super(429, "TOO_MANY_REQUESTS", message);
    this.retryAfterSeconds = retryAfterSeconds;
  }
}


export function isAppError(err: unknown): err is AppError{
    return err instanceof AppError
}
