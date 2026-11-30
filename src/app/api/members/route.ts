import { NextRequest, NextResponse } from "next/server";
import { RoleEnum } from "@/lib/schemas/member";
import { listMembers } from "@/lib/services/member-service";

export async function GET(request: NextRequest) {
  const roleParam = request.nextUrl.searchParams.get("role");

  if (roleParam && roleParam !== "All") {
    const parsedRole = RoleEnum.safeParse(roleParam);
    if (!parsedRole.success) {
      return NextResponse.json(
        {
          error: {
            code: "INVALID_ROLE",
            message: `Vai trò '${roleParam}' không hợp lệ. Giá trị hợp lệ: All, PM, BA, FE, BE.`,
          },
        },
        { status: 400 },
      );
    }

    const filtered = listMembers(parsedRole.data);
    return NextResponse.json({ members: filtered, total: filtered.length });
  }

  const members = listMembers();
  return NextResponse.json({ members, total: members.length });
}
