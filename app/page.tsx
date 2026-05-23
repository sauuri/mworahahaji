"use client";

import { useState } from "react";

interface Result {
  light: string[];
  deep: string[];
  avoid: string[];
  tip: string;
}

const SITUATION_PRESETS = [
  { emoji: "💑", label: "소개팅" },
  { emoji: "☕", label: "선배와 커피" },
  { emoji: "🎉", label: "모임 / MT" },
  { emoji: "👔", label: "면접 대기실" },
  { emoji: "🍺", label: "직장 회식" },
  { emoji: "📚", label: "교수 상담" },
  { emoji: "🤝", label: "처음 만난 사람" },
  { emoji: "👨‍👩‍👧", label: "어색한 친척" },
];

const PURPOSE_PRESETS = [
  "가볍게 친해지기",
  "진로 조언 듣기",
  "좋은 인상 남기기",
  "같이 일하게 될 것 같아서",
  "그냥 어색해서",
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className={`btn-copy${copied ? " copied" : ""}`} onClick={copy}>
      {copied ? "✓" : "복사"}
    </button>
  );
}

export default function Page() {
  const [situation, setSituation] = useState("");
  const [purpose, setPurpose] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const generate = async () => {
    if (!situation.trim() || !purpose.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation: situation.trim(), purpose: purpose.trim() }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      alert("오류가 발생했어요. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setSituation("");
    setPurpose("");
  };

  return (
    <main style={{ minHeight: "100vh", padding: "24px 16px", display: "flex", flexDirection: "column", alignItems: "center" }}>

      {/* Header */}
      <div style={{ width: "100%", maxWidth: 420, marginBottom: 20, textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 20, padding: "6px 16px", marginBottom: 14 }}>
          <span style={{ fontSize: 16 }}>💬</span>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "rgba(255,255,255,0.7)", textTransform: "uppercase" }}>뭐라하지</span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#ffffff", marginBottom: 8, lineHeight: 1.3 }}>
          뭐라고 해야 하지?
        </h1>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
          상황 입력하면 대화 주제 뽑아드려요
        </p>
      </div>

      {/* Input Card */}
      <div className="card animate-in" style={{ width: "100%", maxWidth: 420 }}>
        <div className="card-header">
          <span className="tag"><span>🎯</span><span>상황 설정</span></span>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 8, marginBottom: 0 }}>
            어떤 자리인지, 뭘 얻고 싶은지 알려주세요
          </p>
        </div>

        <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 18 }}>

          {/* Situation */}
          <div>
            <div className="label">상황</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 10 }}>
              {SITUATION_PRESETS.map(({ emoji, label }) => (
                <button
                  key={label}
                  className={`preset-btn${situation === label ? " active" : ""}`}
                  onClick={() => setSituation(situation === label ? "" : label)}
                >
                  <span>{emoji}</span> {label}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="직접 입력 (예: 대학원 선배와 커피)"
              value={SITUATION_PRESETS.some(p => p.label === situation) ? "" : situation}
              onChange={(e) => setSituation(e.target.value)}
              onFocus={() => {
                if (SITUATION_PRESETS.some(p => p.label === situation)) setSituation("");
              }}
            />
            {SITUATION_PRESETS.some(p => p.label === situation) && (
              <p style={{ fontSize: 12, color: "#6366f1", marginTop: 5, fontWeight: 600 }}>
                선택됨: {situation}
              </p>
            )}
          </div>

          {/* Purpose */}
          <div>
            <div className="label">목적</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 10 }}>
              {PURPOSE_PRESETS.map((p) => (
                <button
                  key={p}
                  className={`preset-btn${purpose === p ? " active" : ""}`}
                  onClick={() => setPurpose(purpose === p ? "" : p)}
                >
                  {p}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="직접 입력 (예: 연구실 정보 얻기)"
              value={PURPOSE_PRESETS.includes(purpose) ? "" : purpose}
              onChange={(e) => setPurpose(e.target.value)}
              onFocus={() => {
                if (PURPOSE_PRESETS.includes(purpose)) setPurpose("");
              }}
            />
            {PURPOSE_PRESETS.includes(purpose) && (
              <p style={{ fontSize: 12, color: "#6366f1", marginTop: 5, fontWeight: 600 }}>
                선택됨: {purpose}
              </p>
            )}
          </div>

          <button
            className="btn-primary"
            onClick={generate}
            disabled={!situation.trim() || !purpose.trim() || loading}
          >
            {loading ? (
              <><span className="spinner" />주제 뽑는 중...</>
            ) : "💡 대화 주제 뽑아줘"}
          </button>

        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="card animate-in" style={{ width: "100%", maxWidth: 420, marginTop: 16 }}>
          <div className="card-header">
            <span className="tag"><span>✨</span><span>대화 주제</span></span>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 6, marginBottom: 0 }}>
              {situation} · {purpose}
            </p>
          </div>

          <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 22 }}>

            {/* Tip */}
            <div style={{ background: "linear-gradient(135deg, #eef2ff, #f5f3ff)", borderRadius: 12, padding: "12px 16px", border: "1px solid #c7d2fe" }}>
              <div className="label" style={{ color: "#4f46e5", marginBottom: 4 }}>이 상황 핵심 팁</div>
              <p style={{ fontSize: 14, color: "#3730a3", fontWeight: 600, margin: 0, lineHeight: 1.6 }}>
                💡 {result.tip}
              </p>
            </div>

            {/* Light topics */}
            <div>
              <div className="label" style={{ marginBottom: 10 }}>
                🌱 가볍게 시작
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {result.light.map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", background: "#f0f4ff", border: "1px solid #c7d2fe", borderRadius: 10 }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>💬</span>
                    <span style={{ fontSize: 14, color: "#1e1b4b", lineHeight: 1.6, flex: 1 }}>{item}</span>
                    <CopyButton text={item} />
                  </div>
                ))}
              </div>
            </div>

            {/* Deep topics */}
            <div>
              <div className="label" style={{ marginBottom: 10 }}>
                🎯 깊은 질문
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {result.deep.map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", background: "#faf5ff", border: "1px solid #d8b4fe", borderRadius: 10 }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>🔍</span>
                    <span style={{ fontSize: 14, color: "#3b0764", lineHeight: 1.6, flex: 1 }}>{item}</span>
                    <CopyButton text={item} />
                  </div>
                ))}
              </div>
            </div>

            {/* Avoid */}
            <div>
              <div className="label" style={{ marginBottom: 10 }}>
                ⚠️ 피하면 좋은 주제
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {result.avoid.map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 10 }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>🚫</span>
                    <span style={{ fontSize: 14, color: "#7c2d12", lineHeight: 1.6, flex: 1 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button
                className="btn-primary"
                onClick={generate}
                disabled={loading}
                style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)" }}
              >
                {loading ? <><span className="spinner" />다시 뽑는 중...</> : "🔄 다시 뽑아줘"}
              </button>
              <button className="btn-ghost" onClick={reset}>
                다른 상황으로 새로 시작
              </button>
            </div>

          </div>
        </div>
      )}

      <p style={{ marginTop: 24, fontSize: 11, color: "rgba(255,255,255,0.25)", textAlign: "center" }}>
        어색한 순간은 누구에게나 있어요 • 뭐라하지
      </p>
    </main>
  );
}
