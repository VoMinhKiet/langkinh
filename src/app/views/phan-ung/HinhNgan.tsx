// Hình nhỏ dán trên ngăn kéo, vẽ trong khung 28 × 28: mỗi loại chất một hình để không chỉ phân biệt bằng màu.
const VE: Record<string, React.ReactNode> = {
  'kim-loai': <><path className="to" d="M3 21 8 11h12l5 10Z" /><path d="M8 11h12M10 16h8" /></>,
  'phi-kim': <><circle className="to" cx="10" cy="17" r="6.5" /><circle className="to" cx="20" cy="9" r="4.5" /><path d="M7 15q1-3 4-3" /></>,
  acid: <><path className="to" d="M14 3c5 7 8 10 8 14a8 8 0 0 1-16 0c0-4 3-7 8-14Z" /><path d="M11 13v8M17 13v8M11 17h6" /></>,
  base: <><path className="to" d="M9 4h10M11 4v7L5 22a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3l-6-11V4" /><path d="M9 18h10" /></>,
  oxide: <><circle className="to" cx="14" cy="14" r="5.5" /><circle className="to" cx="5.5" cy="21" r="3.5" /><circle className="to" cx="22.5" cy="21" r="3.5" /></>,
  muoi: <><path className="to" d="M4 10 14 5l10 5v9l-10 5-10-5Z" /><path d="M4 10l10 5 10-5M14 15v9" /></>,
  'huu-co': <><path className="to" d="M14 3.5 23 8.7v10.6L14 24.5l-9-5.2V8.7Z" /><circle cx="14" cy="14" r="4.5" /></>,
  khac: <><path className="to" d="M9 3h10v4l3 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V11l3-4Z" /><path d="M9 7h10M6 15h16" /></>,
}
export function HinhNgan({ id }: { id: string }) {
  return <svg className="hinh-ngan" viewBox="0 0 28 28" aria-hidden="true">{VE[id]}</svg>
}
