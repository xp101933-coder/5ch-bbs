import crypto from "crypto";

/**
 * Generate a UID string from IP address + date (like 5ch style).
 * Format: Base64-encoded first 8 chars of SHA256(ip + date).
 */
export function generateUid(ip: string): string {
    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    const hash = crypto
        .createHash("sha256")
        .update(ip + today)
        .digest("base64")
        .replace(/[+/=]/g, "")
        .substring(0, 8);
    return hash;
}
