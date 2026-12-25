import type { ReactNode } from 'react'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'

const HINH: Record<Ngu, ReactNode> = {
  // Chú rắn cuộn quanh quyển sách
  py: (
    <>
      <path d="M22 86h78l8 10H14z" fill="var(--c-yellow)" /><path d="M24 74h74v12H24z" fill="var(--surface)" /><path d="M24 80h74" strokeWidth="1.5" />
      <path d="M108 52q2 16-14 16H34q-14 0-14-11t14-11h40q14 0 14-11t-14-11H62" fill="none" stroke="var(--ink)" strokeWidth="19" /><path d="M108 52q2 16-14 16H34q-14 0-14-11t14-11h40q14 0 14-11t-14-11H62" fill="none" stroke="var(--c-green)" strokeWidth="13" />
      <path d="M26 57.5h62" strokeWidth="3" /><path d="M42 64v8M58 64v8M74 64v8M46 42v7M62 42v7M81 38l-5-4" stroke="var(--c-yellow)" strokeWidth="4" />
      <path d="M36 36l-5 6M36 36l-9 1" stroke="var(--c-red)" fill="none" /><ellipse cx="50" cy="24" rx="23" ry="16" fill="var(--c-green)" /><path d="M42 20v.01M59 20v.01" strokeWidth="6.5" /><path d="M42 29q8 6 16 0" fill="none" />
    </>
  ),
  // Tên lửa: chạy nhanh
  cpp: (
    <>
      <path d="M96 16l3 5 5 3-5 3-3 5-3-5-5-3 5-3zM18 60l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="var(--c-yellow)" strokeWidth="2" />
      <path d="M46 74q-6 12-14 26q16-4 22-10zM60 78q0 12 4 22q8-12 8-20z" fill="var(--c-yellow)" /><path d="M52 78q-4 10-8 16q10-3 14-10z" fill="var(--c-red)" />
      <path d="M38 62q-16 2-20 20l18-4zM80 64q14 4 16 22l-17-7z" fill="var(--c-red)" />
      <path d="M58 6q28 24 24 56l-8 20H42l-8-20q-4-32 24-56z" fill="var(--surface)" /><path d="M58 6q14 12 20 28H38Q44 18 58 6z" fill="var(--c-blue)" />
      <circle cx="58" cy="50" r="12" fill="var(--sky)" /><path d="M53 48v.01M63 48v.01" strokeWidth="4.5" /><path d="M53 54q5 4 10 0" fill="none" strokeWidth="2.2" /><path d="M42 72h32" />
    </>
  ),
  // Ly cà phê có mặt cười đứng trên bánh răng
  java: (
    <>
      <path d="M42 26q-8-8 0-15M60 26q-8-9 0-18M78 26q-8-8 0-15" fill="none" stroke="var(--text-muted)" strokeWidth="4.5" />
      <path d="M92 44h8q14 0 14 14t-16 15h-8" fill="none" strokeWidth="8" /><path d="M92 44h8q14 0 14 14t-16 15h-8" fill="none" stroke="var(--c-red)" strokeWidth="3" />
      <path d="M26 34h70v30q0 24-24 24H50q-24 0-24-24z" fill="var(--c-red)" /><path d="M26 34h70v9H26z" fill="var(--surface)" />
      <path d="M50 58v.01M72 58v.01" strokeWidth="7" /><path d="M52 69q9 8 18 0" fill="none" /><path d="M14 94h94q-4 8-14 8H28q-10 0-14-8z" fill="var(--c-yellow)" />
    </>
  ),
}
/** Hình tự vẽ cho ba ngôn ngữ, không dùng biểu trưng của họ. */
export const HinhNgu = ({ ngu }: { ngu: Ngu }) => (
  <svg className="lt-hinh-ngu" viewBox="0 0 120 106" aria-hidden="true" focusable="false" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{HINH[ngu]}</svg>
)
