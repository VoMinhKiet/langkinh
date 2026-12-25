// Model: đọc code Python (phần dạy ở phổ thông) thành cây cú pháp, báo lỗi bằng tiếng Việt. Thuần TS.
import type { BT, HamPy, Lenh, NhanhChon } from './cay.ts'
import { LoiMa } from './coSo.ts'
import { tachTu, type Tu } from './tachTu.ts'

const TU_RIENG = new Set(['if', 'elif', 'else', 'for', 'while', 'def', 'return', 'break', 'continue', 'pass', 'in', 'not', 'and', 'or', 'is', 'import', 'from', 'as', 'class', 'global', 'nonlocal', 'del', 'True', 'False', 'None', 'lambda', 'try', 'except', 'finally', 'raise', 'with', 'yield', 'assert', 'async', 'await'])
const CHUA_CO = new Set(['try', 'except', 'finally', 'raise', 'with', 'yield', 'assert', 'async', 'await', 'nonlocal'])
const BAC: Record<string, number> = { '|': 1, '^': 2, '&': 3, '<<': 4, '>>': 4, '+': 5, '-': 5, '*': 6, '/': 6, '//': 6, '%': 6 }
const SANH = new Set(['==', '!=', '<', '>', '<=', '>='])
const CO_KHOI = new Set(['if', 'elif', 'else', 'for', 'while', 'def', 'class', 'match', 'case'])

