import { createHash, timingSafeEqual } from 'node:crypto';

const SENSITIVE_COLUMN = /(token|secret|password|api_key|apikey|refresh|private_key|client_secret|access_key)/i;

export function bearerTokenMatches(authorization: string | null, expected: string): boolean {
  const match = authorization?.match(/^Bearer (.+)$/);
  const supplied = match?.[1] ?? '';
  const suppliedDigest = createHash('sha256').update(supplied).digest();
  const expectedDigest = createHash('sha256').update(expected).digest();
  return timingSafeEqual(suppliedDigest, expectedDigest);
}

export function maskSensitiveColumns(row: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(row).map(([column, value]) => [column, SENSITIVE_COLUMN.test(column) ? null : value]),
  );
}
