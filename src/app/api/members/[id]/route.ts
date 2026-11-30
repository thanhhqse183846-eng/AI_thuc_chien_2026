import { NextRequest, NextResponse } from "next/server";
import { getMemberById } from "@/lib/services/member-service";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const member = getMemberById(id);

  if (!member) {
    return NextResponse.json(
      {
        error: {
          code: "MEMBER_NOT_FOUND",
          message: `Không tìm thấy thành viên với mã '${id}'.`,
        },
      },
      { status: 404 },
    );
  }

  return NextResponse.json({ member });
}
