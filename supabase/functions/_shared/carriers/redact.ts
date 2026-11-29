// Credential redaction for diagnostics. Prefer not logging secrets at all.
export function maskCredential(value: unknown): string {
  if (value === null || value === undefined || value === "") return "(empty)";
  return "***";
}

export function redactObject(value: Record<string, unknown>): Record<string, unknown> {
  const secretKeys = /apikey|api_key|tenant|secret|token|password|credential/i;
  const output: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    output[key] = secretKeys.test(key) ? maskCredential(item) : item;
  }
  return output;
}
