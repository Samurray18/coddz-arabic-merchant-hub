export const TEAM_INVITE_ROLES = ["manager", "agent", "stock_keeper"] as const;

export type TeamInviteRole = (typeof TEAM_INVITE_ROLES)[number];

export type TeamMemberFilter = "all" | "agent" | "stock_keeper";

export interface TeamFilterableMember {
  roleKey: string;
}

export interface TeamInvite {
  id: string;
  store_id: string;
  email: string;
  role: string;
  status: string;
  created_at: string;
  updated_at: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Invite emails are stored trimmed and lower-cased so the partial unique index works. */
export function normalizeInviteEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidInviteEmail(email: string): boolean {
  return EMAIL_RE.test(normalizeInviteEmail(email));
}

/** Filter the visible team list by the role tab selected in the UI. */
export function filterTeamMembers<T extends TeamFilterableMember>(
  members: T[],
  filter: TeamMemberFilter,
): T[] {
  if (filter === "all") return members;
  return members.filter((member) => member.roleKey === filter);
}

/** The unique index on pending invites raises Postgres error 23505. */
export function isInviteDuplicateError(error: unknown): boolean {
  return Boolean(
    error &&
      typeof error === "object" &&
      (error as { code?: unknown }).code === "23505",
  );
}
