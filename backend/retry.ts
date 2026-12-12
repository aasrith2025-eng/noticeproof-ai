export function getErrorStatus(error: unknown): number {
    const err = error as {
        status?: number | string;
        statusCode?: number | string;
        code?: number | string;
    };

    const status = Number(
        err?.status ?? err?.statusCode ?? err?.code
    );

    return Number.isFinite(status) ? status : 0;
}

export async function withRetry<T>(
    operation: () => Promise<T>,
    maxAttempts = 3,
    initialDelay = 2000
): Promise<T> {

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log(
                `API attempt ${attempt}/${maxAttempts}`
            );

            return await operation();

        } catch (error) {

            const status = getErrorStatus(error);

            const retryable = [
                500,
                502,
                503,
                504
            ].includes(status);

            if (!retryable || attempt === maxAttempts) {
                throw error;
            }

            const delay =
                initialDelay * Math.pow(2, attempt - 1);

            console.log(
                `Temporary API error (${status}).`
            );

            console.log(
                `Retrying in ${delay / 1000} seconds...`
            );

            await new Promise(resolve =>
                setTimeout(resolve, delay)
            );
        }
    }

    throw new Error("API retry attempts exhausted.");
}   