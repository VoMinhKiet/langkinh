// Cỡ chữ trên canvas. Lần đầu dùng một cỡ phông, trình duyệt phải dựng phông cho riêng cỡ đó: khoảng 1 ms trên máy mạnh,
// 5 tới 6 ms trên máy yếu, và lâu hơn nữa với kí hiệu phải mượn phông khác (→, ✓). Hình co chữ theo khung nên sinh ra rất nhiều cỡ lẻ
// (17,31 rồi 17,42...). Gom các cỡ gần nhau về một lưới thưa thì mỗi cỡ chỉ phải dựng một lần.

const buocLuoi = (co: number) => (co < 24 ? 0.5 : co < 48 ? 1 : 2)

/** Cỡ chữ gần nhất trên lưới, luôn làm tròn xuống để chữ đã co vừa khung không bị tràn. Lưới 0,5 px với chữ nhỏ, 1 px và 2 px với chữ lớn. */
export function coTrenLuoi(co: number): number {
  const b = buocLuoi(co)
  return Math.max(0.5, Math.floor(co / b + 1e-6) * b)
}

/** Đổi cỡ trong một chuỗi phông CSS về lưới: `bold 17.31px Arial` thành `bold 17px Arial`. */
export function phongTrenLuoi(phong: string): string {
  return phong.replace(/(\d+(?:\.\d+)?)px/, (_, co: string) => `${coTrenLuoi(Number(co))}px`)
}
