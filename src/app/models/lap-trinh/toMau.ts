// Model: chia một đoạn code thành các mảnh để tô màu. Code gõ dở hay gõ sai vẫn chia được. Thuần TS.
import type { Ngu } from './may/coSo.ts'

/** khoa: từ khóa · kieu: kiểu dữ liệu · ham: tên hàm đang gọi · trong: ô trống cần điền. */
export type LoaiManh = 'khoa' | 'kieu' | 'chuoi' | 'so' | 'ghi' | 'ham' | 'dau' | 'ten' | 'cach' | 'trong'
export interface Manh {
  k: LoaiManh
  t: string
}

const tu = (s: string) => new Set(s.split(' '))
export const TU_KHOA: Record<Ngu, ReadonlySet<string>> = {
  py: tu('and as break class continue def del elif else except False finally for from global if import in is lambda match case None nonlocal not or pass raise return self True try while with'),
  cpp: tu('break case class const continue default delete do else false for if namespace new nullptr return struct switch true using void while public private'),
  java: tu('break case class const continue default do else extends false final for if import new null private public return static super switch this true void while record'),
}
export const KIEU: Record<Ngu, ReadonlySet<string>> = {
  py: tu('int float str bool list dict set tuple'),
  cpp: tu('int long short float double char bool string vector auto unsigned size_t'),
  java: tu('int long short byte float double char boolean String Integer Double Scanner ArrayList Math System'),
}

const MAU: Record<Ngu, RegExp> = {
  py: /(#[^\n]*)|("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|[fr]?"(?:\\.|[^"\\\n])*"?|[fr]?'(?:\\.|[^'\\\n])*'?)|(\d[\d_]*(?:\.\d+)?)|([\p{L}_][\p{L}\p{N}_]*)|(\s+)|(.)/gsu,
  cpp: /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|#[^\n]*)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\d[\d_]*(?:\.\d+)?[fFlLuU]*)|([\p{L}_][\p{L}\p{N}_]*)|(\s+)|(.)/gsu,
  java: /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\d[\d_]*(?:\.\d+)?[fFlLdD]?)|([\p{L}_][\p{L}\p{N}_]*)|(\s+)|(.)/gsu,
}

/** Chia code thành từng dòng, mỗi dòng là các mảnh có loại. */
export function toMau(code: string, ngu: Ngu): Manh[][] {
  const dong: Manh[][] = [[]]
  const them = (k: LoaiManh, t: string) => {
    t.split('\n').forEach((p, i) => {
      if (i) dong.push([])
      if (!p) return
      const d = dong[dong.length - 1]
      const cuoi = d[d.length - 1]
      if (cuoi && cuoi.k === k && (k === 'dau' || k === 'cach')) cuoi.t += p
      else d.push({ k, t: p })
    })
  }
  for (const m of code.matchAll(MAU[ngu])) {
    const [t, ghi, chuoi, so, ten, cach] = m
    if (ghi) them('ghi', t)
    else if (chuoi) them('chuoi', t)
    else if (so) them('so', t)
    else if (ten) {
      const sau = code.slice(m.index + t.length).match(/^\s*(.)/s)?.[1]
      them(TU_KHOA[ngu].has(t) ? 'khoa' : KIEU[ngu].has(t) ? 'kieu' : sau === '(' ? 'ham' : 'ten', t)
    } else if (cach) them('cach', t)
    else them('dau', t)
  }
  return dong
}
