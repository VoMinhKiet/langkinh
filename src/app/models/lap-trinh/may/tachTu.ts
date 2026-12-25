// Model: cắt code thành từng từ (tên, số, chuỗi, dấu) cho cả ba ngôn ngữ. Python có thêm từ báo xuống dòng và thụt lề. Thuần TS.
import { LoiMa, type Ngu } from './coSo.ts'

export interface Tu {
  k: 'ten' | 'so' | 'chuoi' | 'f' | 'kitu' | 'dau' | 'dong' | 'thut' | 'lui' | 'het'
  /** Chữ trong code; với chuỗi là nội dung đã bỏ nháy và đổi \n. */
  v: string
  dong: number
  cot: number
  dau: number
  cuoi: number
  so?: number | bigint
  thuc?: boolean
  /** Đuôi của số: 10L, 2.5f. */
  duoi?: string
}

/** Bàn phím điện thoại hay tự đổi nháy thẳng thành nháy cong và chèn dấu cách lạ: đổi lại, giữ nguyên độ dài. */
export const chuanHoa = (ma: string): string => ma.replace(/\r\n?/g, '\n').replace(/[\u201C\u201D\u201E\u201F]/g, '"').replace(/[\u2018\u2019\u201A\u201B]/g, "'").replace(/[\u00A0\u2007\u202F\u200B]/g, ' ').normalize('NFC')

const DAU_C = ['<<=', '>>=', '>>>', '...', '::', '->', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '==', '!=', '<=', '>=', '&&', '||', '<<', '>>', '{', '}', '(', ')', '[', ']', ';', ',', '.', '+', '-', '*', '/', '%', '<', '>', '=', '!', '?', ':', '&', '|', '^', '~', '@']
const DAU_PY = ['**=', '//=', '>>=', '<<=', '->', ':=', '**', '//', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '==', '!=', '<=', '>=', '<<', '>>', '(', ')', '[', ']', '{', '}', ',', ':', '.', ';', '+', '-', '*', '/', '%', '<', '>', '=', '&', '|', '^', '~', '@']

const THOAT: Record<string, string> = { n: '\n', t: '\t', r: '\r', '0': '\0', '\\': '\\', "'": "'", '"': '"', a: '\x07', b: '\b' }
const LA_TEN = /[\p{L}_$]/u
const LA_TEN_SAU = /[\p{L}\p{N}\p{M}_$]/u

