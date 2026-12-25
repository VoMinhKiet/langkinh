// Model: phím gợi ý phía trên bàn phím code. Nhìn chỗ con trỏ đang đứng để đoán thứ sắp cần gõ. Thuần TS.
import type { Ngu } from './may/coSo.ts'
import { KIEU, TU_KHOA } from './toMau.ts'
import { chenMau, dauDong, type Soan } from './soan.ts'

export interface PhimGoiY {
  /** Chữ trên phím. */
  hien: string
  /** Mẫu chèn vào, dấu | là chỗ con trỏ đứng sau khi chèn. */
  mau: string
  loai: 'bien' | 'lenh' | 'dau'
  /** Số kí tự gõ dở phải bỏ trước khi chèn. */
  bo?: number
}
const lenh = (hien: string, mau = hien): PhimGoiY => ({ hien, mau, loai: 'lenh' })
const dau = (hien: string, mau = hien): PhimGoiY => ({ hien, mau, loai: 'dau' })

const DAU_DONG: Record<Ngu, readonly PhimGoiY[]> = {
  py: [lenh('print( )', 'print(|)'), lenh('if', 'if |:'), lenh('for', 'for i in range(|):'), lenh('while', 'while |:'), lenh('def', 'def |():'), lenh('return', 'return ')],
  cpp: [lenh('cout', 'cout << | << endl;'), lenh('cin', 'cin >> |;'), lenh('int', 'int '), lenh('double', 'double '), lenh('string', 'string '), lenh('if', 'if (|) {\n    \n}'), lenh('for', 'for (int i = 0; i < |; i++) {\n    \n}'), lenh('while', 'while (|) {\n    \n}'), lenh('return', 'return |;')],
  java: [lenh('println', 'System.out.println(|);'), lenh('int', 'int '), lenh('double', 'double '), lenh('String', 'String '), lenh('Scanner', 'Scanner sc = new Scanner(System.in);'), lenh('if', 'if (|) {\n    \n}'), lenh('for', 'for (int i = 0; i < |; i++) {\n    \n}'), lenh('while', 'while (|) {\n    \n}'), lenh('return', 'return |;')],
}
const GIA_TRI: Record<Ngu, readonly PhimGoiY[]> = {
  py: [lenh('int(input())'), lenh('input()'), lenh('float(input())'), dau('" "', '"|"'), dau('[ ]', '[|]')],
  cpp: [dau('" "', '"|"'), lenh('true'), lenh('false')],
  java: [lenh('sc.nextInt()'), lenh('sc.nextLine()'), lenh('sc.nextDouble()'), dau('" "', '"|"'), lenh('true'), lenh('false')],
}
const SAU_TEN: Record<Ngu, readonly PhimGoiY[]> = {
  py: [dau('='), dau('+='), dau('=='), dau('+'), dau('-'), dau('*'), dau('/'), dau('%'), dau('<'), dau('>'), lenh('and'), lenh('or')],
  cpp: [dau('='), dau('<<'), dau('>>'), dau('+='), dau('++'), dau('=='), dau('+'), dau('-'), dau('*'), dau('/'), dau('%'), dau('<'), dau('>'), dau('&&'), dau('||')],
  java: [dau('='), dau('+='), dau('++'), dau('=='), dau('+'), dau('-'), dau('*'), dau('/'), dau('%'), dau('<'), dau('>'), dau('&&'), dau('||')],
}
const HAM_SAN: Record<Ngu, readonly string[]> = {
  py: ['print(|)', 'input(|)', 'range(|)', 'len(|)', 'int(|)', 'float(|)', 'str(|)', 'abs(|)', 'max(|)', 'min(|)', 'sum(|)', 'round(|)', 'append(|)', 'type(|)'],
  cpp: ['cout << |', 'cin >> |', 'endl', 'getline(cin, |)', 'sqrt(|)', 'pow(|)', 'abs(|)', 'max(|)', 'min(|)', 'swap(|)', 'to_string(|)', 'stoi(|)', '#include <|>'],
  java: ['System.out.println(|);', 'System.out.print(|);', 'Math.sqrt(|)', 'Math.pow(|)', 'Math.abs(|)', 'Math.max(|)', 'Math.min(|)', 'nextInt()', 'nextLine()', 'nextDouble()', 'length', 'equals(|)', 'Integer.parseInt(|)'],
}

