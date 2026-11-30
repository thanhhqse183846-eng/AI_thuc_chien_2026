import { describe, expect, it } from "vitest";
import { getMemberById, listMembers } from "@/lib/services/member-service";

describe("member-service", () => {
  it("returns all 4 seed members (PM, BA, FE, BE)", () => {
    const members = listMembers();
    expect(members).toHaveLength(4);
    expect(members.map((m) => m.role).sort()).toEqual(["BA", "BE", "FE", "PM"]);
  });

  it("filters members by role", () => {
    const feMembers = listMembers("FE");
    expect(feMembers).toHaveLength(1);
    expect(feMembers[0]?.role).toBe("FE");
  });

  it("finds member by id and returns null for unknown id", () => {
    const member = getMemberById("pm-thanh");
    expect(member).not.toBeNull();
    expect(member?.contactLinks.email).toBe("thanhhqse183846@fpt.edu.vn");

    expect(getMemberById("non-existent")).toBeNull();
    expect(getMemberById("   ")).toBeNull();
  });
});
