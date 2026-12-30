export const MAX_MESSAGE_LENGTH = 200
export const WRITE_INTERVAL_SECONDS = 30

export type GuestbookEntry = { id: number; message: string; createdAt: string }

// 남길 수 있는 글이면 다듬어서 돌려주고, 아니면 null이다. 휴대폰과 서버가 같이 쓴다.
export function cleanMessage(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const message = value
    .replace(/\r\n?/g, '\n')
    .replace(/[^\P{Cc}\n]|\p{Cs}/gu, '') // 줄바꿈을 뺀 제어 문자와 깨진 글자
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  // 보이지 않는 글자만 있으면 빈 글로 본다. U+3164는 한글 채움 문자다.
  const visible = message.replace(/[\p{C}\p{Z}\s\u3164]/gu, '')
  return visible && message.length <= MAX_MESSAGE_LENGTH ? message : null
}
