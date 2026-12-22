import type { Product } from './types';

/**
 * Runtime guards are deliberately small and explicit.
 * They validate the fields this suite consumes without pretending to validate
 * the complete server contract. Expand them when the OpenAPI contract is pinned.
 */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number'
  );
}

export function extractCollection<T>(payload: unknown, guard: (item: unknown) => item is T): T[] {
  if (Array.isArray(payload)) return payload.filter(guard);
  if (typeof payload === 'object' && payload !== null && 'data' in payload) {
    const data = (payload as { data: unknown }).data;
    if (Array.isArray(data)) return data.filter(guard);
  }
  throw new Error('API response did not contain a recognized collection shape.');
}
