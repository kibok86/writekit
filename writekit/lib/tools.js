// lib/tools.js
export const TOOLS = [
  {
    id: "email",
    icon: "✉",
    label: "이메일 다듬기",
    placeholder: "다듬고 싶은 이메일을 붙여넣으세요…",
    opts: [{ key: "tone", label: "톤", vals: ["정중한", "친근한", "간결한", "전문적"] }],
    defaultOpts: { tone: "정중한" },
    prompt: (o) =>
      `당신은 전문 이메일 라이터입니다. 주어진 이메일을 ${o.tone} 톤으로 더 명확하고 효과적으로 다듬어주세요. 핵심 메시지는 유지하고 군더더기는 제거하세요. 다듬은 이메일만 응답하세요.`,
  },
  {
    id: "tone",
    icon: "🎭",
    label: "말투 바꾸기",
    placeholder: "변환할 텍스트를 입력하세요…",
    opts: [{ key: "to", label: "목표 말투", vals: ["친근한 반말", "격식 있는 존댓말", "캐주얼 구어체", "비즈니스 문체"] }],
    defaultOpts: { to: "친근한 반말" },
    prompt: (o) =>
      `당신은 글쓰기 스타일 전문가입니다. 주어진 텍스트의 말투를 '${o.to}' 스타일로 자연스럽게 변환하세요. 내용은 그대로 유지하고 말투만 바꾸세요. 변환된 텍스트만 응답하세요.`,
  },
  {
    id: "summary",
    icon: "📋",
    label: "요약하기",
    placeholder: "요약할 텍스트를 입력하세요…",
    opts: [
      { key: "len", label: "길이", vals: ["짧게 (1-2문장)", "보통 (3-5문장)", "상세히"] },
      { key: "fmt", label: "형식", vals: ["문장형", "글머리 기호", "핵심 키워드"] },
    ],
    defaultOpts: { len: "보통 (3-5문장)", fmt: "문장형" },
    prompt: (o) =>
      `당신은 요약 전문가입니다. 주어진 텍스트를 ${o.len} 분량으로, ${o.fmt} 형식으로 핵심만 담아 요약하세요. 요약본만 응답하세요.`,
  },
  {
    id: "translate",
    icon: "🌐",
    label: "번역하기",
    placeholder: "번역할 텍스트를 입력하세요…",
    opts: [{ key: "lang", label: "번역 언어", vals: ["영어", "일본어", "중국어 (간체)", "스페인어", "프랑스어", "아랍어"] }],
    defaultOpts: { lang: "영어" },
    prompt: (o) =>
      `당신은 전문 번역가입니다. 주어진 텍스트를 ${o.lang}로 자연스럽고 정확하게 번역하세요. 번역문만 응답하세요.`,
  },
];
