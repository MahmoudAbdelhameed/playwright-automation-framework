/**
 * Central configuration boundary.
 * Environment variables are read once and validated before tests start.
 */
function readUrl(name: string, fallback: string): string {
  const value = process.env[name] ?? fallback;
  try {
    const parsed = new URL(value);
    if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error();
    return parsed.toString().replace(/\/$/, '');
  } catch {
    throw new Error(`${name} must be a valid HTTP(S) URL. Received: "${value}"`);
  }
}

export const env = {
  baseUrl: readUrl('BASE_URL', 'https://practicesoftwaretesting.com'),
  apiUrl: readUrl('API_URL', 'https://api.practicesoftwaretesting.com'),
  userEmail: process.env.E2E_USER_EMAIL,
  userPassword: process.env.E2E_USER_PASSWORD,
  isCi: Boolean(process.env.CI),
} as const;
