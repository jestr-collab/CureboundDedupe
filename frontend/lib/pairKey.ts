/**
 * Stable key for a record pair (order-independent).
 * Uses U+001F unit separator — unlikely inside CRM record IDs.
 */
export function makePairKey(recordId1: string, recordId2: string): string {
  return [recordId1, recordId2].sort().join("\u001f");
}
