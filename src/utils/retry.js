export async function retry(fn, retries = 3, delay = 1000) {
    let lastError;

    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (err) {
            lastError = err;

            console.log(`Retry ${i + 1} failed. Retrying...`);

            await new Promise(res => setTimeout(res, delay * (i + 1))); // backoff
        }
    }

    throw lastError;
}