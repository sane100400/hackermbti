import crypto from "crypto";
import fs from "fs";
import path from "path";

interface Session {
  token: string;
  expiresAt: number;
}

const SESSION_FILE = path.join(process.cwd(), "data", "sessions.json");
const SESSION_TTL = 2 * 60 * 60 * 1000; // 2시간

function readSessions(): Map<string, Session> {
  try {
    const raw = fs.readFileSync(SESSION_FILE, "utf-8");
    const arr: [string, Session][] = JSON.parse(raw);
    return new Map(arr);
  } catch {
    return new Map();
  }
}

function writeSessions(sessions: Map<string, Session>): void {
  const dir = path.dirname(SESSION_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(SESSION_FILE, JSON.stringify([...sessions.entries()]), "utf-8");
}

/** 새 세션 생성, 토큰 반환 */
export function createSession(): string {
  const token = crypto.randomBytes(32).toString("hex");
  const sessions = readSessions();
  sessions.set(token, { token, expiresAt: Date.now() + SESSION_TTL });
  writeSessions(sessions);
  return token;
}

/** 세션 유효성 검증 */
export function validateSession(token: string | undefined): boolean {
  if (!token) return false;
  const sessions = readSessions();
  const session = sessions.get(token);
  if (!session) return false;
  if (Date.now() > session.expiresAt) {
    sessions.delete(token);
    writeSessions(sessions);
    return false;
  }
  return true;
}

/** 세션 삭제 */
export function destroySession(token: string): void {
  const sessions = readSessions();
  sessions.delete(token);
  writeSessions(sessions);
}

/** 타이밍 공격 방지 비밀번호 비교 */
export function safeCompare(input: string, secret: string): boolean {
  if (typeof input !== "string" || typeof secret !== "string") return false;
  const a = Buffer.from(input, "utf-8");
  const b = Buffer.from(secret, "utf-8");
  if (a.length !== b.length) {
    crypto.timingSafeEqual(a, Buffer.alloc(a.length));
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}
