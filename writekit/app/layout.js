export const metadata = {
  title: "WriteKit — AI 글쓰기 도구",
  description: "이메일 다듬기, 말투 바꾸기, 요약, 번역 — 무료 AI 글쓰기 도구 모음",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
