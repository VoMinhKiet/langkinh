import type { Chat, The } from '../../models/phan-ung/chat.ts'

/** Hình nhỏ cho thể và màu của chất: viên vuông là rắn, giọt là lỏng hoặc dung dịch, vòng mờ là khí. Chỉ trang trí, chữ bên cạnh đã nói đủ. */
export function ChamMau({ chat, the = chat.the }: { chat: Chat; the?: The }) {
  return <span className="cham-mau" data-the={the} style={{ '--mau-chat': `var(--hc-${the === 'r' ? chat.mauRan : chat.mau})` } as React.CSSProperties} aria-hidden="true" />
}
