import { NextRequest, NextResponse } from "next/server";
import { insert } from "@/lib/db";

const VALID_TYPES = ["explorer", "diver", "experimenter", "architect", "pragmatist", "connector"];
const SCORE_KEYS = ["explorer", "diver", "experimenter", "architect", "pragmatist", "connector"];

// IP별 제출 제한
const submitAttempts = new Map<string, { count: number; windowStart: number }>();
const MAX_SUBMITS = 10;
const SUBMIT_WINDOW_MS = 60 * 60 * 1000; // 1시간

function isSubmitRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = submitAttempts.get(ip);

  if (!record || now - record.windowStart > SUBMIT_WINDOW_MS) {
    submitAttempts.set(ip, { count: 1, windowStart: now });
    return false;
  }

  record.count++;
  return record.count > MAX_SUBMITS;
}

function validateInput(body: unknown): { valid: true; data: { name: string; studentId: string; resultType: string; isLatent: boolean; scores: Record<string, number> } } | { valid: false; error: string } {
  if (typeof body !== "object" || body === null) {
    return { valid: false, error: "잘못된 요청입니다." };
  }

  const { name, studentId, resultType, isLatent, scores } = body as Record<string, unknown>;

  // 필수 필드 존재 확인
  if (!name || !studentId || !resultType) {
    return { valid: false, error: "필수 정보가 없습니다." };
  }

  // 타입 확인
  if (typeof name !== "string" || typeof studentId !== "string" || typeof resultType !== "string") {
    return { valid: false, error: "잘못된 데이터 형식입니다." };
  }

  // 길이 제한
  if (name.length > 50) {
    return { valid: false, error: "이름이 너무 깁니다. (최대 50자)" };
  }
  if (studentId.length > 20) {
    return { valid: false, error: "학번이 너무 깁니다. (최대 20자)" };
  }

  // 유효한 유형인지 확인
  if (!VALID_TYPES.includes(resultType)) {
    return { valid: false, error: "유효하지 않은 결과 유형입니다." };
  }

  // scores 검증
  if (typeof scores !== "object" || scores === null || Array.isArray(scores)) {
    return { valid: false, error: "점수 데이터가 올바르지 않습니다." };
  }

  const scoresObj = scores as Record<string, unknown>;
  const validatedScores: Record<string, number> = {};

  for (const key of SCORE_KEYS) {
    const val = scoresObj[key];
    if (typeof val !== "number" || !Number.isFinite(val) || val < 0 || val > 100) {
      return { valid: false, error: `점수 값이 올바르지 않습니다: ${key}` };
    }
    validatedScores[key] = Math.round(val);
  }

  return {
    valid: true,
    data: { name: name.trim(), studentId: studentId.trim(), resultType, isLatent: Boolean(isLatent), scores: validatedScores },
  };
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (isSubmitRateLimited(ip)) {
      return NextResponse.json(
        { error: "너무 많은 제출입니다. 잠시 후 다시 시도해주세요." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = validateInput(body);

    if (!result.valid) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    const entry = insert(result.data);
    return NextResponse.json({ success: true, id: entry.id });
  } catch (error) {
    console.error("Submit error:", error);
    return NextResponse.json({ error: "저장 중 오류가 발생했습니다." }, { status: 500 });
  }
}
