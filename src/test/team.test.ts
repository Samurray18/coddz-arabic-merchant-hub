import { describe, expect, it } from "vitest";
import {
  filterTeamMembers,
  isInviteDuplicateError,
  isValidInviteEmail,
  normalizeInviteEmail,
} from "@/lib/team";

const members = [
  { id: "owner", roleKey: "owner" },
  { id: "agent", roleKey: "agent" },
  { id: "stock", roleKey: "stock_keeper" },
  { id: "manager", roleKey: "manager" },
];

describe("team helpers", () => {
  it("normalizes invite emails for the partial unique index", () => {
    expect(normalizeInviteEmail("  New.Agent@Example.COM ")).toBe("new.agent@example.com");
  });

  it("validates invite emails", () => {
    expect(isValidInviteEmail("agent@example.com")).toBe(true);
    expect(isValidInviteEmail(" Agent@Example.COM ")).toBe(true);
    expect(isValidInviteEmail("not-an-email")).toBe(false);
    expect(isValidInviteEmail("missing@domain")).toBe(false);
    expect(isValidInviteEmail("")).toBe(false);
  });

  it("filters members by the role tabs", () => {
    expect(filterTeamMembers(members, "all").map((member) => member.id)).toEqual([
      "owner",
      "agent",
      "stock",
      "manager",
    ]);
    expect(filterTeamMembers(members, "agent").map((member) => member.id)).toEqual(["agent"]);
    expect(filterTeamMembers(members, "stock_keeper").map((member) => member.id)).toEqual([
      "stock",
    ]);
  });

  it("recognizes the pending-invite unique violation", () => {
    expect(isInviteDuplicateError({ code: "23505" })).toBe(true);
    expect(isInviteDuplicateError({ code: "42501" })).toBe(false);
    expect(isInviteDuplicateError(null)).toBe(false);
    expect(isInviteDuplicateError("23505")).toBe(false);
  });
});
