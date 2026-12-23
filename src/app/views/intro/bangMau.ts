// Màu của phim giới thiệu, lấy từ biến CSS --phim-* (src/styles/phim.css).
const TEN = [
  'do1', 'do2', 'do3', 'do4', 'do5', 'do6', 'do7', 'do8', 'do9', 'do10', 'do11', 'do12',
  'do13', 'do14', 'do15', 'do16', 'do17', 'do18', 'do19', 'do20', 'do21', 'do22', 'do23', 'do24',
  'do25', 'do26', 'cam1', 'cam2', 'cam3', 'cam4', 'cam5', 'cam6', 'cam7', 'cam8', 'cam9', 'cam10',
  'cam11', 'cam12', 'cam13', 'cam14', 'cam15', 'cam16', 'cam17', 'cam18', 'cam19', 'cam20', 'cam21', 'cam22',
  'cam23', 'cam24', 'cam25', 'cam26', 'cam27', 'cam28', 'cam29', 'cam30', 'cam31', 'cam32', 'vang1', 'vang2',
  'vang3', 'vang4', 'vang5', 'vang6', 'vang7', 'vang8', 'vang9', 'vang10', 'vang11', 'vang12', 'vang13', 'vang14',
  'vang15', 'vang16', 'vang17', 'vang18', 'vang19', 'vang20', 'vang21', 'vang22', 'vang23', 'vang24', 'vang25', 'vang26',
  'vang27', 'vang28', 'vang29', 'vang30', 'vang31', 'vang32', 'vang33', 'luc1', 'luc2', 'luc3', 'luc4', 'luc5',
  'luc6', 'luc7', 'luc8', 'luc9', 'luc10', 'luc11', 'luc12', 'luc13', 'luc14', 'luc15', 'luc16', 'luc17',
  'luc18', 'luc19', 'luc20', 'luc21', 'luc22', 'luc23', 'luc24', 'luc25', 'luc26', 'luc27', 'luc28', 'luc29',
  'luc30', 'luc31', 'ngoc1', 'ngoc2', 'ngoc3', 'ngoc4', 'ngoc5', 'lam1', 'lam2', 'lam3', 'lam4', 'lam5',
  'lam6', 'lam7', 'lam8', 'lam9', 'lam10', 'lam11', 'lam12', 'lam13', 'lam14', 'lam15', 'lam16', 'lam17',
  'lam18', 'lam19', 'lam20', 'lam21', 'lam22', 'lam23', 'lam24', 'lam25', 'cham1', 'cham2', 'cham3', 'cham4',
  'cham5', 'cham6', 'cham7', 'cham8', 'cham9', 'cham10', 'cham11', 'cham12', 'cham13', 'cham14', 'cham15', 'cham16',
  'cham17', 'cham18', 'cham19', 'cham20', 'cham21', 'cham22', 'cham23', 'cham24', 'cham25', 'cham26', 'cham27', 'cham28',
  'cham29', 'cham30', 'tim1', 'tim2', 'tim3', 'tim4', 'tim5', 'tim6', 'tim7', 'tim8', 'tim9', 'tim10',
  'tim11', 'tim12', 'hong1', 'hong2', 'hong3', 'hong4', 'xam1', 'xam2', 'xam3', 'xam4', 'xam5', 'xam6',
  'xam7', 'xam8', 'xam9', 'xam10', 'xam11', 'xam12', 'xam13',
] as const

/** Màu đang dùng. Phải gọi `napMau` trước khi vẽ. */
export const M = {} as Record<(typeof TEN)[number], string>
/** Năm màu tia sáng: đỏ, vàng, lục, lam, tím. */
export const MAU5: string[] = []

export function napMau(doc: (bien: string) => string): void {
  // bản build rút gọn màu trong CSS (#ffffff thành #fff, có khi thành tên màu), nên nhờ canvas đổi về dạng #rrggbb trước khi pha
  const x = document.createElement('canvas').getContext('2d')!
  for (const t of TEN) {
    x.fillStyle = doc(`phim-${t}`)
    M[t] = String(x.fillStyle)
  }
  MAU5.splice(0, 5, M.do17, M.vang6, M.luc8, M.lam8, M.tim8)
}
