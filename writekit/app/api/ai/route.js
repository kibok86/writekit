// app/api/ai/route.js
// Groq API 키는 서버에서만 사용 — 사용자에게 절대 노출되지 않음

export async function POST(request) {
  const { systemPrompt, userText } = await request.json();

  if (!userText?.trim()) {
    return Response.json({ error: "텍스트를 입력해주세요" }, { status: 400 });
  }

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // 키는 Vercel 환경변수에 저장 — 코드에 절대 하드코딩 X
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      max_tokens: 1000,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userText },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    return Response.json({ error: err.error?.message || "API 오류" }, { status: res.status });
  }

  const data = await res.json();
  return Response.json({ result: data.choices[0].message.content });
}