const KIEU_C = '(?:int|long|short|float|double|char|bool|boolean|string|String|auto|void|Scanner|vector\\s*<[^>]*>|ArrayList\\s*<[^>]*>|[A-Z]\\w*)'
/** Tên biến và hàm có trong code, tên mới nhất đứng trước. */
export function tenTrongCode(chu: string, ngu: Ngu): string[] {
  const ma = chu.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, '""').replace(ngu === 'py' ? /#[^\n]*/g : /\/\/[^\n]*/g, '')
  const kq: string[] = []
  const them = (t: string | undefined) => {
    if (t && !TU_KHOA[ngu].has(t) && !KIEU[ngu].has(t) && t !== 'main' && t !== 'args' && t !== 'Main') kq.push(t)
  }
  if (ngu === 'py') {
    for (const m of ma.matchAll(/^[ \t]*([\p{L}_][\p{L}\p{N}_]*(?:\s*,\s*[\p{L}_][\p{L}\p{N}_]*)*)\s*=(?!=)|\bfor\s+([\p{L}_][\p{L}\p{N}_, ]*?)\s+in\b|\b(?:def|class)\s+([\p{L}_][\p{L}\p{N}_]*)\s*(?:\(([^)]*)\))?/gmu)) {
      for (const t of [m[1], m[2], m[3], m[4]]) t?.split(',').forEach((x) => them(x.trim().split(/[=:]/)[0].trim()))
    }
  } else {
    for (const m of ma.matchAll(new RegExp(`\\b${KIEU_C}(?:\\s*\\[\\s*\\])*[\\s*&]+([\\p{L}_][\\p{L}\\p{N}_]*)([^;(){]*)`, 'gu'))) {
      them(m[1])
      for (const n of (m[2] ?? '').matchAll(/,\s*\*?([\p{L}_][\p{L}\p{N}_]*)(?=\s*(?:[,=[]|$))/gu)) them(n[1])
    }
    for (const m of ma.matchAll(/\b(?:struct|class)\s+(\w+)/g)) them(m[1])
  }
  return [...new Set(kq.reverse())].filter((t) => /^[\p{L}_][\p{L}\p{N}_]*$/u.test(t))
}

