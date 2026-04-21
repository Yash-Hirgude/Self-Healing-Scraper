export function isCaptcha(pageContent) {
    return pageContent.includes("I am not a robot") ||
        pageContent.includes("recaptcha") ||
        pageContent.includes("detected unusual traffic");
}