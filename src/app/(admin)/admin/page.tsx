"use client";

import { useState, useCallback, useEffect } from "react";
import { hackerTypes } from "@/data/results";
import type { HackerTypeKey } from "@/data/questions";

interface Submission {
  id: string;
  name: string;
  studentId: string;
  resultType: string;
  isLatent: boolean;
  scores: Record<string, number>;
  created_at: string;
}

const typeNames: Record<string, { emoji: string; name: string; color: string }> = {
  explorer:     { emoji: "🔭", name: "탐구자",     color: "#06B6D4" },
  diver:        { emoji: "🔬", name: "몰입자",     color: "#6366F1" },
  experimenter: { emoji: "🧪", name: "실험가",     color: "#F97316" },
  architect:    { emoji: "📐", name: "설계자",     color: "#4F7CFF" },
  pragmatist:   { emoji: "🛠️", name: "실용주의자", color: "#10B981" },
  connector:    { emoji: "🌐", name: "연결자",     color: "#EAB308" },
};

const S = {
  btn: { padding: "7px 16px", background: "#27272a", color: "#a1a1aa", border: "1px solid #3f3f46", borderRadius: 6, cursor: "pointer", fontSize: 13 } as React.CSSProperties,
  input: { background: "#18181b", border: "1px solid #27272a", borderRadius: 6, padding: "8px 14px", color: "#fff", fontSize: 13, outline: "none" } as React.CSSProperties,
  th: { padding: "12px 16px", textAlign: "left" as const, color: "#71717a", fontWeight: 500, fontSize: 11, textTransform: "uppercase" as const, letterSpacing: 1 },
  td: { padding: "12px 16px" },
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selected, setSelected] = useState<Submission | null>(null);
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const toggleCheck = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (checked.size === filtered.length) {
      setChecked(new Set());
    } else {
      setChecked(new Set(filtered.map((s) => s.id)));
    }
  };

  const login = async () => {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (res.ok) {
      setSubmissions(data.submissions);
      setLoggedIn(true);
      setPassword("");
      setError("");
    } else {
      setError(data.error);
    }
  };

  const refresh = useCallback(async () => {
    const res = await fetch("/api/admin");
    if (res.status === 401) {
      setLoggedIn(false);
      return;
    }
    const data = await res.json();
    if (res.ok) {
      setSubmissions(data.submissions);
      setLoggedIn(true);
    }
  }, []);

  // 페이지 로드 시 세션 쿠키로 자동 로그인 시도
  useEffect(() => { refresh(); }, [refresh]);

  const deleteSelected = async () => {
    if (checked.size === 0) return;
    if (!confirm(`${checked.size}명의 제출을 삭제하시겠습니까?`)) return;
    const res = await fetch("/api/admin/submissions", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: [...checked] }),
    });
    if (res.ok) {
      setSubmissions((prev) => prev.filter((s) => !checked.has(s.id)));
      if (selected && checked.has(selected.id)) setSelected(null);
      setChecked(new Set());
    }
  };

  const logout = async () => {
    await fetch("/api/admin", { method: "DELETE" });
    setLoggedIn(false);
    setPassword("");
    setSubmissions([]);
  };

  const exportCSV = () => {
    const headers = ["이름", "학번", "유형", "잠재여부", "탐구자", "몰입자", "실험가", "설계자", "실용주의자", "연결자", "제출일"];
    const rows = filtered.map((s) => [
      s.name, s.studentId,
      typeNames[s.resultType]?.name || s.resultType,
      s.isLatent ? "잠재" : "명확",
      s.scores.explorer || 0, s.scores.diver || 0, s.scores.experimenter || 0,
      s.scores.architect || 0, s.scores.pragmatist || 0, s.scores.connector || 0,
      new Date(s.created_at).toLocaleString("ko-KR"),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hackermbti_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = submissions.filter((s) => {
    if (typeFilter !== "all" && s.resultType !== typeFilter) return false;
    if (!filter) return true;
    const q = filter.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.studentId.includes(q);
  });

  // 유형별 통계
  const typeCounts = submissions.reduce<Record<string, number>>((acc, s) => {
    acc[s.resultType] = (acc[s.resultType] || 0) + 1;
    return acc;
  }, {});

  // ── Login ──
  if (!loggedIn) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ background: "#18181b", borderRadius: 16, padding: 40, width: 400, border: "1px solid #27272a" }}>
          <h1 style={{ color: "#fff", fontSize: 22, fontWeight: 700, textAlign: "center", marginBottom: 24 }}>HACKER MBTI Admin</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
            placeholder="비밀번호"
            style={{ ...S.input, width: "100%", padding: "12px 16px", fontSize: 14, boxSizing: "border-box" }}
          />
          {error && <p style={{ color: "#f87171", fontSize: 13, marginTop: 10 }}>{error}</p>}
          <button onClick={login} style={{ width: "100%", marginTop: 16, padding: "12px 0", background: "#4F7CFF", color: "#fff", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 15 }}>
            로그인
          </button>
        </div>
      </div>
    );
  }

  // ── Dashboard ──
  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Top bar */}
      <div style={{ background: "#18181b", borderBottom: "1px solid #27272a", padding: "14px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <h1 style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: 0 }}>HACKER MBTI Admin</h1>
          <span style={{ fontSize: 13, color: "#71717a" }}>총 {submissions.length}명</span>
          {Object.entries(typeCounts).map(([type, cnt]) => {
            const t = typeNames[type];
            return t ? (
              <span key={type} style={{ fontSize: 12, padding: "3px 10px", borderRadius: 4, background: `${t.color}20`, color: t.color }}>
                {t.emoji} {t.name} {cnt}
              </span>
            ) : null;
          })}
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={refresh} style={S.btn}>새로고침</button>
          <button onClick={exportCSV} style={S.btn}>CSV 다운로드</button>
          <button onClick={logout} style={{ ...S.btn, background: "none", border: "none", color: "#52525b" }}>로그아웃</button>
        </div>
      </div>

      <div style={{ display: "flex", height: "calc(100vh - 53px)" }}>
        {/* Table */}
        <div style={{ flex: 1, overflow: "auto" }}>
          {/* Filters */}
          <div style={{ padding: "14px 32px", display: "flex", gap: 10, alignItems: "center", borderBottom: "1px solid #1c1c1e" }}>
            <input type="text" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="이름, 학번 검색..." style={{ ...S.input, width: 250 }} />
            {["all", ...Object.keys(typeNames)].map((t) => (
              <button key={t} onClick={() => setTypeFilter(t)} style={{
                padding: "6px 14px", borderRadius: 6, border: "1px solid", cursor: "pointer", fontSize: 12,
                borderColor: typeFilter === t ? "#4F7CFF" : "#27272a",
                background: typeFilter === t ? "#1e3a5f" : "#18181b",
                color: typeFilter === t ? "#93c5fd" : "#71717a",
              }}>
                {t === "all" ? "전체" : `${typeNames[t]?.emoji} ${typeNames[t]?.name}`}
              </button>
            ))}
            <span style={{ fontSize: 12, color: "#52525b", marginLeft: 8 }}>{filtered.length}명</span>
            {checked.size > 0 && (
              <button onClick={deleteSelected} style={{ marginLeft: "auto", padding: "6px 14px", background: "#7f1d1d", color: "#fca5a5", border: "1px solid #991b1b", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>
                {checked.size}명 삭제
              </button>
            )}
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #27272a", background: "#111113" }}>
                <th style={{ ...S.th, width: 40, textAlign: "center" }}>
                  <input type="checkbox" checked={filtered.length > 0 && checked.size === filtered.length} onChange={toggleAll} style={{ cursor: "pointer", accentColor: "#4F7CFF" }} />
                </th>
                <th style={S.th}>#</th>
                <th style={S.th}>이름</th>
                <th style={S.th}>학번</th>
                <th style={S.th}>유형</th>
                <th style={S.th}>🔭</th>
                <th style={S.th}>🔬</th>
                <th style={S.th}>🧪</th>
                <th style={S.th}>📐</th>
                <th style={S.th}>🛠️</th>
                <th style={S.th}>🌐</th>
                <th style={S.th}>제출일</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => {
                const t = typeNames[s.resultType];
                return (
                  <tr
                    key={s.id}
                    onClick={() => setSelected(s)}
                    style={{ borderBottom: "1px solid #1c1c1e", cursor: "pointer", background: selected?.id === s.id ? "#1a1a2e" : undefined }}
                    onMouseEnter={(e) => { if (selected?.id !== s.id) e.currentTarget.style.background = "#111113"; }}
                    onMouseLeave={(e) => { if (selected?.id !== s.id) e.currentTarget.style.background = ""; }}
                  >
                    <td style={{ ...S.td, textAlign: "center", width: 40 }} onClick={(e) => e.stopPropagation()}>
                      <input type="checkbox" checked={checked.has(s.id)} onChange={() => toggleCheck(s.id)} style={{ cursor: "pointer", accentColor: "#4F7CFF" }} />
                    </td>
                    <td style={{ ...S.td, color: "#52525b" }}>{i + 1}</td>
                    <td style={{ ...S.td, fontWeight: 600, color: "#fff" }}>{s.name}</td>
                    <td style={{ ...S.td, color: "#a1a1aa", fontFamily: "monospace" }}>{s.studentId}</td>
                    <td style={S.td}>
                      <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 4, background: `${t?.color || "#333"}20`, color: t?.color || "#999" }}>
                        {t?.emoji} {s.isLatent ? "잠재적 " : ""}{t?.name || s.resultType}
                      </span>
                    </td>
                    <td style={{ ...S.td, color: "#71717a", fontSize: 12 }}>{s.scores.explorer || 0}</td>
                    <td style={{ ...S.td, color: "#71717a", fontSize: 12 }}>{s.scores.diver || 0}</td>
                    <td style={{ ...S.td, color: "#71717a", fontSize: 12 }}>{s.scores.experimenter || 0}</td>
                    <td style={{ ...S.td, color: "#71717a", fontSize: 12 }}>{s.scores.architect || 0}</td>
                    <td style={{ ...S.td, color: "#71717a", fontSize: 12 }}>{s.scores.pragmatist || 0}</td>
                    <td style={{ ...S.td, color: "#71717a", fontSize: 12 }}>{s.scores.connector || 0}</td>
                    <td style={{ ...S.td, color: "#52525b", fontSize: 12 }}>{new Date(s.created_at).toLocaleString("ko-KR")}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={12} style={{ textAlign: "center", padding: 60, color: "#52525b" }}>
                  {filter || typeFilter !== "all" ? "검색 결과가 없습니다" : "아직 제출자가 없습니다"}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Detail Panel */}
        {selected && (() => {
          const t = typeNames[selected.resultType];
          const topScore = Math.max(...Object.values(selected.scores));
          return (
            <div style={{ width: 400, background: "#18181b", borderLeft: "1px solid #27272a", overflowY: "auto", flexShrink: 0 }}>
              <div style={{ padding: "16px 24px", borderBottom: "1px solid #27272a", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h2 style={{ fontSize: 17, fontWeight: 700, color: "#fff", margin: 0 }}>{selected.name}</h2>
                <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "#52525b", fontSize: 22, cursor: "pointer" }}>×</button>
              </div>
              <div style={{ padding: 24 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
                  <div style={{ background: "#27272a", borderRadius: 8, padding: 12 }}>
                    <p style={{ fontSize: 11, color: "#52525b", margin: 0 }}>학번</p>
                    <p style={{ fontSize: 14, color: "#e4e4e7", margin: "4px 0 0", fontFamily: "monospace" }}>{selected.studentId}</p>
                  </div>
                  <div style={{ background: "#27272a", borderRadius: 8, padding: 12 }}>
                    <p style={{ fontSize: 11, color: "#52525b", margin: 0 }}>유형</p>
                    <p style={{ fontSize: 14, color: t?.color || "#fff", margin: "4px 0 0", fontWeight: 700 }}>{t?.emoji} {selected.isLatent ? "잠재적 " : ""}{t?.name}</p>
                  </div>
                </div>

                <p style={{ fontSize: 11, color: "#52525b", letterSpacing: 1, marginBottom: 10 }}>점수 분포</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {Object.entries(typeNames).map(([key, info]) => {
                    const score = selected.scores[key] || 0;
                    const pct = topScore > 0 ? (score / topScore) * 100 : 0;
                    const isTop = key === selected.resultType;
                    return (
                      <div key={key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ width: 24, textAlign: "center" }}>{info.emoji}</span>
                        <span style={{ width: 80, fontSize: 12, color: isTop ? info.color : "#71717a", fontWeight: isTop ? 700 : 400 }}>{info.name}</span>
                        <div style={{ flex: 1, height: 6, background: "#27272a", borderRadius: 3, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${pct}%`, background: isTop ? info.color : `${info.color}50`, borderRadius: 3, transition: "width 0.3s" }} />
                        </div>
                        <span style={{ width: 24, textAlign: "right", fontSize: 12, color: isTop ? "#fff" : "#52525b" }}>{score}</span>
                      </div>
                    );
                  })}
                </div>

                {/* 유형 가이드 */}
                {(() => {
                  const ht = hackerTypes[selected.resultType as HackerTypeKey];
                  if (!ht) return null;
                  const isL = selected.isLatent;
                  const tagline = isL ? ht.latentTagline : ht.tagline;
                  const description = isL ? ht.latentDescription : ht.description;
                  const traits = isL ? ht.latentTraits : ht.traits;
                  const strengths = isL ? ht.latentStrengths : ht.strengths;
                  const blindspot = isL ? ht.latentBlindspot : ht.blindspot;
                  const growthTip = isL ? ht.latentGrowthTip : ht.growthTip;
                  const quote = isL ? ht.latentQuote : ht.quote;
                  return (
                    <div style={{ marginTop: 24, borderTop: "1px solid #27272a", paddingTop: 20 }}>
                      <p style={{ fontSize: 11, color: "#52525b", letterSpacing: 1, marginBottom: 12 }}>유형 가이드</p>
                      <p style={{ fontSize: 14, color: ht.color, fontWeight: 600, margin: "0 0 6px" }}>{tagline}</p>
                      <p style={{ fontSize: 12, color: "#a1a1aa", lineHeight: 1.6, margin: "0 0 16px" }}>{description}</p>

                      <p style={{ fontSize: 11, color: "#52525b", letterSpacing: 1, marginBottom: 6 }}>특성</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                        {traits.map((tr) => (
                          <span key={tr} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 4, background: `${ht.color}15`, color: ht.color }}>{tr}</span>
                        ))}
                      </div>

                      <p style={{ fontSize: 11, color: "#52525b", letterSpacing: 1, marginBottom: 6 }}>강점</p>
                      <ul style={{ margin: "0 0 14px", paddingLeft: 16 }}>
                        {strengths.map((s) => (
                          <li key={s} style={{ fontSize: 12, color: "#a1a1aa", lineHeight: 1.6 }}>{s}</li>
                        ))}
                      </ul>

                      <p style={{ fontSize: 11, color: "#52525b", letterSpacing: 1, marginBottom: 6 }}>사각지대</p>
                      <p style={{ fontSize: 12, color: "#f87171", margin: "0 0 14px", lineHeight: 1.6 }}>{blindspot}</p>

                      <p style={{ fontSize: 11, color: "#52525b", letterSpacing: 1, marginBottom: 6 }}>성장 팁</p>
                      <p style={{ fontSize: 12, color: "#34d399", margin: "0 0 14px", lineHeight: 1.6 }}>{growthTip}</p>

                      <p style={{ fontSize: 12, color: "#71717a", fontStyle: "italic", margin: "0", borderLeft: `2px solid ${ht.color}`, paddingLeft: 10 }}>
                        &ldquo;{quote}&rdquo;
                      </p>
                    </div>
                  );
                })()}

                <p style={{ fontSize: 11, color: "#52525b", marginTop: 20 }}>
                  제출: {new Date(selected.created_at).toLocaleString("ko-KR")}
                </p>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
