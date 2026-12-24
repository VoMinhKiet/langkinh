// Model: bộ bài của tôi, tức các bài ghim sẵn cho một tiết dạy, xếp theo thứ tự sẽ dạy. Thuần TS, không React.
import type { Codec } from './storage.ts'

/** Lưu các mã bài cách nhau bằng dấu phẩy. Mã sai dạng hoặc trùng thì bỏ. */
export const boBaiCodec: Codec<string[]> = {
  parse: (raw) => [...new Set((raw ?? '').split(',').filter((id) => /^[a-z0-9-]+$/.test(id)))],
  serialize: (ids) => ids.join(','),
}

/** Bấm ghim: chưa có thì thêm vào cuối, có rồi thì bỏ ra. */
export const doiGhim = (ids: readonly string[], id: string): string[] => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])

/** Dời bài ở vị trí `tu` tới vị trí `den`; vị trí ngoài danh sách thì giữ nguyên. */
export function doiCho(ids: readonly string[], tu: number, den: number): string[] {
  const moi = [...ids]
  if (tu < 0 || den < 0 || tu >= ids.length || den >= ids.length) return moi
  moi.splice(den, 0, ...moi.splice(tu, 1))
  return moi
}

/** Chỗ của một bài trong bộ: thứ mấy, bài liền trước và liền sau. Bài không nằm trong bộ thì null. */
export function viTriTrongBo(ids: readonly string[], id: string): { thu: number; tong: number; truoc: string | null; sau: string | null } | null {
  const i = ids.indexOf(id)
  return i < 0 ? null : { thu: i + 1, tong: ids.length, truoc: ids[i - 1] ?? null, sau: ids[i + 1] ?? null }
}
