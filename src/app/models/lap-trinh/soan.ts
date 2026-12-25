// Model: các thao tác sửa chữ của trình soạn code: chèn, xóa lùi, xuống dòng, thụt lề, tự đóng ngoặc. Thuần TS.
import type { CachSua, Ngu } from './may/coSo.ts'

/** Nội dung và vùng đang chọn (a = b khi chỉ có con trỏ). */
export interface Soan {
  chu: string
  a: number
  b: number
}
export const THUT = 4
const DONG: Record<string, string> = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" }

export const dauDong = (chu: string, i: number): number => chu.lastIndexOf('\n', i - 1) + 1
export const cuoiDong = (chu: string, i: number): number => {
  const j = chu.indexOf('\n', i)
  return j < 0 ? chu.length : j
}

/** Thay vùng đang chọn bằng `t`, con trỏ đứng cách cuối `t` một đoạn `lui`. */
export function chen(s: Soan, t: string, lui = 0): Soan {
  const i = s.a + t.length - lui
  return { chu: s.chu.slice(0, s.a) + t + s.chu.slice(s.b), a: i, b: i }
}
/** Chèn một khối mẫu, các dòng sau thụt theo dòng đang đứng. Dấu | trong mẫu là chỗ đặt con trỏ. */
export function chenMau(s: Soan, mau: string): Soan {
  const le = s.chu.slice(dauDong(s.chu, s.a), s.a).match(/^ */)![0]
  const t = mau.replace(/\n/g, '\n' + le)
  const i = t.indexOf('|')
  return i < 0 ? chen(s, t) : chen(s, t.slice(0, i) + t.slice(i + 1), t.length - i - 1)
}

/** Gõ một kí tự: tự thêm dấu đóng, gõ đè lên dấu đóng có sẵn, và bớt thụt khi gõ } ở đầu dòng. */
export function go(s: Soan, ch: string): Soan {
  const sau = s.chu[s.b] ?? ''
  const truoc = s.chu[s.a - 1] ?? ''
  if (s.a !== s.b && DONG[ch]) return { chu: s.chu.slice(0, s.a) + ch + s.chu.slice(s.a, s.b) + DONG[ch] + s.chu.slice(s.b), a: s.a + 1, b: s.b + 1 }
  if (s.a === s.b && sau === ch && /[)\]}"']/.test(ch)) return { ...s, a: s.a + 1, b: s.b + 1 }
  if (ch === '}') {
    const d = dauDong(s.chu, s.a)
    const le = s.chu.slice(d, s.a)
    if (le.length >= THUT && /^ +$/.test(le)) return chen({ ...s, a: s.a - THUT }, ch)
  }
  if (DONG[ch] && /^[\s)\]};,:]?$/.test(sau) && !(/["']/.test(ch) && /[\p{L}\p{N}"'\\]/u.test(truoc))) return chen(s, ch + DONG[ch], 1)
  return chen(s, ch)
}

/** Phím xóa lùi: xóa cả cặp ngoặc rỗng, xóa một lần cả nấc thụt lề. */
export function xoaLui(s: Soan): Soan {
  if (s.a !== s.b) return chen(s, '')
  if (!s.a) return s
  const t = s.chu[s.a - 1]
  if (DONG[t] && s.chu[s.a] === DONG[t]) return chen({ ...s, a: s.a - 1, b: s.a + 1 }, '')
  const le = s.chu.slice(dauDong(s.chu, s.a), s.a)
  if (le && /^ +$/.test(le)) return chen({ ...s, a: s.a - ((le.length - 1) % THUT) - 1 }, '')
  const doi = /[\udc00-\udfff]/.test(t) ? 2 : 1
  return chen({ ...s, a: s.a - doi }, '')
}

/** Enter: giữ mức thụt của dòng trên, mở khối thì thụt thêm, đứng giữa { } thì tách thành ba dòng. */
export function xuongDong(s: Soan, ngu: Ngu): Soan {
  const dong = s.chu.slice(dauDong(s.chu, s.a), s.a)
  let le = dong.match(/^ */)![0]
  const gon = dong.replace(ngu === 'py' ? /#.*$/ : /\/\/.*$/, '').trimEnd()
  if (ngu === 'py') {
    if (/:$/.test(gon)) le += ' '.repeat(THUT)
    else if (/^\s*(return\b.*|break|continue|pass)$/.test(gon)) le = le.slice(THUT)
  } else if (/\{$/.test(gon)) {
    if (s.chu[s.b] === '}') return chen(s, `\n${le}${' '.repeat(THUT)}\n${le}`, le.length + 1)
    le += ' '.repeat(THUT)
  } else if (/^\s*(case\b.*|default\s*):$/.test(gon)) le += ' '.repeat(THUT)
  return chen(s, '\n' + le)
}

/** Thụt vào hoặc lùi ra mọi dòng đang chọn. Chỉ có con trỏ mà thụt vào thì chèn dấu cách tới nấc kế tiếp. */
export function thut(s: Soan, vao: boolean): Soan {
  if (vao && s.a === s.b) return chen(s, ' '.repeat(THUT - ((s.a - dauDong(s.chu, s.a)) % THUT)))
  const d = dauDong(s.chu, s.a)
  const c = cuoiDong(s.chu, s.b)
  let dau = 0
  let tong = 0
  const moi = s.chu.slice(d, c).split('\n').map((x, i) => {
    const k = vao ? (x.trim() ? THUT : 0) : -Math.min(THUT, x.match(/^ */)![0].length)
    if (!i) dau = k
    tong += k
    return k > 0 ? ' '.repeat(k) + x : x.slice(-k)
  })
  return { chu: s.chu.slice(0, d) + moi.join('\n') + s.chu.slice(c), a: Math.max(d, s.a + dau), b: Math.max(d, s.b + tong) }
}

export type Huong = 'trai' | 'phai' | 'len' | 'xuong' | 'dau' | 'cuoi'
export function dichConTro(s: Soan, h: Huong): Soan {
  const tai = (i: number): Soan => ({ ...s, a: i, b: i })
  const { chu } = s
  if (h === 'trai') return tai(s.a !== s.b ? s.a : Math.max(0, s.a - 1))
  if (h === 'phai') return tai(s.a !== s.b ? s.b : Math.min(chu.length, s.b + 1))
  const d = dauDong(chu, s.b)
  if (h === 'dau') return tai(d)
  if (h === 'cuoi') return tai(cuoiDong(chu, s.b))
  const cot = s.b - d
  if (h === 'len') return d ? tai(Math.min(dauDong(chu, d - 1) + cot, d - 1)) : tai(0)
  const ke = cuoiDong(chu, s.b)
  return ke === chu.length ? tai(ke) : tai(Math.min(ke + 1 + cot, cuoiDong(chu, ke + 1)))
}

/** Áp cách sửa một chạm mà câu báo lỗi đưa ra. */
export function apSua(chu: string, sua: CachSua): Soan {
  const dong = chu.split('\n')
  const truoc = dong.slice(0, sua.dong - 1).reduce((t, d) => t + d.length + 1, 0)
  const i = Math.min(truoc + sua.cot, chu.length)
  return chen({ chu, a: i, b: i + (sua.bo ?? 0) }, sua.chen)
}
