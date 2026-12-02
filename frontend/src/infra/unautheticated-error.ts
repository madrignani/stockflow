export class UnauthenticatedError extends Error {

    constructor(problems: string) {
        super(problems);
    }

}