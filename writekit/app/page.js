"use client";
import { useState } from "react";
import { TOOLS } from "../lib/tools";

// ── 광고 배너 컴포넌트 (Google AdSense 슬롯으로 교체) ──────────────────
function AdUnit({ label, style }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      background: "#f9f9f7", border: "1px dashed #d4d0c4", borderRadius: 8,
      color: "#aaa", fontSize: 12, ...style
    }}>
      <span style={{ background: "#e0ddd4", borderRadius: 3, padding: "1px 6px", fontSize: 10 }}>AD</span>
      {label}
    </div>
  );
}

export default function Home() {
  const [tid, setTid] = useState("email");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [opts, setOpts] = useState({
    tone: "정중한", to: "친근한 반말",
    len: "보통 (3-5문장)", fmt: "문장형", lang: "영어",
  });

  const cur = TOOLS.find((t) => t.id === tid);

  const run = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ systemPrompt: cur.prompt(opts), userText: input }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setOutput(data.result);
    } catch (e) {
      setOutput("오류: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sw = (id) => { setTid(id); setInput(""); setOutput(""); };

  return (
    <div style={{ minHeight: "100vh", background: "#fafaf8", fontFamily: "system-ui, sans-serif", color: "#1a1a1a" }}>

      {/* ── 상단 배너 광고 ── */}
      <AdUnit label="728×90 Leaderboard · Google AdSense" style={{ height: 60, margin: "0 auto", maxWidth: 760 }} />

      {/* ── 헤더 ── */}
      <header style={{ borderBottom: "1px solid #e8e4dc", padding: "12px 24px", display: "flex", alignItems: "center", gap: 12, background: "#fff" }}>
        <span style={{ fontSize: 20 }}>✦</span>
        <span style={{ fontSize: 20, fontWeight: 600 }}>WriteKit</span>
        <span style={{ fontSize: 12, color: "#888", background: "#f0ede6", padding: "2px 8px", borderRadius: 4 }}>AI 글쓰기 도구</span>
      </header>

      <div style={{ display: "flex", maxWidth: 1100, margin: "0 auto", padding: 24, gap: 24 }}>

        {/* ── 사이드바 ── */}
        <nav style={{ width: 180, flexShrink: 0, display: "flex", flexDirection: "column", gap: 4 }}>
          {TOOLS.map((t) => (
            <button key={t.id} onClick={() => sw(t.id)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
              borderRadius: 8, background: tid === t.id ? "#f0ede6" : "transparent",
              border: tid === t.id ? "1px solid #d4cfc4" : "1px solid transparent",
              cursor: "pointer", textAlign: "left", fontSize: 14,
              color: tid === t.id ? "#1a1a1a" : "#666", fontWeight: tid === t.id ? 500 : 400,
            }}>
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}

          {/* 사이드바 광고 */}
          <AdUnit label="160×600" style={{ marginTop: 20, height: 200, flexDirection: "column" }} />
        </nav>

        {/* ── 메인 ── */}
        <main style={{ flex: 1 }}>
          <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16 }}>{cur.label}</h1>

          {/* 옵션 */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
            {cur.opts.map((opt) => (
              <div key={opt.key} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 13, color: "#666", minWidth: 60 }}>{opt.label}</span>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {opt.vals.map((v) => (
                    <button key={v} onClick={() => setOpts((o) => ({ ...o, [opt.key]: v }))} style={{
                      padding: "3px 12px", borderRadius: 20, fontSize: 13, cursor: "pointer",
                      background: opts[opt.key] === v ? "#1a1a1a" : "#f0ede6",
                      border: "1px solid " + (opts[opt.key] === v ? "#1a1a1a" : "#d4cfc4"),
                      color: opts[opt.key] === v ? "#fff" : "#444",
                      fontWeight: opts[opt.key] === v ? 500 : 400,
                    }}>
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 입력 / 결과 */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {/* 입력 */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 11, color: "#999", textTransform: "uppercase", letterSpacing: 1 }}>입력</span>
                <span style={{ fontSize: 11, color: "#999" }}>{input.length}자</span>
              </div>
              <textarea value={input} onChange={(e) => setInput(e.target.value)}
                placeholder={cur.placeholder}
                style={{
                  width: "100%", height: 220, padding: "12px 14px", resize: "none",
                  background: "#fff", border: "1px solid #e0ddd4", borderRadius: 10,
                  fontSize: 14, lineHeight: 1.7, color: "#1a1a1a", outline: "none",
                }} />
              <button onClick={run} disabled={loading || !input.trim()} style={{
                padding: 10, borderRadius: 10, cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                background: loading || !input.trim() ? "#f0ede6" : "#1a1a1a",
                border: "none", fontSize: 14, fontWeight: 500,
                color: loading || !input.trim() ? "#999" : "#fff",
              }}>
                {loading ? "⏳ 처리 중…" : "✦ 변환하기"}
              </button>
            </div>

            {/* 결과 */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 11, color: "#999", textTransform: "uppercase", letterSpacing: 1 }}>결과</span>
                {output && (
                  <button onClick={copy} style={{
                    fontSize: 12, background: "none", border: "1px solid #e0ddd4",
                    borderRadius: 4, padding: "2px 10px", cursor: "pointer", color: "#666",
                  }}>
                    {copied ? "✓ 복사됨" : "복사"}
                  </button>
                )}
              </div>
              <div style={{
                height: 220, padding: "12px 14px", overflowY: "auto",
                background: "#fff", border: "1px solid #e0ddd4", borderRadius: 10,
                display: "flex", alignItems: output ? "flex-start" : "center",
                justifyContent: output ? "flex-start" : "center",
              }}>
                {loading
                  ? <span style={{ color: "#bbb", fontSize: 14 }}>생성 중…</span>
                  : output
                  ? <p style={{ fontSize: 14, lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap" }}>{output}</p>
                  : <p style={{ fontSize: 14, color: "#ccc", margin: 0 }}>결과가 여기에 표시됩니다</p>}
              </div>

              {/* 네이티브 광고 (결과 후 노출) */}
              {output && (
                <AdUnit label="Native Ad · 결과 하단 노출 · 300×100" style={{ height: 60 }} />
              )}
            </div>
          </div>
        </main>

        {/* ── 우측 사이드바 광고 ── */}
        <aside style={{ width: 160, flexShrink: 0 }}>
          <AdUnit label="300×600" style={{ height: 300, flexDirection: "column" }} />
        </aside>
      </div>
    </div>
  );
}
