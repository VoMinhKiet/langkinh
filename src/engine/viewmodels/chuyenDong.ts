/**
 * Có phải đứng yên không: chỉ khi tắt công tắc "Hiệu ứng chuyển động" trong Cài đặt (html.no-fx).
 * Không hỏi "giảm chuyển động" của máy: nhiều máy Windows tắt sẵn hoạt ảnh cho nhẹ, app mà nghe theo thì phần giới thiệu
 * chỉ còn một hình đứng im, nút và Lăng không động đậy, nhìn như bị hỏng. Muốn đứng yên thì gạt công tắc, máy nào cũng như nhau.
 */
export const itChuyenDong = (): boolean => typeof document !== 'undefined' && document.documentElement.classList.contains('no-fx')
