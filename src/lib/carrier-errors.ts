import {
  FunctionsFetchError,
  FunctionsHttpError,
  FunctionsRelayError,
} from "@supabase/supabase-js";

export function messageFromJson(value: unknown): string | null {
  if (typeof value === "string") return value.trim() || null;
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  for (const key of ["error", "message", "msg", "detail"]) {
    const candidate = record[key];
    if (typeof candidate === "string" && candidate.trim()) return candidate.trim();
  }
  return null;
}

/** Reads a safe body once via clones so the original response stays usable. */
async function messageFromResponse(context: unknown): Promise<string | null> {
  const response = context as Response | undefined;
  if (!response) return null;
  const clone = () => (typeof response.clone === "function" ? response.clone() : response);
  try {
    const message = messageFromJson(await clone().json());
    if (message) return message;
  } catch {
    // The gateway may return an empty or non-JSON body.
  }
  try {
    const text = (await clone().text()).trim();
    if (text && text.length <= 300 && !text.startsWith("<")) return text;
  } catch {
    // Fall through to the caller's fallback message.
  }
  return null;
}

/** Maps Edge Function failures to safe localized messages; never logs secrets. */
export async function functionErrorMessage(
  error: unknown,
  messages: { fallback: string; unauthorized: string; network: string },
): Promise<string> {
  if (
    error instanceof FunctionsFetchError ||
    (error instanceof Error && error.name === "FunctionsFetchError")
  ) {
    return messages.network;
  }
  if (error instanceof FunctionsHttpError || error instanceof FunctionsRelayError) {
    if ((error.context as Response | undefined)?.status === 401) return messages.unauthorized;
    const bodyMessage = await messageFromResponse(error.context);
    if (bodyMessage) return bodyMessage;
  }
  return messages.fallback;
}