export function phanTichPy(ma: string): Lenh[] {
  const tu = tachTu(ma, 'py')
  let p = 0

  const nay = (): Tu => tu[p]
  const la = (v: string, o = 0): boolean => (tu[p + o]?.k === 'dau' || tu[p + o]?.k === 'ten') && tu[p + o].v === v
  const an = (v: string): boolean => (la(v) ? (p++, true) : false)
  const truoc = (): Tu => tu[Math.max(0, p - 1)]
  const nhin = (t: Tu): string => (t.k === 'het' || t.k === 'dong' ? 'hết dòng' : t.k === 'chuoi' || t.k === 'f' ? `"${t.v}"` : t.k === 'thut' ? 'dòng thụt vào' : t.k === 'lui' ? 'dòng thụt ra' : t.v)
  const themVao = (chu: string) => {
    const t = truoc()
    return { dong: t.dong, cot: t.cot + (t.cuoi - t.dau), chen: chu, ten: `Thêm ${chu} vào dòng ${t.dong}` }
  }
  const can = (v: string, loi?: string): void => {
    if (an(v)) return
    throw new LoiMa(loi ?? `Cần dấu ${v} sau "${nhin(truoc())}", nhưng lại gặp ${nhin(nay())}.`, truoc().dong, v.length === 1 ? { sua: themVao(v) } : {})
  }
  const moi = <X extends object>(t: Tu, x: X): BT => ({ dong: t.dong, dau: t.dau, cuoi: truoc().cuoi, ...x }) as unknown as BT
  const doiTu = (t: Tu, chen: string) => ({ sua: { dong: t.dong, cot: t.cot, bo: t.cuoi - t.dau, chen, ten: `Đổi thành ${chen}` } })

  // ---- Biểu thức ----
  function bieuThuc(): BT {
    const t = nay()
    if (la('lambda')) {
      p++
      const ts: string[] = []
      while (!la(':')) {
        ts.push(ten('tên tham số'))
        if (!an(',')) break
      }
      can(':')
      return moi(t, { k: 'lambda', ts, e: bieuThuc() })
    }
    const a = hoac()
    if (la('if')) {
      p++
      const dk = hoac()
      if (!an('else')) throw new LoiMa('Cách viết "a if điều kiện else b" còn thiếu phần else.', t.dong)
      return moi(t, { k: 'ba', dk, a, b: bieuThuc() })
    }
    return a
  }
  function hoac(): BT {
    const t = nay()
    let a = va()
    while (la('or') || la('||')) {
      if (la('||')) throw new LoiMa('Python viết "hoặc" bằng chữ or.', t.dong, doiTu(nay(), 'or'))
      p++
      a = moi(t, { k: 'hai', op: 'or', a, b: va() })
    }
    return a
  }
  function va(): BT {
    const t = nay()
    let a = phu()
    while (la('and')) {
      p++
      a = moi(t, { k: 'hai', op: 'and', a, b: phu() })
    }
    return a
  }
  function phu(): BT {
    const t = nay()
    if (an('not')) return moi(t, { k: 'mot', op: 'not', a: phu() })
    return sanh()
  }
  function sanh(): BT {
    const t = nay()
    const ds = [hai(1)]
    const ops: string[] = []
    for (;;) {
      const n = nay()
      let op = ''
      if (n.k === 'dau' && SANH.has(n.v)) op = n.v
      else if (la('in')) op = 'in'
      else if (la('not') && la('in', 1)) {
        p++
        op = 'not in'
      } else if (la('is')) {
        op = la('not', 1) ? 'is not' : 'is'
        if (op === 'is not') p++
      }
      if (!op) break
      p++
      ops.push(op)
      ds.push(hai(1))
    }
    if (!ops.length) return ds[0]
    if (ops.length === 1) return moi(t, { k: 'hai', op: ops[0], a: ds[0], b: ds[1] })
    return moi(t, { k: 'sanh', ops, ds })
  }
  function hai(bac: number): BT {
    const t = nay()
    let a = mot()
    for (;;) {
      const n = nay()
      const b = n.k === 'dau' ? BAC[n.v] : undefined
      if (n.k === 'dau' && n.v === '&' && la('&', 1)) throw new LoiMa('Python viết "và" bằng chữ and.', n.dong, { sua: { dong: n.dong, cot: n.cot, bo: 2, chen: 'and', ten: 'Đổi thành and' } })
      if (n.k === 'dau' && n.v === '|' && la('|', 1)) throw new LoiMa('Python viết "hoặc" bằng chữ or.', n.dong, { sua: { dong: n.dong, cot: n.cot, bo: 2, chen: 'or', ten: 'Đổi thành or' } })
      if (!b || b < bac) return a
      p++
      if ((n.v === '+' || n.v === '-') && la(n.v) && ['dong', 'het'].includes(tu[p + 1].k)) throw new LoiMa(`Python không có ${n.v}${n.v}.`, n.dong, { goiY: `Viết ${nhin(tu[p - 2])} ${n.v}= 1.`, sua: { dong: n.dong, cot: n.cot, bo: 2, chen: ` ${n.v}= 1`, ten: `Đổi thành ${n.v}= 1` } })
      a = moi(t, { k: 'hai', op: n.v, a, b: hai(b + 1) })
    }
  }
  function mot(): BT {
    const t = nay()
    if (la('-') || la('+') || la('~')) {
      p++
      if (la('+') && t.v === '+') throw new LoiMa('Python không có ++.', t.dong, { goiY: 'Viết i += 1 hoặc i = i + 1.' })
      return moi(t, { k: 'mot', op: t.v, a: mot() })
    }
    const a = hauTo()
    if (an('**')) return moi(t, { k: 'hai', op: '**', a, b: mot() })
    return a
  }
  function hauTo(): BT {
    const t = nay()
    let a = goc()
    for (;;) {
      if (an('(')) {
        const ds: BT[] = []
        const tenTS = new Map<string, BT>()
        const bung: BT[] = []
        while (!la(')')) {
          if (an('*')) {
            const b = bieuThuc()
            bung.push(b)
            ds.push(b)
          } else if (nay().k === 'ten' && la('=', 1) && !TU_RIENG.has(nay().v)) {
            const n = nay().v
            p += 2
            tenTS.set(n, bieuThuc())
          } else {
            const e = bieuThuc()
            if (la('for')) {
              ds.push(gop(t, e, 'ds'))
              break
            }
            ds.push(e)
          }
          if (!an(',')) break
        }
        if (!la(')') && nay().k !== 'dau') throw new LoiMa(`Thiếu dấu phẩy giữa ${nhin(truoc())} và ${nhin(nay())}.`, truoc().dong, { goiY: 'Các giá trị trong ngoặc ngăn nhau bằng dấu phẩy.', sua: themVao(',') })
        can(')')
        a = moi(t, { k: 'goi', ham: a, ds, ten: tenTS, bung })
      } else if (an('[')) {
        let i: BT | undefined
        if (!la(':')) i = bieuThuc()
        if (la(':')) {
          p++
          const den = la(']') || la(':') ? undefined : bieuThuc()
          const buoc = an(':') && !la(']') ? bieuThuc() : undefined
          can(']')
          a = moi(t, { k: 'cat', a, tu: i, den, buoc })
        } else {
          if (la(',')) i = boSau(nay(), i!)
          can(']')
          a = moi(t, { k: 'chiso', a, i: i! })
        }
      } else if (an('.')) {
        const n = nay()
        if (n.k !== 'ten') throw new LoiMa('Sau dấu chấm phải là một cái tên.', n.dong)
        p++
        a = moi(t, { k: 'cham', a, ten: n.v, mui: false })
      } else return a
    }
  }
  function boSau(t: Tu, dau: BT): BT {
    const ds = [dau]
    while (an(',')) {
      if (nay().k === 'dong' || la('=') || la(')') || la(']')) break
      ds.push(bieuThuc())
    }
    return { dong: t.dong, dau: dau.dau, cuoi: truoc().cuoi, k: 'bo', ds } as BT
  }
  function dichVong(): BT {
    const t = nay()
    const a = hauTo()
    if (!la(',')) return a
    const ds = [a]
    while (an(',')) ds.push(hauTo())
    return moi(t, { k: 'bo', ds })
  }
  function gop(t: Tu, e: BT, loai: 'ds' | 'tap' | 'tudien', gt?: BT): BT {
    const vong: { dich: BT; trong: BT; dk: BT[] }[] = []
    while (an('for')) {
      const dich = dichVong()
      if (!an('in')) throw new LoiMa('Trong cách viết gộp, for phải đi với in.', t.dong)
      const trong = hoac()
      const dk: BT[] = []
      while (an('if')) dk.push(hoac())
      vong.push({ dich, trong, dk })
    }
    return moi(t, { k: 'gop', loai, e, gt, vong })
  }
  function goc(): BT {
    const t = nay()
    p++
    switch (t.k) {
      case 'so':
        return moi(t, { k: 'so', v: t.so!, thuc: !!t.thuc, chu: t.v })
      case 'chuoi':
      case 'f': {
        const phan: Tu[] = [t]
        while (nay().k === 'chuoi' || nay().k === 'f') phan.push(tu[p++])
        if (phan.every((x) => x.k === 'chuoi')) return moi(t, { k: 'chuoi', v: phan.map((x) => x.v).join('') })
        return moi(t, { k: 'f', phan: phan.flatMap((x) => (x.k === 'f' ? chuoiF(x) : [x.v])) })
      }
      case 'ten': {
        if (t.v === 'True' || t.v === 'False') return moi(t, { k: 'dung', v: t.v === 'True' })
        if (t.v === 'None') return moi(t, { k: 'rong' })
        if (t.v === 'not') return moi(t, { k: 'mot', op: 'not', a: phu() })
        if (CHUA_CO.has(t.v)) throw new LoiMa(`Lăng chưa hỗ trợ ${t.v}.`, t.dong)
        if (TU_RIENG.has(t.v)) throw new LoiMa(`"${t.v}" là từ riêng của Python, không đặt ở đây được.`, t.dong)
        return moi(t, { k: 'ten', ten: t.v })
      }
      case 'dau':
        if (t.v === '(') {
          if (an(')')) return moi(t, { k: 'bo', ds: [] })
          const e = bieuThuc()
          if (la('for')) {
            const g = gop(t, e, 'ds')
            can(')')
            return g
          }
          if (la(',')) {
            const b = boSau(t, e)
            can(')')
            return { ...b, dau: t.dau, cuoi: truoc().cuoi }
          }
          can(')')
          return { ...e, ngoac: true, dau: t.dau, cuoi: truoc().cuoi }
        }
        if (t.v === '[') {
          const ds: BT[] = []
          while (!la(']')) {
            const e = bieuThuc()
            if (la('for')) {
              const g = gop(t, e, 'ds')
              can(']')
              return { ...g, cuoi: truoc().cuoi }
            }
            ds.push(e)
            if (!an(',')) break
          }
          if (!la(']') && nay().k !== 'dau') throw new LoiMa(`Thiếu dấu phẩy giữa ${nhin(truoc())} và ${nhin(nay())}.`, truoc().dong, { goiY: 'Các phần tử của danh sách ngăn nhau bằng dấu phẩy.', sua: themVao(',') })
          can(']')
          return moi(t, { k: 'ds', ds })
        }
        if (t.v === '{') {
          if (an('}')) return moi(t, { k: 'tudien', cap: [] })
          const a = bieuThuc()
          if (an(':')) {
            const gt = bieuThuc()
            if (la('for')) {
              const g = gop(t, a, 'tudien', gt)
              can('}')
              return g
            }
            const cap: [BT, BT][] = [[a, gt]]
            while (an(',') && !la('}')) {
              const k = bieuThuc()
              can(':')
              cap.push([k, bieuThuc()])
            }
            can('}')
            return moi(t, { k: 'tudien', cap })
          }
          const ds = [a]
          while (an(',') && !la('}')) ds.push(bieuThuc())
          can('}')
          return moi(t, { k: 'tap', ds })
        }
        break
    }
    p--
    const tr = truoc()
    if (t.k === 'dau' && t.v === '=' && tr.k === 'dau') throw new LoiMa(`Không có dấu ${tr.v}= hay ${tr.v} = trong trường hợp này.`, t.dong, { goiY: 'So sánh bằng viết là ==, lớn hơn hoặc bằng viết là >=.' })
    if (p && tr.dong === (t.k === 'dong' || t.k === 'het' ? tr.dong : t.dong) && tr.k === 'dau' && !['(', '[', '{', ')', ']', '}'].includes(tr.v)) throw new LoiMa(`Sau "${tr.v}" còn thiếu một giá trị.`, tr.dong)
    throw new LoiMa(t.k === 'dong' || t.k === 'het' ? 'Dòng này còn viết dở.' : t.k === 'thut' ? `Dòng ${t.dong} thụt vào mà phía trên không có khối nào cần thụt.` : `Không hiểu "${nhin(t)}" ở đây.`, t.dong, t.k === 'thut' ? { goiY: 'Bỏ các dấu cách thừa ở đầu dòng.', sua: { dong: t.dong, cot: 0, bo: t.cot, chen: '', ten: `Bỏ thụt lề dòng ${t.dong}` } } : {})
  }
  /** f"Tổng là {a + b:.2f}" */
  function chuoiF(t: Tu): (string | { e: BT; dang?: BT; doi?: string; chu?: string })[] {
    const kq: (string | { e: BT; dang?: BT; chu?: string })[] = []
    const s = t.v
    let chu = ''
    for (let i = 0; i < s.length; i++) {
      if ((s[i] === '{' || s[i] === '}') && s[i + 1] === s[i]) {
        chu += s[i++]
        continue
      }
      if (s[i] === '}') throw new LoiMa('Trong chuỗi f, dấu } bị thừa.', t.dong)
      if (s[i] !== '{') {
        chu += s[i]
        continue
      }
      let sau = 1
      let j = i + 1
      let cham = -1
      let nhay = ''
      for (; j < s.length && sau; j++) {
        const c = s[j]
        if (nhay) {
          if (c === nhay) nhay = ''
        } else if (c === '"' || c === "'") nhay = c
        else if ('([{'.includes(c)) sau++
        else if (')]}'.includes(c)) sau--
        else if (c === ':' && sau === 1 && cham < 0) cham = j
      }
      if (sau) throw new LoiMa('Trong chuỗi f, dấu { chưa được đóng bằng }.', t.dong)
      const tron = s.slice(i + 1, cham < 0 ? j - 1 : cham)
      const doi = /!([rs])\s*$/.exec(tron)
      const than = doi ? tron.slice(0, doi.index) : tron
      if (!than.trim()) throw new LoiMa('Trong chuỗi f, giữa { } phải có một biểu thức.', t.dong)
      if (chu) kq.push(chu)
      chu = ''
      const bang = /=\s*$/.test(than) && !/[=!<>]=\s*$/.test(than)
      const ve = bang ? than.replace(/=\s*$/, '') : than
      const rieng = { ...bieuThucRieng(ve, t.dong), dau: 0, cuoi: 0 }
      const e = doi ? ({ k: 'goi', ham: { k: 'ten', ten: doi[1] === 'r' ? 'repr' : 'str', dong: t.dong, dau: 0, cuoi: 0, chuRieng: '' }, ds: [rieng], ten: new Map(), dong: t.dong, dau: 0, cuoi: 0, chuRieng: ve.trim() } as BT) : rieng
      kq.push({ e, chu: ve.trim(), ...(cham < 0 ? {} : { dang: moi(t, { k: 'chuoi', v: s.slice(cham + 1, j - 1) }) }) })
      if (bang) kq.splice(kq.length - 1, 0, than)
      i = j - 1
    }
    if (chu) kq.push(chu)
    return kq
  }

  // ---- Câu lệnh ----
  function ten(viec: string): string {
    const t = nay()
    if (t.k !== 'ten') throw new LoiMa(`Cần ${viec}, nhưng lại gặp ${nhin(t)}.`, t.dong)
    if (TU_RIENG.has(t.v)) throw new LoiMa(`"${t.v}" là từ riêng của Python nên không đặt làm tên được.`, t.dong)
    p++
    return t.v
  }
  function hetDong(): void {
    const t = nay()
    if (an(';')) return
    if (t.k === 'dong') {
      p++
      return
    }
    if (t.k === 'het' || t.k === 'lui') return
    const tr = truoc()
    if (t.k === 'dau' && (t.v === '+' || t.v === '-') && la(t.v, 1)) throw new LoiMa(`Python không có ${t.v}${t.v}.`, t.dong, { goiY: `Viết ${tr.v} ${t.v}= 1.` })
    if (t.k === 'dau' && t.v === '=') throw new LoiMa('Không gán ở đây được.', t.dong, { goiY: 'So sánh bằng viết là ==.' })
    if (tr.k === 'ten' && ['print', 'input'].includes(tr.v)) throw new LoiMa(`Sau ${tr.v} phải có ngoặc tròn.`, t.dong, { goiY: `Viết ${tr.v}(...).` })
    if (t.k === 'dau' && t.v === '{') throw new LoiMa('Python không dùng { } để đánh dấu khối lệnh.', t.dong, { goiY: 'Dùng dấu : ở cuối dòng rồi thụt lề các dòng bên trong.' })
    if (tr.k === 'ten' && t.k === 'ten' && ['int', 'float', 'str', 'string', 'double', 'bool', 'char', 'long', 'String', 'var', 'let'].includes(tr.v)) throw new LoiMa('Python không ghi kiểu dữ liệu trước tên biến.', t.dong, { goiY: `Viết thẳng ${t.v} = ...`, sua: { dong: tr.dong, cot: tr.cot, bo: t.dau - tr.dau, chen: '', ten: `Bỏ chữ ${tr.v}` } })
    throw new LoiMa(`Không hiểu "${nhin(t)}" sau "${nhin(tr)}".`, t.dong)
  }
  function khoi(ai: string): Lenh[] {
    const dong = truoc().dong
    if (!la(':')) {
      if (la('=')) throw new LoiMa(`Trong ${ai}, so sánh bằng phải viết ==.`, dong, { goiY: 'Một dấu = là phép gán.', ...doiTu(nay(), '==') })
      if (la('{')) throw new LoiMa('Python không dùng { } để đánh dấu khối lệnh.', dong, { goiY: 'Dùng dấu : rồi xuống dòng và thụt lề.' })
      if (la('then') || la('do')) throw new LoiMa(`Python dùng dấu : thay cho "${nay().v}".`, dong, doiTu(nay(), ':'))
      throw new LoiMa(`Thiếu dấu : ở cuối dòng ${ai}.`, dong, { goiY: 'Dấu hai chấm báo rằng bên dưới là khối lệnh thụt vào.', sua: themVao(':') })
    }
    p++
    if (nay().k !== 'dong') {
      // Viết liền một dòng: if x: print(x)
      const ds: Lenh[] = []
      do ds.push(...lenhDon())
      while (truoc().k === 'dau' && truoc().v === ';' && nay().k !== 'dong')
      return ds
    }
    p++
    if (nay().k !== 'thut') {
      const t = nay()
      throw new LoiMa(`Sau dòng ${ai} phải có ít nhất một dòng thụt vào.`, t.k === 'het' || t.k === 'lui' ? dong : t.dong, { goiY: 'Thêm 4 dấu cách ở đầu dòng bên dưới.', ...(t.k === 'het' || t.k === 'lui' ? {} : { sua: { dong: t.dong, cot: 0, chen: '    ', ten: `Thụt dòng ${t.dong} vào` } }) })
    }
    p++
    const ds: Lenh[] = []
    while (nay().k !== 'lui' && nay().k !== 'het') ds.push(...lenh())
    if (nay().k === 'lui') p++
    return ds
  }
  function neu(): Lenh {
    const dong = tu[p++].dong
    const dk = bieuThuc()
    if (la('=')) khoi('if')
    const dung = khoi('if')
    let sai: Lenh[] | undefined
    let elif = false
    if (la('elif')) {
      elif = true
      sai = [neu()]
    } else if (la('else')) {
      p++
      if (la('if')) throw new LoiMa('Python viết "else if" thành elif.', nay().dong, { sua: { dong: truoc().dong, cot: truoc().cot, bo: nay().cuoi - truoc().dau, chen: 'elif', ten: 'Đổi thành elif' } })
      if (!la(':') && nay().k !== 'dong') throw new LoiMa('else không có điều kiện.', nay().dong, { goiY: 'Muốn kiểm tra thêm điều kiện thì dùng elif.' })
      sai = khoi('else')
    }
    return { k: 'neu', dk, dung, sai, elif, dong }
  }
  function lenh(): Lenh[] {
    const t = nay()
    const { dong } = t
    if (t.k === 'thut') throw new LoiMa(`Dòng ${dong} thụt vào mà phía trên không có khối nào cần thụt.`, dong, { goiY: 'Các dòng cùng một khối phải thẳng hàng nhau.', sua: { dong, cot: 0, bo: t.cot, chen: ' '.repeat(Math.max(0, thutTruoc())), ten: `Sửa thụt lề dòng ${dong}` } })
    if (t.k === 'ten' && CO_KHOI.has(t.v)) {
      switch (t.v) {
        case 'if':
          return [neu()]
        case 'elif':
        case 'else':
          throw new LoiMa(`Có ${t.v} mà không có if thẳng hàng với nó.`, dong, { goiY: `${t.v} phải thụt lề bằng đúng dòng if của nó.` })
        case 'while': {
          p++
          const dk = bieuThuc()
          const than = khoi('while')
          const khac = an('else') ? khoi('else') : undefined
          return [{ k: 'khi', dk, than, khac, dong }]
        }
        case 'for': {
          p++
          if (la('(')) throw new LoiMa('for của Python không viết như C++.', dong, { goiY: 'Viết for i in range(n):' })
          const dich = dichVong()
          if (!an('in')) throw new LoiMa('for của Python phải có chữ in.', dong, { goiY: 'Viết for i in range(n):' })
          let trong = bieuThuc()
          if (la(',')) trong = boSau(nay(), trong)
          const than = khoi('for')
          let khac: Lenh[] | undefined
          if (la('else')) {
            p++
            khac = khoi('else')
          }
          return [{ k: 'cho-py', dich, trong, than, khac, dong }]
        }
        case 'def':
          return [{ k: 'ham', ham: ham(), dong }]
        case 'class': {
          p++
          return [lop(false, dong)]
        }
        case 'match':
          if (!['=', '.', '(', ',', ')', '['].some((d) => la(d, 1)) && tu[p + 1].k !== 'dong') return [chon()]
          if (la('(', 1)) {
            // match (x): vẫn là lệnh match khi dòng kết thúc bằng dấu hai chấm.
            let q = p
            while (tu[q].k !== 'dong' && tu[q].k !== 'het') q++
            if (tu[q - 1].v === ':') return [chon()]
          }
          break
        case 'case':
          if (!la('=', 1) && !la('.', 1)) throw new LoiMa('case phải nằm trong khối match.', dong)
      }
    }
    if (la('@')) {
      p++
      const d = ten('tên')
      while (nay().k !== 'dong') p++
      p++
      if (d !== 'dataclass') throw new LoiMa(`Lăng chưa hỗ trợ @${d}.`, dong)
      if (!an('class')) throw new LoiMa('Dưới @dataclass phải là class.', nay().dong)
      return [lop(true, dong)]
    }
    return lenhDon()
  }
  /** Thụt lề của khối đang đứng. */
  function thutTruoc(): number {
    for (let i = p - 1; i >= 0; i--) if (tu[i].k === 'dong' && i > 0) {
      let j = i - 1
      while (j > 0 && !['dong', 'thut', 'lui'].includes(tu[j - 1].k)) j--
      return tu[j].cot
    }
    return 0
  }
  function lop(duLieu: boolean, dong: number): Lenh {
    const n = ten('tên lớp')
    let cha: string | undefined
    if (an('(')) {
      if (nay().k === 'ten') cha = ten('tên lớp cha')
      can(')')
    }
    return { k: 'lop', ten: n, than: khoi('class'), duLieu, cha: cha === 'object' ? undefined : cha, dong }
  }
  function ham(): HamPy {
    const dong = tu[p++].dong
    const n = ten('tên hàm')
    can('(', `Sau tên hàm ${n} phải có ngoặc tròn.`)
    const ts: HamPy['ts'] = []
    while (!la(')')) {
      const t = ten('tên tham số')
      if (an(':')) bieuThuc()
      const md = an('=') ? bieuThuc() : undefined
      if (!md && ts.some((x) => x.md)) throw new LoiMa(`Tham số ${t} không có giá trị mặc định nên phải đứng trước các tham số có mặc định.`, dong)
      ts.push({ ten: t, md })
      if (!an(',')) break
    }
    can(')', 'Thiếu dấu ) để đóng danh sách tham số.')
    if (an('->')) bieuThuc()
    return { ten: n, ts, than: khoi('def'), dong }
  }
  function chon(): Lenh {
    const dong = tu[p++].dong
    const e = bieuThuc()
    if (!an(':')) throw new LoiMa('Thiếu dấu : ở cuối dòng match.', dong, { sua: themVao(':') })
    if (nay().k !== 'dong' || tu[p + 1].k !== 'thut') throw new LoiMa('Dưới match phải có các dòng case thụt vào.', dong)
    p += 2
    const nhanh: NhanhChon[] = []
    while (nay().k !== 'lui' && nay().k !== 'het') {
      const t = nay()
      if (!an('case')) throw new LoiMa(`Trong match chỉ có các dòng case, nhưng lại gặp "${nhin(t)}".`, t.dong)
      let mau: BT[] | null = []
      if (la('_') && (la(':', 1) || la('if', 1))) {
        p++
        mau = null
      } else {
        do mau.push(hai(2))
        while (an('|'))
        if (la(',')) throw new LoiMa('Nhiều giá trị trong một case ngăn nhau bằng dấu |.', t.dong, doiTu(nay(), ' |'))
        const la1 = mau.find((m) => m.k === 'ten')
        if (la1) throw new LoiMa(`Sau case phải là một giá trị cố định, ${(la1 as BT & { k: 'ten' }).ten} là tên biến.`, t.dong, { goiY: 'Trường hợp còn lại viết là case _:' })
      }
      const dk = an('if') ? bieuThuc() : undefined
      nhanh.push({ mau, dk, than: khoi('case'), dong: t.dong })
    }
    if (nay().k === 'lui') p++
    return { k: 'chon', e, nhanh, roi: false, dong }
  }
  function lenhDon(): Lenh[] {
    const t = nay()
    const { dong } = t
    if (t.k === 'ten') {
      const het = (l: Lenh): Lenh[] => {
        hetDong()
        return [l]
      }
      switch (t.v) {
        case 'pass':
          p++
          return het({ k: 'bo-qua', dong })
        case 'break':
          p++
          return het({ k: 'thoat', dong })
        case 'continue':
          p++
          return het({ k: 'tiep', dong })
        case 'return': {
          p++
          let e: BT | undefined
          if (nay().k !== 'dong' && nay().k !== 'het' && !la(';')) {
            e = bieuThuc()
            if (la(',')) e = boSau(t, e)
          }
          return het({ k: 'tra', e, dong })
        }
        case 'global': {
          p++
          const ds = [ten('tên biến')]
          while (an(',')) ds.push(ten('tên biến'))
          return het({ k: 'toan-cuc', ten: ds, dong })
        }
        case 'del': {
          p++
          const ds = [bieuThuc()]
          while (an(',')) ds.push(bieuThuc())
          return het({ k: 'xoa-py', ds, dong })
        }
        case 'import': {
          p++
          const mo = ten('tên thư viện')
          const bi = an('as') ? ten('tên gọi tắt') : undefined
          return het({ k: 'nhap-khau', mo, bi, dong })
        }
        case 'from': {
          p++
          const mo = ten('tên thư viện')
          if (!an('import')) throw new LoiMa('Sau from ... phải có import.', dong)
          const ds: string[] = []
          if (an('*')) ds.push('*')
          else
            do ds.push(ten('tên'))
            while (an(','))
          return het({ k: 'nhap-khau', mo, ten: ds, dong })
        }
        case 'cout':
          throw new LoiMa('cout là cách in của C++.', dong, { goiY: 'Trong Python viết print(...).' })
      }
    }
    let e = bieuThuc()
    if (la(',')) e = boSau(t, e)
    const n = nay()
    // Ghi chú kiểu: tuoi: int = 16
    if (la(':') && e.k === 'ten') {
      p++
      bieuThuc()
      const md = an('=') ? bieuThuc() : undefined
      hetDong()
      return [{ k: 'khai-py', bien: e, md, dong }]
    }
    if (n.k === 'dau' && n.v === '=') {
      const dich = [e]
      while (an('=')) {
        let v = bieuThuc()
        if (la(',')) v = boSau(n, v)
        dich.push(v)
      }
      const gt = dich.pop()!
      hetDong()
      return [{ k: 'gan-py', dich, e: gt, dong }]
    }
    if (n.k === 'dau' && n.v.length > 1 && n.v.endsWith('=') && !SANH.has(n.v)) {
      p++
      const b = bieuThuc()
      hetDong()
      return [{ k: 'gan-kep', op: n.v, a: e, b, dong }]
    }
    hetDong()
    return [{ k: 'bt', e, dong }]
  }

  const kq: Lenh[] = []
  while (nay().k !== 'het') {
    if (nay().k === 'dong') p++
    else kq.push(...lenh())
  }
  return kq
}

/** Biểu thức nằm trong chuỗi f: đọc riêng, rồi gắn lại số dòng. */
function bieuThucRieng(s: string, dong: number): BT {
  let ds: Lenh[]
  try {
    ds = phanTichPy(s.trim())
  } catch (l) {
    throw l instanceof LoiMa ? new LoiMa(l.message, dong, { goiY: l.goiY }) : l
  }
  if (ds.length !== 1 || ds[0].k !== 'bt') throw new LoiMa(`Trong chuỗi f, {${s}} không phải một biểu thức.`, dong)
  const ghi = (n: unknown): void => {
    if (!n || typeof n !== 'object') return
    if (Array.isArray(n)) return n.forEach(ghi)
    const x = n as { dau?: number; cuoi?: number; dong?: number; chuRieng?: string }
    if (typeof x.dau === 'number') {
      x.chuRieng = s.trim().slice(x.dau, x.cuoi)
      x.dong = dong
    }
    Object.values(n).forEach(ghi)
  }
  ghi(ds[0].e)
  return ds[0].e
}