export function tachTu(maGoc: string, ngu: Ngu): Tu[] {
  const ma = chuanHoa(maGoc)
  const py = ngu === 'py'
  const dsDau = py ? DAU_PY : DAU_C
  const kq: Tu[] = []
  let i = 0
  let dong = 1
  let dauDong = 0
  let ngoac = 0
  const thut = [0]
  const moNgoac: { d: string; dong: number }[] = []
  const them = (k: Tu['k'], v: string, dau: number, them: Partial<Tu> = {}) => kq.push({ k, v, dong, cot: dau - dauDong, dau, cuoi: i, ...them })

  /** Đọc phần trong nháy, trả về nội dung. Đứng ở kí tự sau nháy mở. */
  const docChuoi = (nhay: string, dau: number, tho: boolean): string => {
    let s = ''
    for (;;) {
      if (i >= ma.length || ma[i] === '\n') {
        const cot = i - dauDong
        throw new LoiMa(`Chuỗi chữ mở bằng ${nhay} nhưng chưa đóng lại.`, dong, { goiY: `Chuỗi chữ phải có ${nhay} ở cả hai đầu.`, sua: { dong, cot: cotDongNhay(ma, dau, i, dauDong, ngu) ?? cot, chen: nhay, ten: `Thêm ${nhay} vào dòng ${dong}` } })
      }
      if (ma[i] === nhay) {
        i++
        return s
      }
      if (ma[i] === '\\' && !tho) {
        const c = ma[i + 1]
        if (c === 'u' && /^[0-9a-fA-F]{4}/.test(ma.slice(i + 2))) {
          s += String.fromCharCode(parseInt(ma.slice(i + 2, i + 6), 16))
          i += 6
          continue
        }
        s += THOAT[c] ?? '\\' + (c ?? '')
        i += 2
        continue
      }
      s += ma[i++]
    }
  }

  while (i < ma.length) {
    // Đầu dòng trong Python: đo thụt lề.
    if (py && i === dauDong && !ngoac) {
      let j = i
      let sau = 0
      while (ma[j] === ' ' || ma[j] === '\t') sau += ma[j++] === '\t' ? 4 - (sau % 4) : 1
      if (j < ma.length && ma[j] !== '\n' && ma[j] !== '#') {
        i = j
        if (sau > thut[thut.length - 1]) {
          thut.push(sau)
          them('thut', '', j)
        }
        while (sau < thut[thut.length - 1]) {
          thut.pop()
          them('lui', '', j)
          if (sau > thut[thut.length - 1])
            throw new LoiMa(`Dòng ${dong} thụt lề không thẳng hàng với dòng nào ở trên.`, dong, { goiY: 'Các dòng cùng một khối phải thụt vào bằng nhau, thường là 4 dấu cách.', sua: { dong, cot: 0, bo: j - dauDong, chen: ' '.repeat(thut[thut.length - 1]), ten: `Sửa thụt lề dòng ${dong}` } })
        }
      }
    }
    const c = ma[i]
    if (c === '\n') {
      if (py && !ngoac && kq.length && !['dong', 'thut', 'lui'].includes(kq[kq.length - 1].k)) them('dong', '', i)
      i++
      dong++
      dauDong = i
      continue
    }
    if (c === ' ' || c === '\t') {
      i++
      continue
    }
    if (py ? c === '#' : c === '/' && ma[i + 1] === '/') {
      while (i < ma.length && ma[i] !== '\n') i++
      continue
    }
    if (!py && c === '/' && ma[i + 1] === '*') {
      const het = ma.indexOf('*/', i + 2)
      if (het < 0) throw new LoiMa('Ghi chú mở bằng /* nhưng chưa đóng bằng */.', dong)
      for (; i < het + 2; i++)
        if (ma[i] === '\n') {
          dong++
          dauDong = i + 1
        }
      continue
    }
    if (py && c === '\\' && ma[i + 1] === '\n') {
      i += 2
      dong++
      dauDong = i
      continue
    }
    const dau = i
    // Chuỗi
    const tien = py ? /^(?:[fFrRbB]{0,2})(?=["'])/.exec(ma.slice(i, i + 3))?.[0] : undefined
    if (py && tien !== undefined && (tien || c === '"' || c === "'")) {
      i += tien.length
      const nhay = ma[i]
      const tho = /r/i.test(tien)
      const dongDau = dong
      const cotDau = dau - dauDong
      let s: string
      if (ma.startsWith(nhay.repeat(3), i)) {
        i += 3
        const het = ma.indexOf(nhay.repeat(3), i)
        if (het < 0) throw new LoiMa(`Chuỗi mở bằng ${nhay.repeat(3)} nhưng chưa đóng lại.`, dong)
        s = ma.slice(i, het)
        if (!tho) s = s.replace(/\\(.)/g, (m, k: string) => THOAT[k] ?? m)
        for (; i < het; i++)
          if (ma[i] === '\n') {
            dong++
            dauDong = i + 1
          }
        i += 3
      } else {
        i++
        s = docChuoi(nhay, dau, tho)
      }
      kq.push({ k: /f/i.test(tien) ? 'f' : 'chuoi', v: s, dong: dongDau, cot: cotDau, dau, cuoi: i })
      continue
    }
    if (c === '"') {
      i++
      const s = docChuoi('"', dau, false)
      them('chuoi', s, dau)
      continue
    }
    if (c === "'") {
      i++
      const s = docChuoi("'", dau, false)
      if (s.length !== 1)
        throw new LoiMa(s.length ? `'${s}' có ${s.length} kí tự, nhưng nháy đơn chỉ chứa đúng một kí tự.` : 'Nháy đơn phải chứa đúng một kí tự.', dong, {
          goiY: `Chữ dài hơn một kí tự thì dùng nháy kép: "${s}".`,
          sua: { dong, cot: dau - dauDong, bo: i - dau, chen: `"${s}"`, ten: 'Đổi thành nháy kép' },
        })
      them('kitu', s, dau)
      continue
    }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(ma[i + 1] ?? ''))) {
      docSo(dau)
      continue
    }
    if (LA_TEN.test(c)) {
      while (i < ma.length && LA_TEN_SAU.test(ma[i])) i++
      them('ten', ma.slice(dau, i), dau)
      continue
    }
    if (!py && c === '#') {
      // #include, #define: giữ cả dòng cho bộ phân tích.
      while (i < ma.length && ma[i] !== '\n') i++
      them('dau', ma.slice(dau, i), dau)
      continue
    }
    const d = dsDau.find((x) => ma.startsWith(x, i))
    if (!d) {
      const goi = py && (c === '!' || c === '&' || c === '?') ? 'Python viết các phép logic bằng chữ: not, and, or.' : c === '×' || c === '÷' ? 'Phép nhân viết là *, phép chia viết là /.' : c === '≥' || c === '≤' || c === '≠' ? 'So sánh viết là >=, <=, !=.' : undefined
      throw new LoiMa(`Kí tự ${c} không dùng được ở đây.`, dong, { goiY: goi })
    }
    i += d.length
    if (d === '(' || d === '[' || d === '{') {
      ngoac++
      moNgoac.push({ d, dong })
    } else if (d === ')' || d === ']' || d === '}') {
      const mo = moNgoac.pop()
      if (!mo) throw new LoiMa(`Thừa dấu ${d} ở dòng ${dong}.`, dong, { goiY: 'Dấu ngoặc này không có dấu mở tương ứng.', sua: { dong, cot: dau - dauDong, bo: 1, chen: '', ten: `Bỏ dấu ${d} thừa` } })
      const cap = { '(': ')', '[': ']', '{': '}' }[mo.d]!
      if (cap !== d) throw new LoiMa(`Mở ngoặc ${mo.d} ở dòng ${mo.dong} nhưng lại đóng bằng ${d}.`, dong, { goiY: `Dấu ${mo.d} phải được đóng bằng ${cap}.`, ...(py || cap !== '}' ? { sua: { dong, cot: dau - dauDong, chen: cap, ten: `Thêm dấu ${cap}` } } : {}) })
      ngoac--
    }
    them('dau', d, dau)
  }
  if (moNgoac.length) {
    const mo = moNgoac[moNgoac.length - 1]
    const cap = { '(': ')', '[': ']', '{': '}' }[mo.d]!
    const dongMo = ma.split('\n')[mo.dong - 1]
    const cat = dongMo.trimEnd()
    if (py && mo.d === '{' && /^\s*(if|elif|else|for|while|def|match|case)\b/.test(dongMo)) throw new LoiMa('Python không dùng { } để đánh dấu khối lệnh.', mo.dong, { goiY: 'Dùng dấu : ở cuối dòng rồi thụt lề các dòng bên trong.' })
    const cot = /[;:]$/.test(cat) ? cat.length - 1 : cat.length
    throw new LoiMa(`Dấu ${mo.d} ở dòng ${mo.dong} chưa được đóng lại.`, mo.dong, { goiY: `Thêm dấu ${cap} vào đúng chỗ.`, sua: mo.d === '{' ? { dong: ma.trimEnd().split('\n').length, cot: ma.trimEnd().split('\n').pop()!.length, chen: '\n}', ten: 'Thêm } vào cuối' } : { dong: mo.dong, cot, chen: cap, ten: `Thêm ${cap} vào dòng ${mo.dong}` } })
  }
  if (py) {
    if (kq.length && kq[kq.length - 1].k !== 'dong') them('dong', '', i)
    while (thut.length > 1) {
      thut.pop()
      them('lui', '', i)
    }
  }
  them('het', '', i)
  return kq

  function docSo(dau: number): void {
    const con = ma.slice(i)
    const he = /^0[xXbB][0-9a-fA-F_']+/.exec(con)
    if (he) {
      i += he[0].length
      them('so', he[0], dau, { so: Number(he[0].replace(/[_']/g, '')) })
    } else {
      const m = /^(?:\d[\d_]*\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(con)![0]
      i += m.length
      // Dấu phẩy thập phân kiểu Việt Nam không dùng trong code; chỗ này chỉ nhận dấu chấm.
      const thuc = /[.eE]/.test(m)
      const chu = m.replace(/_/g, '')
      const n = Number(chu)
      them('so', m, dau, { thuc, so: thuc || Number.isSafeInteger(n) ? n : BigInt(chu) })
      if (!py) {
        const duoi = /^(?:[lL]{1,2}|[fFdD])(?![\p{L}\p{N}_])/u.exec(ma.slice(i))
        if (duoi) {
          i += duoi[0].length
          const t = kq[kq.length - 1]
          t.duoi = duoi[0][0].toLowerCase()
          t.cuoi = i
          if (t.duoi !== 'l') t.thuc = true
        }
      }
    }
    if (i < ma.length && LA_TEN.test(ma[i])) {
      let j = i
      while (j < ma.length && LA_TEN_SAU.test(ma[j])) j++
      const chu = ma.slice(dau, j)
      throw new LoiMa(`${chu} không dùng làm tên được vì bắt đầu bằng chữ số.`, dong, { goiY: 'Tên biến phải bắt đầu bằng chữ cái hoặc dấu gạch dưới.' })
    }
  }
}

/** Đoán chỗ đáng lẽ phải đóng nháy: trước dấu ) hoặc ; ở cuối dòng. */
function cotDongNhay(ma: string, dau: number, het: number, dauDong: number, ngu: Ngu): number | undefined {
  const m = (ngu === 'py' ? /\)*\s*:?\s*$/ : /\s*\)*\s*;\s*$/).exec(ma.slice(dau + 1, het))
  return m && m[0] ? dau + 1 + m.index - dauDong : undefined
}
