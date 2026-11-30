import { SEED_MEMBERS } from "@/data/members.seed";
import type { Member, Role } from "@/lib/schemas/member";

export function listMembers(role?: Role): Member[] {
  if (!role) {
    return [...SEED_MEMBERS];
  }
  return SEED_MEMBERS.filter((member) => member.role === role);
}

export function getMemberById(id: string): Member | null {
  const normalized = id.trim();
  if (!normalized) {
    return null;
  }
  return SEED_MEMBERS.find((member) => member.id === normalized) ?? null;
}
