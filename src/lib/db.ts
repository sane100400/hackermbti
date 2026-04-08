import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const BACKUP_DIR = path.join(DATA_DIR, "backups");
const DB_PATH = path.join(DATA_DIR, "submissions.json");
const LOCK_PATH = DB_PATH + ".lock";
const LOCK_TIMEOUT = 5000; // 5초
const LOCK_RETRY_INTERVAL = 50; // 50ms
const MAX_BACKUPS = 50;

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
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, "[]", "utf-8");
  }
}

/** DB 변경 전 백업 생성 (최대 MAX_BACKUPS개 유지) */
function createBackup(): void {
  if (!fs.existsSync(DB_PATH)) return;
  const content = fs.readFileSync(DB_PATH, "utf-8");
  if (content.trim() === "[]") return; // 빈 DB는 백업 안 함

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupPath = path.join(BACKUP_DIR, `submissions_${timestamp}.json`);
  fs.writeFileSync(backupPath, content, "utf-8");

  // 오래된 백업 정리
  const backups = fs.readdirSync(BACKUP_DIR)
    .filter((f) => f.startsWith("submissions_") && f.endsWith(".json"))
    .sort();
  while (backups.length > MAX_BACKUPS) {
    const oldest = backups.shift()!;
    try { fs.unlinkSync(path.join(BACKUP_DIR, oldest)); } catch { /* ignore */ }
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
    createBackup();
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
  ensureDir();
  acquireLock();
  try {
    createBackup();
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
