export class TooManyRequestsError extends Error {

    public retryAfter: number;

    constructor(message: string, retryAfter: number) {
        super(message);
        this.retryAfter = retryAfter;
    }
    
}