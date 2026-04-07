import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "submissions.json");
const LOCK_PATH = DB_PATH + ".lock";
const LOCK_TIMEOUT = 5000; // 5초
const LOCK_RETRY_INTERVAL = 50; // 50ms

export interface Submission {
  id: string;
  name: string;
  studentId: string;
  resultType: string;
  isLatent: boolean;
  scores: Record<string, number>;
  created_at: string;
}

function ensureDir() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, "[]", "utf-8");
  }
}

/** 파일 잠금 획득 */
function acquireLock(): void {
  const start = Date.now();
  while (true) {
    try {
      // wx 플래그: 파일이 이미 존재하면 에러
      fs.writeFileSync(LOCK_PATH, String(process.pid), { flag: "wx" });
      return;
    } catch {
      // 오래된 잠금 파일 정리
      try {
        const stat = fs.statSync(LOCK_PATH);
        if (Date.now() - stat.mtimeMs > LOCK_TIMEOUT) {
          fs.unlinkSync(LOCK_PATH);
          continue;
        }
      } catch {
        // 잠금 파일이 사라진 경우 - 타임아웃 체크 후 재시도
      }

      if (Date.now() - start > LOCK_TIMEOUT) {
        // 타임아웃: 강제로 잠금 해제
        try { fs.unlinkSync(LOCK_PATH); } catch { /* ignore */ }
        throw new Error("DB 잠금 획득 타임아웃");
      }

      // busy wait
      const waitUntil = Date.now() + LOCK_RETRY_INTERVAL;
      while (Date.now() < waitUntil) { /* spin */ }
    }
  }
}

/** 파일 잠금 해제 */
function releaseLock(): void {
  try {
    fs.unlinkSync(LOCK_PATH);
  } catch { /* ignore */ }
}

export function readAll(): Submission[] {
  ensureDir();
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

export function insert(data: Omit<Submission, "id" | "created_at">): Submission {
  ensureDir();
  acquireLock();
  try {
    const all = readAll();
    const entry: Submission = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };
    all.push(entry);

    // atomic write: 임시 파일에 쓰고 rename
    const tmpPath = DB_PATH + ".tmp";
    fs.writeFileSync(tmpPath, JSON.stringify(all, null, 2), "utf-8");
    fs.renameSync(tmpPath, DB_PATH);

    return entry;
  } finally {
    releaseLock();
  }
}

export function findById(id: string): Submission | null {
  const all = readAll();
  return all.find((s) => s.id === id) ?? null;
}

export function deleteById(id: string): boolean {
  acquireLock();
  try {
    const all = readAll();
    const filtered = all.filter((s) => s.id !== id);
    if (filtered.length === all.length) return false;

    const tmpPath = DB_PATH + ".tmp";
    fs.writeFileSync(tmpPath, JSON.stringify(filtered, null, 2), "utf-8");
    fs.renameSync(tmpPath, DB_PATH);
    return true;
  } finally {
    releaseLock();
  }
}

export function count(): number {
  return readAll().length;
}