const khongDau = (s: string): string => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** Các phím gợi ý cho chỗ con trỏ đang đứng. */
export function goiYPhim(s: Soan, ngu: Ngu, toiDa = 14): PhimGoiY[] {
  const dong = s.chu.slice(dauDong(s.chu, s.a), s.a)
  const nhay = (dong.match(/"/g) ?? []).length % 2 === 1
  const trong = dong.trim()
  const bien = tenTrongCode(s.chu, ngu)
  if (nhay) return [dau('ra khỏi " "', '\u0000')]
  const go = dong.match(/[\p{L}_][\p{L}\p{N}_]*$/u)?.[0] ?? ''
  const sauCham = /\.\s*[\p{L}\p{N}_]*$/u.test(dong) && !/\d\.$/.test(dong)

  if (go) {
    const g = khongDau(go)
    const hop = (t: string) => khongDau(t).startsWith(g) && t !== go
    const kq: PhimGoiY[] = []
    for (const b of bien) if (hop(b)) kq.push({ hien: b, mau: b, loai: 'bien', bo: go.length })
    if (trong === go) for (const m of DAU_DONG[ngu]) if (hop(m.hien)) kq.push({ ...m, bo: go.length })
    for (const h of HAM_SAN[ngu]) if (hop(h) && !kq.some((k) => k.mau === h)) kq.push({ hien: h.replace('(|)', '( )').replace('|', ''), mau: h, loai: 'lenh', bo: go.length })
    for (const k of [...TU_KHOA[ngu], ...KIEU[ngu]]) if (hop(k) && !kq.some((x) => x.hien === k)) kq.push({ hien: k, mau: k + ' ', loai: 'lenh', bo: go.length })
    if (kq.length && !bien.includes(go)) return kq.slice(0, toiDa)
    return [...kq.slice(0, 4), ...cach(SAU_TEN[ngu], dong)].slice(0, toiDa)
  }
  if (sauCham) {
    const truong = [...s.chu.matchAll(/\.([\p{L}_][\p{L}\p{N}_]*)/gu)].map((m) => m[1])
    const san = ngu === 'py' ? ['append(|)', 'copy()', 'split()'] : ngu === 'cpp' ? ['size()', 'push_back(|)', 'length()'] : ['nextInt()', 'nextLine()', 'length', 'length()', 'equals(|)']
    const cac = [...new Set([...truong.filter((t) => !san.some((x) => x.startsWith(t))), ...san])]
    return cac.map((t) => ({ hien: t.replace('(|)', '( )'), mau: t, loai: 'lenh' as const })).slice(0, toiDa)
  }
  if (!trong) {
    const tren = s.chu.slice(0, dauDong(s.chu, s.a)).split('\n').slice(0, -1)
    const le = dong.length
    const moDau: PhimGoiY[] = []
    if (ngu === 'py') {
      const cungMuc = [...tren].reverse().find((d) => d.trim() && d.match(/^ */)![0].length <= le)
      const vuaTrong = [...tren].reverse().find((d) => d.trim())
      if (cungMuc && /^\s*(if|elif)\b/.test(cungMuc) && vuaTrong !== cungMuc && cungMuc.match(/^ */)![0].length === le) moDau.push(lenh('else', 'else:'), lenh('elif', 'elif |:'))
      else if (le >= 4 && /^\s*(if|elif)\b/.test([...tren].reverse().find((d) => d.trim() && d.match(/^ */)![0].length === le - 4) ?? '') && vuaTrong && vuaTrong.match(/^ */)![0].length === le) moDau.push({ ...lenh('else', 'else:'), bo: 4 }, { ...lenh('elif', 'elif |:'), bo: 4 })
    }
    const loc = DAU_DONG[ngu].filter((l) => l.hien !== 'return' || (ngu === 'py' ? /^def /m.test(s.chu) && le > 0 : true))
    const trongLap = tren.some((d) => /^\s*(for|while)\b/.test(d) && d.match(/^ */)![0].length < le)
    return [...moDau, ...loc.slice(0, 2), ...bien.slice(0, 5).map((t): PhimGoiY => ({ hien: t, mau: t, loai: 'bien' })), ...loc.slice(2), ...(trongLap ? [lenh('break', ngu === 'py' ? 'break' : 'break;')] : [])].slice(0, toiDa)
  }
  if (/[)\]\d"']$/.test(trong)) return cach([...(ngu === 'cpp' && /\bcout\b/.test(dong) ? [dau('<<'), lenh('<< endl;', '<< endl;')] : []), ...SAU_TEN[ngu].filter((d) => d.hien !== '=' && d.hien !== '++'), ...(ngu === 'py' ? [dau(':')] : [dau(';')])], dong).slice(0, toiDa)
  if (ngu !== 'py' && /[}]$/.test(trong)) return [lenh('else', ' else {\n    |\n}'), lenh('else if', ' else if (|) {\n    \n}')]
  const cb = bien.slice(0, 7).map((t): PhimGoiY => ({ hien: t, mau: t, loai: 'bien' }))
  if (ngu === 'cpp' && /<<$/.test(trong)) return [...cb, dau('" "', '"|"'), lenh('endl', 'endl;')]
  if (ngu === 'cpp' && /#$/.test(trong)) return [lenh('include', 'include <|>')]
  return [...cb, ...GIA_TRI[ngu]].slice(0, toiDa)
}
/** Dấu phép tính có dấu cách hai bên cho dễ đọc. */
function cach(ds: readonly PhimGoiY[], dong: string): PhimGoiY[] {
  const co = /\s$/.test(dong) || !dong
  return ds.map((d) => (d.hien === '++' || d.hien === ':' || d.hien === ';' || d.hien.startsWith('<< ') ? (d.hien.startsWith('<< ') && !co ? { ...d, mau: ' ' + d.mau } : d) : { ...d, mau: `${co ? '' : ' '}${d.mau} ` }))
}
/** Bấm một phím gợi ý. */
export function chonGoiY(s: Soan, p: PhimGoiY): Soan {
  if (p.mau === '\u0000') {
    const j = s.chu.indexOf('"', s.b)
    const i = j < 0 ? s.b : j + 1
    return { ...s, a: i, b: i }
  }
  return chenMau({ ...s, a: s.a - (p.bo ?? 0) }, p.mau)
}

/** Hàng dấu hay dùng nhất của từng ngôn ngữ, và lớp phím số. */
export const HANG_DAU: Record<Ngu, readonly string[]> = {
  py: ['(', ')', '"', '=', ':', ',', '+', '-', '<', '>'],
  cpp: ['(', ')', '"', '=', ';', '<', '>', '{', '}', ','],
  java: ['(', ')', '"', '=', ';', '.', '+', '{', '}', ','],
}
export const LOP_SO: readonly (readonly string[])[] = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['+', '-', '*', '/', '%', '=', '<', '>', '!', '&'],
  ['[', ']', '{', '}', "'", '|', '_', '#', '\\'],
]
export const LOP_CHU: readonly (readonly string[])[] = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((h) => [...h])
