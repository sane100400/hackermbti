import { NextRequest, NextResponse } from "next/server";
import { readAll } from "@/lib/db";
import { createSession, validateSession, destroySession, safeCompare } from "@/lib/session";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

// IP별 로그인 시도 제한
const loginAttempts = new Map<string, { count: number; lastAttempt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15분

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = loginAttempts.get(ip);

  if (!record || now - record.lastAttempt > WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, lastAttempt: now });
    return false;
  }

  record.count++;
  record.lastAttempt = now;

  return record.count > MAX_ATTEMPTS;
}

const IS_HTTPS = process.env.HTTPS === "true";

function setSessionCookie(res: NextResponse, token: string) {
  res.cookies.set("admin_session", token, {
    httpOnly: true,
    secure: IS_HTTPS,
    sameSite: "lax",
    path: "/",
    maxAge: 2 * 60 * 60, // 2시간
  });
}

/** POST: 로그인 */
export async function POST(req: NextRequest) {
  try {
    if (!ADMIN_PASSWORD) {
      console.error("ADMIN_PASSWORD 환경변수가 설정되지 않았습니다.");
      return NextResponse.json({ error: "서버 설정 오류" }, { status: 500 });
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "너무 많은 시도입니다. 15분 후 다시 시도해주세요." },
        { status: 429 }
      );
    }

    const { password } = await req.json();

    if (!safeCompare(password, ADMIN_PASSWORD)) {
      return NextResponse.json({ error: "비밀번호가 틀렸습니다." }, { status: 401 });
    }

    // 로그인 성공
    loginAttempts.delete(ip);
    const token = createSession();
    const submissions = readAll();
    const res = NextResponse.json({ submissions });
    setSessionCookie(res, token);
    return res;
  } catch {
    return NextResponse.json({ error: "오류가 발생했습니다." }, { status: 500 });
  }
}

/** GET: 세션 인증으로 데이터 조회 */
export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("admin_session")?.value;

    if (!validateSession(token)) {
      return NextResponse.json({ error: "인증이 필요합니다." }, { status: 401 });
    }

    const submissions = readAll();
    return NextResponse.json({ submissions });
  } catch {
    return NextResponse.json({ error: "오류가 발생했습니다." }, { status: 500 });
  }
}

/** DELETE: 로그아웃 */
export async function DELETE(req: NextRequest) {
  const token = req.cookies.get("admin_session")?.value;
  if (token) destroySession(token);

  const res = NextResponse.json({ success: true });
  res.cookies.set("admin_session", "", {
    httpOnly: true,
    secure: IS_HTTPS,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
