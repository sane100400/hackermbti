import { NextRequest, NextResponse } from "next/server";
import { deleteById } from "@/lib/db";
import { validateSession } from "@/lib/session";

/** DELETE: 제출 삭제 (단일 id 또는 복수 ids) */
export async function DELETE(req: NextRequest) {
  const token = req.cookies.get("admin_session")?.value;
  if (!validateSession(token)) {
    return NextResponse.json({ error: "인증이 필요합니다." }, { status: 401 });
  }

  const body = await req.json();
  const ids: string[] = body.ids || (body.id ? [body.id] : []);

  if (ids.length === 0) {
    return NextResponse.json({ error: "삭제할 id가 필요합니다." }, { status: 400 });
  }

  let deleted = 0;
  for (const id of ids) {
    if (deleteById(id)) deleted++;
  }

  return NextResponse.json({ success: true, deleted });
}
