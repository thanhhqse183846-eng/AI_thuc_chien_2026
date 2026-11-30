import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET as listMembersRoute } from "@/app/api/members/route";
import { GET as getMemberDetailRoute } from "@/app/api/members/[id]/route";

describe("Members API routes", () => {
  it("GET /api/members returns all 4 members", async () => {
    const req = new NextRequest("http://localhost:3000/api/members");
    const res = await listMembersRoute(req);
    expect(res.status).toBe(200);

    const body = (await res.json()) as { members: unknown[]; total: number };
    expect(body.total).toBe(4);
    expect(body.members).toHaveLength(4);
  });

  it("GET /api/members?role=BE returns filtered members", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=BE");
    const res = await listMembersRoute(req);
    expect(res.status).toBe(200);

    const body = (await res.json()) as { members: { role: string }[]; total: number };
    expect(body.total).toBe(1);
    expect(body.members[0]?.role).toBe("BE");
  });

  it("GET /api/members?role=INVALID returns 400", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=CEO");
    const res = await listMembersRoute(req);
    expect(res.status).toBe(400);

    const body = (await res.json()) as { error: { code: string } };
    expect(body.error.code).toBe("INVALID_ROLE");
  });

  it("GET /api/members/:id returns member detail or 404", async () => {
    const okRes = await getMemberDetailRoute(
      new NextRequest("http://localhost:3000/api/members/fe-gia-huy"),
      { params: Promise.resolve({ id: "fe-gia-huy" }) },
    );
    expect(okRes.status).toBe(200);
    const okBody = (await okRes.json()) as { member: { id: string; role: string } };
    expect(okBody.member.id).toBe("fe-gia-huy");
    expect(okBody.member.role).toBe("FE");

    const notFoundRes = await getMemberDetailRoute(
      new NextRequest("http://localhost:3000/api/members/unknown"),
      { params: Promise.resolve({ id: "unknown" }) },
    );
    expect(notFoundRes.status).toBe(404);
    const errBody = (await notFoundRes.json()) as { error: { code: string } };
    expect(errBody.error.code).toBe("MEMBER_NOT_FOUND");
  });
});
