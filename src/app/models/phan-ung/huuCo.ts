// Model: phản ứng của chất hữu cơ trong chương trình KHTN 9 và Hóa học 11, 12. Cặp viết riêng tra trước, sau đó là quy tắc theo nhóm chức.
import { chiSoDuoi } from './congThuc.ts'
import type { Chat } from './chat.ts'
import { muoiHuuCo } from './chatHuuCo.ts'
import { CATION, type Cation } from './ion.ts'
import { canDun, chua, co, khong, pu, type KetQua, type PhanUng, type TuyChon } from './phanUng.ts'

type Luat = (dun: boolean) => KetQua
const bang = new Map<string, Luat>()
const khoa = (a: string, b: string) => [a, b].sort().join('|')
const dat = (a: string, b: string, f: Luat) => bang.set(khoa(a, b), f)
const DUA = 'Hóa học hữu cơ trong SGK lớp 9, 11, 12'
const p = (trai: string[], phai: string[], viSao: string, o: TuyChon = {}): PhanUng => pu(trai, phai, viSao, { dua: DUA, ...o })
/** Xảy ra ở nhiệt độ thường, đun hay không cũng vậy. */
const ngay = (a: string, b: string, x: () => PhanUng) => dat(a, b, () => co(x()))
/** Cần đun. */
const nong = (a: string, b: string, x: () => PhanUng, lyDo?: string) => dat(a, b, (dun) => canDun(dun, x(), lyDo))
const TE = 't°', NI = ['Ni', TE], H2SO4DAC = ['H₂SO₄ đặc', TE]
const NO = 'Phản ứng này có thể tạo ra chất nổ nên app không mô phỏng.'
const ten = (c: Chat) => c.ten[0].toUpperCase() + c.ten.slice(1)

// ---- Hydrocarbon ----
const THE_HALOGEN: [ankan: string, goc: string, ghi: string][] = [['CH4', 'CH3', ''], ['C2H6', 'C2H5', ''], ['C3H8', 'C3H7', ' Nguyên tử H ở carbon giữa dễ bị thế hơn nên sản phẩm chính là dẫn xuất 2-halogen.'], ['C4H10', 'C4H9', ' Nguyên tử H ở carbon bên trong dễ bị thế hơn nên sản phẩm chính là dẫn xuất 2-halogen.']]
for (const [a, g, ghi] of THE_HALOGEN) {
  ngay(a, 'Cl2', () => p([a, 'Cl2'], [`${g}Cl`, 'HCl:k'], `Phân tử chỉ có liên kết đơn nên không cộng được. Ánh sáng tách Cl2 thành hai nguyên tử, chúng thế chỗ nguyên tử H.${ghi} Nếu dư chlorine thì các nguyên tử H còn lại bị thế tiếp.`, { kieu: 'the', dieuKien: ['ánh sáng'], hienTuong: 'Màu vàng lục nhạt dần rồi mất. Giấy quỳ tím ẩm hóa đỏ vì có HCl sinh ra.' }))
  nong(a, 'Br2', () => p([a, 'Br2:k'], [`${g}Br`, 'HBr:k'], `Khi đun nóng hoặc chiếu sáng, nguyên tử Br thế chỗ nguyên tử H.${ghi}`, { kieu: 'the', dieuKien: [TE], hienTuong: 'Màu nâu đỏ của hơi bromine nhạt dần. Giấy quỳ tím ẩm hóa đỏ.' }), 'Alkane chỉ có liên kết đơn nên không làm mất màu nước bromine ở nhiệt độ thường. Đây là cách phân biệt với ethylene. Cần đun nóng với hơi bromine.')
}
const MAT_MAU = 'Màu vàng nâu của nước bromine nhạt dần rồi mất.', NOI_DOI = 'Trong phân tử có liên kết đôi C=C gồm một liên kết bền và một liên kết kém bền. Liên kết kém bền bị bẻ ra, mỗi carbon nhận thêm một nguyên tử.'
for (const [a, br, cl, no] of [['C2H4', 'C2H4Br2', 'C2H4Cl2', 'C2H6'], ['C3H6', 'C3H6Br2', 'C3H6Cl2', 'C3H8'], ['C8H8', 'C8H8Br2', null, 'C6H5C2H5']] as const) {
  ngay(a, 'Br2', () => p([a, 'Br2:dd'], [br], NOI_DOI, { kieu: 'cong', hienTuong: `${MAT_MAU} Phản ứng này dùng để nhận ra liên kết đôi.` }))
  if (cl) ngay(a, 'Cl2', () => p([a, 'Cl2'], [cl], NOI_DOI, { kieu: 'cong', hienTuong: 'Màu vàng lục mất dần, có giọt chất lỏng sánh như dầu bám trên thành bình.' }))
  nong(a, 'H2', () => p([a, 'H2'], [no], NOI_DOI, { kieu: 'cong', dieuKien: NI, hienTuong: 'Không thấy đổi màu. Thể tích khí giảm vì hai phân tử khí gộp thành một.' }), 'Cần đun nóng và có nickel làm chất xúc tác.')
}
ngay('C2H4', 'KMnO4', () => p(['C2H4', 'KMnO4', 'H2O'], ['C2H4(OH)2:dd', 'MnO2', 'KOH'], 'Thuốc tím oxi hóa liên kết đôi, gắn vào mỗi carbon một nhóm –OH.', { hienTuong: 'Màu tím nhạt dần rồi mất, xuất hiện kết tủa nâu đen MnO2.' }))
ngay('C3H6', 'KMnO4', () => p(['C3H6', 'KMnO4', 'H2O'], ['C3H6(OH)2', 'MnO2', 'KOH'], 'Thuốc tím oxi hóa liên kết đôi, gắn vào mỗi carbon một nhóm –OH.', { hienTuong: 'Màu tím nhạt dần rồi mất, xuất hiện kết tủa nâu đen MnO2.' }))
for (const x of ['C2H2', 'C8H8', 'CH3CHO', 'HCHO', 'HCOOH', '(C17H33COO)3C3H5', 'C6H5OH', 'C6H5NH2', 'C2H5OH', 'CH3OH']) dat(x, 'KMnO4', () => chua('Chất này cũng làm mất màu thuốc tím, nhưng sản phẩm thay đổi theo môi trường và nhiệt độ. App chưa có phương trình chắc chắn.'))
nong('C6H5CH3', 'KMnO4', () => p(['C6H5CH3', 'KMnO4:dd'], ['C6H5COOK:dd', 'MnO2', 'KOH:dd', 'H2O'], 'Vòng benzene bền nên không bị thuốc tím phá. Chỉ nhánh –CH3 gắn vào vòng bị oxi hóa khi đun nóng.', { dieuKien: [TE], hienTuong: 'Màu tím mất dần khi đun, xuất hiện kết tủa nâu đen MnO2.' }), 'Ở nhiệt độ thường toluene không làm mất màu thuốc tím. Cần đun nóng.')
const HX = 'Nguyên tử H của acid gắn vào một carbon, nguyên tử halogen gắn vào carbon kia.', LUU_HX = 'Dùng khí khô hoặc dung dịch đậm đặc, dung dịch loãng khó phản ứng.'
for (const x of ['Cl', 'Br'] as const) {
  ngay('C2H4', `H${x}`, () => p(['C2H4', `H${x}:k`], [`C2H5${x}`], `${NOI_DOI} ${HX}`, { kieu: 'cong', luuY: LUU_HX, hienTuong: x === 'Cl' ? 'Không thấy đổi màu. Thể tích khí giảm dần.' : 'Tạo chất lỏng không màu, thể tích khí giảm.' }))
  ngay('C3H6', `H${x}`, () => p(['C3H6', `H${x}:k`], [`C3H7${x}`], `${HX} Theo quy tắc Markovnikov, H ưu tiên gắn vào carbon đã có nhiều H hơn, nên sản phẩm chính là 2-${x === 'Cl' ? 'chloro' : 'bromo'}propane.`, { kieu: 'cong', luuY: LUU_HX, hienTuong: 'Tạo chất lỏng không màu, thể tích khí giảm.' }))
}
nong('C2H4', 'H2O', () => p(['C2H4', 'H2O:k'], ['C2H5OH:k'], `${NOI_DOI} Nước tách thành H và OH để gắn vào.`, { kieu: 'cong', dieuKien: ['H₃PO₄', TE, 'áp suất cao'], thuanNghich: true, hienTuong: 'Không thấy đổi màu. Hơi ngưng tụ lại có mùi cồn.' }), 'Ethylene hầu như không tan trong nước và không phản ứng ở nhiệt độ thường. Cần acid xúc tác, đun nóng và áp suất cao.')
nong('C3H6', 'H2O', () => p(['C3H6', 'H2O:k'], ['(CH3)2CHOH:k'], 'Theo quy tắc Markovnikov, H ưu tiên gắn vào carbon đã có nhiều H hơn, nên sản phẩm chính là propan-2-ol.', { kieu: 'cong', dieuKien: ['H₃PO₄', TE, 'áp suất cao'], thuanNghich: true, hienTuong: 'Không thấy đổi màu. Hơi ngưng tụ thành chất lỏng có mùi cồn.' }), 'Propylene hầu như không tan trong nước và không phản ứng ở nhiệt độ thường. Cần acid xúc tác và đun nóng.')
ngay('C2H2', 'Br2', () => p(['C2H2', 'Br2:dd'], ['C2H2Br4'], 'Trong phân tử có liên kết ba C≡C, gồm hai liên kết kém bền. Mỗi phân tử acetylene vì vậy cộng được tối đa hai phân tử Br2.', { kieu: 'cong', hienTuong: MAT_MAU }))
nong('C2H2', 'H2', () => p(['C2H2', 'H2'], ['C2H6'], 'Liên kết ba có hai liên kết kém bền nên cộng được hai phân tử H2. Dùng xúc tác Lindlar thì phản ứng dừng ở ethylene.', { kieu: 'cong', dieuKien: NI, hienTuong: 'Không thấy đổi màu. Thể tích khí giảm.' }), 'Cần đun nóng và có nickel làm chất xúc tác.')
nong('C2H2', 'H2O', () => p(['C2H2', 'H2O'], ['CH3CHO:dd'], 'Nước cộng vào liên kết ba, chất trung gian kém bền chuyển ngay thành acetaldehyde.', { kieu: 'cong', dieuKien: ['HgSO₄, H₂SO₄', TE], hienTuong: 'Không thấy đổi màu. Dung dịch có mùi xốc.' }), 'Cần muối thủy ngân(II) làm chất xúc tác và đun nóng.')
nong('C2H2', 'HCl', () => p(['C2H2', 'HCl:k'], ['C2H3Cl'], 'Liên kết ba cộng một phân tử HCl thành vinyl chloride, nguyên liệu làm nhựa PVC.', { kieu: 'cong', dieuKien: ['HgCl₂', TE], hienTuong: 'Không thấy đổi màu. Thể tích khí giảm.' }))
dat('C2H2', 'Cl2', () => chua('Acetylene gặp chlorine phản ứng rất mạnh, có thể bốc cháy hoặc nổ. App không mô phỏng.'))
ngay('C2H2', '[Ag(NH3)2]OH', () => p(['C2H2', '[Ag(NH3)2]OH'], ['C2Ag2', 'NH3:dd', 'H2O'], 'Nguyên tử H gắn với carbon có liên kết ba linh động hơn, ion bạc thế được chỗ nó. Ethylene không có phản ứng này.', { kieu: 'the', luuY: 'Silver acetylide khi khô rất dễ nổ. Phòng thí nghiệm phải hủy kết tủa bằng acid ngay sau khi quan sát.', hienTuong: 'Xuất hiện kết tủa màu vàng nhạt.' }))
const FE = (x: string) => [`Fe${x}₃`, TE]
nong('C6H6', 'Br2', () => p(['C6H6', 'Br2:l'], ['C6H5Br', 'HBr:k'], 'Vòng benzene rất bền nên không cộng bromine như ethylene mà thế một nguyên tử H.', { kieu: 'the', dieuKien: FE('Br'), hienTuong: 'Màu nâu đỏ nhạt dần, có khí bốc khói trong không khí ẩm (HBr).' }), 'Benzene không làm mất màu nước bromine. Cần bromine lỏng, bột sắt làm xúc tác và đun nóng.')
nong('C6H6', 'Cl2', () => p(['C6H6', 'Cl2'], ['C6H5Cl', 'HCl:k'], 'Có muối sắt(III) làm xúc tác, chlorine thế một nguyên tử H của vòng benzene.', { kieu: 'the', dieuKien: FE('Cl'), hienTuong: 'Màu vàng lục nhạt dần, có khí bốc khói trong không khí ẩm (HCl).' }), 'Cần bột sắt hoặc muối sắt(III) làm xúc tác và đun nóng.')
nong('C6H5CH3', 'Br2', () => p(['C6H5CH3', 'Br2:l'], ['C6H4BrCH3', 'HBr:k'], 'Nhóm –CH3 đẩy electron vào vòng nên toluene phản ứng dễ hơn benzene. Bromine vào vị trí ortho hoặc para, tức cạnh hoặc đối diện nhóm –CH3.', { kieu: 'the', dieuKien: FE('Br'), hienTuong: 'Màu nâu đỏ nhạt dần, có khí bốc khói trong không khí ẩm (HBr).' }), 'Toluene không làm mất màu nước bromine. Cần bromine lỏng, bột sắt làm xúc tác và đun nóng.')
nong('C6H6', 'HNO3-dac', () => p(['C6H6', 'HNO3-dac'], ['C6H5NO2', 'H2O'], 'Nhóm –NO2 thế chỗ một nguyên tử H của vòng benzene.', { kieu: 'the', dieuKien: ['H₂SO₄ đặc', '50 °C'], hienTuong: 'Xuất hiện chất lỏng sánh màu vàng nhạt, mùi hạnh nhân, chìm xuống đáy.' }), 'Cần có H2SO4 đặc làm xúc tác và đun nhẹ.')
nong('C6H6', 'H2', () => p(['C6H6', 'H2'], ['C6H12'], 'Vòng benzene cộng được hydrogen khi có xúc tác, nhiệt độ và áp suất cao.', { kieu: 'cong', dieuKien: ['Ni', TE, 'áp suất cao'], hienTuong: 'Không thấy đổi màu.' }), 'Cần nickel làm xúc tác, đun nóng và áp suất cao.')
for (const x of ['C6H5CH3', 'C6H5OH', 'C3H5(OH)3', 'C2H4(OH)2', 'cellulose']) for (const a of ['HNO3-dac', ...(x === 'C6H5OH' ? ['HNO3'] : [])]) dat(x, a, () => chua(NO))

// ---- Alcohol và phenol ----
for (const M of ['Na', 'K'] as const) {
  const kl = CATION[M].ten
  for (const [a, sp, the] of [['CH3OH', `CH3O${M}`, ':dd'], ['C2H5OH', `C2H5O${M}`, ':dd'], ['C2H4(OH)2', `C2H4(O${M})2`, ':dd'], ['C3H5(OH)3', `C3H5(O${M})3`, ':dd']] as const)
    ngay(a, M, () => p([M, a], [sp + the, 'H2'], `Nguyên tử H trong nhóm –OH linh động hơn H gắn với carbon nên bị ${kl} thế. Phản ứng êm hơn hẳn so với ${kl} và nước.`, { kieu: 'the', hienTuong: `Mẩu ${kl}${the && a.length < 7 ? ' chìm xuống,' : ''} tan dần và sủi bọt khí không màu (H2). Phản ứng êm hơn trong nước.` }))
  nong('C6H5OH', M, () => p([M, 'C6H5OH:l'], [`C6H5O${M}:r`, 'H2'], `Phenol nóng chảy có nhóm –OH, nguyên tử H của nhóm này bị ${kl} thế.`, { kieu: 'the', dieuKien: [TE], hienTuong: `Mẩu ${kl} tan dần trong phenol nóng chảy, có bọt khí không màu (H2).` }), 'Phenol là chất rắn. Cần đun cho nóng chảy rồi mới thả kim loại vào.')
  ngay('C6H5OH', `${M}OH`, () => p(['C6H5OH', `${M}OH`], [`C6H5O${M}`, 'H2O'], 'Vòng benzene hút electron làm nhóm –OH của phenol có tính acid yếu, đủ để tác dụng với kiềm. Alcohol không có tính chất này.', { kieu: 'acid-base', hienTuong: 'Tinh thể phenol tan dần, dung dịch trong suốt.' }))
}
ngay('C6H5OH', 'Br2', () => p(['C6H5OH:dd', 'Br2:dd'], ['C6H2Br3OH', 'HBr'], 'Nhóm –OH đẩy electron vào vòng benzene, nên ba nguyên tử H ở vị trí ortho và para bị thế rất nhanh, không cần xúc tác.', { kieu: 'the', hienTuong: 'Nước bromine mất màu, xuất hiện ngay kết tủa trắng.' }))
ngay('C6H5OH', 'Na2CO3', () => p(['C6H5OH', 'Na2CO3'], ['C6H5ONa', 'NaHCO3'], 'Phenol có tính acid mạnh hơn ion HCO3⁻ nên đẩy được nó ra khỏi muối carbonate, nhưng không đủ mạnh để tạo CO2.', { kieu: 'acid-base', hienTuong: 'Phenol tan dần, không có bọt khí.' }))
dat('C6H5OH', 'NaHCO3', () => khong('Phenol là acid yếu hơn H2CO3 nên không tác dụng với NaHCO3, không có bọt khí. Carboxylic acid thì có. Đây là cách phân biệt hai loại chất.'))
dat('C6H5OH', 'FeCl3', () => co(p(['C6H5OH:dd', 'FeCl3'], ['phuc-phenol'], 'Phenol tạo phức có màu với ion Fe³⁺. Đây là cách nhận ra phenol.', { kieu: 'mau', soDo: true, hienTuong: 'Dung dịch chuyển sang màu tím.' })))
for (const [a, sp] of [['C2H5OH', 'CH3CHO:k'], ['CH3OH', 'HCHO']]) nong(a, 'CuO', () => p([`${a}:k`, 'CuO'], [sp, 'Cu', 'H2O:k'], 'Alcohol lấy oxygen của CuO nóng, nhóm –CH2OH chuyển thành nhóm –CHO của aldehyde.', { dieuKien: [TE], hienTuong: 'Bột CuO màu đen chuyển dần thành đồng màu đỏ, có mùi xốc của aldehyde.' }), 'Cần nung nóng CuO rồi cho hơi alcohol đi qua.')
nong('C2H5OH', 'HBr', () => p(['C2H5OH', 'HBr:dd'], ['C2H5Br', 'H2O'], 'Nhóm –OH bị nguyên tử Br thế, tách ra thành nước.', { kieu: 'the', dieuKien: [TE], thuanNghich: true, hienTuong: 'Hỗn hợp tách thành hai lớp, lớp chất lỏng không màu nặng hơn nằm ở dưới.' }))
nong('C2H5OH', 'H2SO4-dac', () => p(['C2H5OH'], ['C2H4', 'H2O'], 'H2SO4 đặc hút nước. Ở khoảng 170 °C nó lấy nhóm –OH và một nguyên tử H của carbon bên cạnh, tạo liên kết đôi. Ở khoảng 140 °C thì hai phân tử ethanol tách nước tạo ether.', { kieu: 'phan-huy', dieuKien: ['H₂SO₄ đặc', '170 °C'], luuY: 'Phải rót từ từ acid vào ethanol và cho thêm đá bọt trước khi đun.', hienTuong: 'Có bọt khí không màu (C2H4) thoát ra. Sục khí này vào nước bromine thì nước bromine mất màu.' }), 'Trộn nguội thì chỉ tỏa nhiệt. Đun tới khoảng 170 °C mới tạo ethylene.')
ngay('C2H5OH', 'CrO3', () => p(['CrO3', 'C2H5OH'], ['Cr2O3', 'CO2', 'H2O:k'], 'CrO3 oxi hóa mạnh tới mức làm ethanol bốc cháy ngay khi chạm vào.', { lua: 'vang', luuY: 'Phản ứng tự bốc cháy, không tự làm thử.', hienTuong: 'Ethanol bốc cháy ngay, tinh thể đỏ thẫm chuyển thành bột màu lục.' }))
ngay('C2H5OH', 'K2Cr2O7', () => p(['C2H5OH', 'K2Cr2O7', 'H2SO4'], ['CH3CHO:dd', 'K2SO4', 'Cr2(SO4)3', 'H2O'], 'K2Cr2O7 trong môi trường acid oxi hóa ethanol thành acetaldehyde; nếu dư chất oxi hóa thì oxi hóa tiếp thành acetic acid. Máy đo nồng độ cồn kiểu cũ dựa vào sự đổi màu này.', { dieuKien: ['có thêm H₂SO₄ loãng'], hienTuong: 'Dung dịch chuyển từ màu da cam sang màu xanh lục.' }))
dat('C2H5OH', 'men-giam', (dun) => dun ? khong('Nóng quá thì men giấm chết, không lên men được nữa. Hãy tắt Đun nóng.') : co(p(['C2H5OH:dd', 'O2'], ['CH3COOH', 'H2O'], 'Vi khuẩn trong men giấm dùng oxygen của không khí để oxi hóa ethanol loãng thành acetic acid. Đây là cách làm giấm ăn.', { kieu: 'len-men', dieuKien: ['men giấm', '25 đến 30 °C'], luuY: 'Rượu phải loãng và để hở cho có không khí. Quá trình kéo dài nhiều ngày.', hienTuong: 'Sau nhiều ngày dung dịch có mùi chua, trên mặt có lớp màng mỏng.' })))
dat('glucose', 'men-ruou', (dun) => dun ? khong('Nóng quá thì nấm men chết, không lên men được nữa. Hãy tắt Đun nóng.') : co(p(['glucose'], ['C2H5OH:dd', 'CO2'], 'Enzyme trong nấm men phân cắt glucose thành ethanol và khí CO2. Đây là cách làm rượu.', { kieu: 'len-men', dieuKien: ['men rượu', '30 đến 35 °C'], hienTuong: 'Có bọt khí không màu (CO2) thoát ra từ từ trong nhiều giờ, dung dịch có mùi rượu.' })))
for (const x of ['tinh-bot', 'saccharose', 'maltose', 'fructose', 'cellulose']) dat(x, 'men-ruou', () => chua(x === 'fructose' ? 'Nấm men cũng lên men được fructose. App chỉ có phương trình chuẩn cho glucose.' : 'Chất này phải được thủy phân thành glucose trước rồi men rượu mới lên men được. Hãy thủy phân nó với HCl loãng, sau đó chọn glucose và men rượu.'))

// ---- Phức với Cu(OH)₂, phản ứng tráng bạc ----
const NHIEU_OH = 'Phân tử có nhiều nhóm –OH ở các carbon cạnh nhau nên giữ được ion đồng(II), tạo phức tan. Alcohol chỉ có một nhóm –OH như ethanol không có tính chất này.', TAN_XANH = 'Kết tủa xanh lam tan dần, thành dung dịch màu xanh thẫm.'
for (const [a, sp] of [['C3H5(OH)3', '[C3H5(OH)2O]2Cu'], ['C2H4(OH)2', '[C2H4(OH)O]2Cu'], ['saccharose', '(C12H21O11)2Cu']]) ngay(a, 'Cu(OH)2', () => p([`${a}:dd`, 'Cu(OH)2'], [sp, 'H2O'], NHIEU_OH, { kieu: 'tao-phuc', hienTuong: TAN_XANH }))
const CU2O = 'Khi đun với kiềm, nhóm –CHO bị oxi hóa thành nhóm –COO⁻, còn đồng(II) bị khử thành đồng(I) oxide.', DO_GACH = 'Xuất hiện kết tủa Cu2O màu đỏ gạch.'
const COKIEM = ['NaOH', TE]
dat('glucose', 'Cu(OH)2', (dun) => co(dun ? p(['glucose', 'Cu(OH)2', 'NaOH'], ['C6H11O7Na', 'Cu2O', 'H2O'], CU2O, { dieuKien: [TE], hienTuong: DO_GACH }) : p(['glucose', 'Cu(OH)2'], ['(C6H11O6)2Cu', 'H2O'], `${NHIEU_OH} Đun nóng thì kết quả khác, hãy thử chọn Đun nóng.`, { kieu: 'tao-phuc', hienTuong: TAN_XANH })))
dat('fructose', 'Cu(OH)2', (dun) => co(dun ? p(['fructose', 'Cu(OH)2', 'NaOH'], ['C6H11O7Na', 'Cu2O', 'H2O'], `Fructose không có nhóm –CHO, nhưng trong môi trường kiềm nó chuyển hóa thành glucose. ${CU2O}`, { dieuKien: [TE], hienTuong: DO_GACH }) : p(['fructose', 'Cu(OH)2'], ['phuc-fructose', 'H2O'], NHIEU_OH, { kieu: 'tao-phuc', hienTuong: TAN_XANH })))
dat('maltose', 'Cu(OH)2', (dun) => co(dun ? p(['maltose', 'Cu(OH)2', 'NaOH'], ['oxh-maltose', 'Cu2O', 'H2O'], 'Maltose còn một đầu mở vòng thành nhóm –CHO nên có tính khử giống glucose. Saccharose không có.', { soDo: true, dieuKien: [TE], hienTuong: DO_GACH }) : p(['maltose', 'Cu(OH)2'], ['phuc-maltose', 'H2O'], NHIEU_OH, { kieu: 'tao-phuc', hienTuong: TAN_XANH })))
nong('CH3CHO', 'Cu(OH)2', () => p(['CH3CHO', 'Cu(OH)2', 'NaOH'], ['CH3COONa', 'Cu2O', 'H2O'], CU2O, { dieuKien: COKIEM, hienTuong: DO_GACH }), 'Ở nhiệt độ thường chưa thấy thay đổi. Cần thêm kiềm và đun nóng.')
nong('HCHO', 'Cu(OH)2', () => p(['HCHO:dd', 'Cu(OH)2', 'NaOH'], ['Na2CO3', 'Cu2O', 'H2O'], `${CU2O} Formaldehyde bị oxi hóa hết tới muối carbonate.`, { dieuKien: COKIEM, hienTuong: DO_GACH }), 'Ở nhiệt độ thường chưa thấy thay đổi. Cần thêm kiềm và đun nóng.')
const TOLLENS = '[Ag(NH3)2]OH', TRANG = 'Nhóm –CHO khử ion bạc trong thuốc thử Tollens thành bạc kim loại. Phản ứng này dùng để tráng gương, tráng ruột phích.', GUONG = 'Thành ống nghiệm phủ một lớp bạc sáng như gương.'
for (const [a, sp, ghi] of [['CH3CHO', 'CH3COONH4', ''], ['HCHO', '(NH4)2CO3', ' Formaldehyde có hai nhóm như vậy nên tạo lượng bạc gấp đôi.'], ['glucose', 'C6H11O7NH4', ''], ['fructose', 'C6H11O7NH4', ' Fructose không có nhóm –CHO nhưng trong môi trường kiềm nó chuyển thành glucose.'], ['HCOOH', '(NH4)2CO3', ' Formic acid là carboxylic acid duy nhất có nhóm –CHO trong phân tử.']])
  nong(a, TOLLENS, () => p([a, TOLLENS], [sp, 'Ag', 'NH3:dd', 'H2O'], TRANG + ghi, { dieuKien: [TE], hienTuong: GUONG }), 'Ở nhiệt độ thường phản ứng rất chậm. Cần ngâm ống nghiệm trong nước nóng.')
nong('maltose', TOLLENS, () => p(['maltose', TOLLENS], ['oxh-maltose', 'Ag', 'NH3:dd', 'H2O'], 'Maltose còn một đầu mở vòng thành nhóm –CHO nên khử được ion bạc. Saccharose không có tính chất này.', { soDo: true, dieuKien: [TE], hienTuong: GUONG }), 'Ở nhiệt độ thường phản ứng rất chậm. Cần ngâm ống nghiệm trong nước nóng.')
dat('saccharose', TOLLENS, () => khong('Phân tử saccharose không mở vòng được để tạo nhóm –CHO nên không tráng bạc. Phải thủy phân nó thành glucose và fructose trước.'))
const KHU_H2 = 'Liên kết đôi C=O của nhóm carbonyl cộng một phân tử H2, tạo nhóm –OH.'
for (const [a, sp] of [['CH3CHO', 'C2H5OH'], ['HCHO', 'CH3OH'], ['CH3COCH3', '(CH3)2CHOH'], ['glucose', 'C6H14O6'], ['fructose', 'C6H14O6']]) nong(a, 'H2', () => p([a, 'H2'], [sp], KHU_H2 + (a === 'fructose' ? ' Từ fructose còn thu được mannitol, một đồng phân của sorbitol.' : ''), { kieu: 'cong', dieuKien: NI, hienTuong: 'Không thấy đổi màu.' }), 'Cần nickel làm xúc tác và đun nóng.')
ngay('CH3CHO', 'Br2', () => p(['CH3CHO', 'Br2:dd', 'H2O'], ['CH3COOH', 'HBr'], 'Nước bromine oxi hóa nhóm –CHO thành nhóm –COOH.', { hienTuong: MAT_MAU }))
ngay('HCHO', 'Br2', () => p(['HCHO', 'Br2:dd', 'H2O'], ['CO2', 'HBr'], 'Nước bromine oxi hóa formaldehyde, dư bromine thì tới CO2.', { hienTuong: `${MAT_MAU} Có bọt khí nhỏ (CO2).` }))
ngay('HCOOH', 'Br2', () => p(['HCOOH', 'Br2:dd'], ['CO2', 'HBr'], 'Formic acid có nhóm –CHO trong phân tử nên bị nước bromine oxi hóa.', { hienTuong: `${MAT_MAU} Có bọt khí nhỏ (CO2).` }))
ngay('glucose', 'Br2', () => p(['glucose', 'Br2:dd', 'H2O'], ['C6H12O7', 'HBr'], 'Nước bromine oxi hóa nhóm –CHO của glucose. Fructose không phản ứng, nên dùng nước bromine để phân biệt hai chất này.', { hienTuong: MAT_MAU }))
dat('fructose', 'Br2', () => khong('Fructose có nhóm C=O nhưng không có nhóm –CHO, và nước bromine không có tính kiềm để chuyển nó thành glucose. Dung dịch vẫn giữ màu bromine.'))

// ---- Ester, chất béo, xà phòng ----
const AX: Record<string, string> = { CH3COOC2H5: 'C2H5OH', CH3COOCH3: 'CH3OH' }
for (const [e, ancol] of Object.entries(AX)) {
  nong('CH3COOH', ancol, () => p(['CH3COOH:l', ancol], [e, 'H2O'], 'Acid mất nhóm –OH, alcohol mất nguyên tử H, hai phần còn lại nối với nhau thành ester. Phản ứng hai chiều nên không bao giờ hết hoàn toàn. H2SO4 đặc làm xúc tác và hút bớt nước.', { kieu: 'ester-hoa', dieuKien: H2SO4DAC, thuanNghich: true, hienTuong: 'Có chất lỏng mùi thơm, nhẹ hơn nước, nổi thành lớp riêng khi rót thêm nước muối.' }), 'Cần H2SO4 đặc làm xúc tác và đun nóng.')
  dat(e, 'H2O', () => khong('Ester ít tan, nổi trên mặt nước. Chỉ có nước thì nó bị cắt rất chậm, coi như không thấy phản ứng. Hãy đun nó với HCl hoặc H2SO4 loãng.'))
  for (const x of ['HCl', 'H2SO4']) nong(e, x, () => p([e, 'H2O'], ['CH3COOH', `${ancol}:dd`], 'Nước cắt ester thành acid và alcohol ban đầu. Đây là chiều ngược của phản ứng ester hóa nên không hết hoàn toàn.', { kieu: 'thuy-phan', dieuKien: ['acid loãng', TE], thuanNghich: true, hienTuong: 'Lớp ester nổi ở trên mỏng dần, mùi thơm nhạt đi.' }), 'Ester ít tan, nổi trên mặt nước và gần như không phản ứng. Cần acid loãng làm xúc tác và đun nóng.')
  for (const M of ['Na', 'K'] as const) nong(e, `${M}OH`, () => p([e, `${M}OH`], [`CH3COO${M}`, `${ancol}:dd`], 'Kiềm cắt ester thành muối và alcohol. Muối không phản ứng ngược lại được nên phản ứng xảy ra hoàn toàn.', { kieu: 'thuy-phan', dieuKien: [TE], hienTuong: 'Lớp ester nổi ở trên tan dần, cuối cùng thành một dung dịch trong suốt.' }), 'Ester nổi thành lớp trên dung dịch kiềm, phản ứng rất chậm. Cần đun nóng.')
}
for (const a of ['CH3OH', 'C2H5OH']) for (const x of ['HCOOH', 'C17H35COOH', 'glycine', 'alanine']) dat(x, a, () => chua('Hai chất này cũng tạo được ester khi có acid xúc tác và đun nóng. App chưa có sản phẩm này trong dữ liệu.'))
for (const [e, r, loai] of [['(C17H35COO)3C3H5', 'C17H35COO', 'mỡ'], ['(C17H33COO)3C3H5', 'C17H33COO', 'dầu']] as const) {
  for (const M of ['Na', 'K'] as const) nong(e, `${M}OH`, () => p([e, `${M}OH`], [r + M, 'C3H5(OH)3:dd'], `Chất béo là ester của glycerol. Kiềm cắt nó thành glycerol và muối của acid béo, chính là xà phòng. ${M === 'Na' ? 'Muối sodium cho xà phòng cứng.' : 'Muối potassium cho xà phòng mềm.'}`, { kieu: 'thuy-phan', dieuKien: [TE], hienTuong: `Lớp ${loai} nổi ở trên tan dần, thành chất lỏng sánh. Cho thêm muối ăn thì xà phòng nổi lên và đông lại.` }), 'Chất béo không tan, nổi trên dung dịch kiềm. Cần đun nóng và khuấy đều.')
  if (e === '(C17H35COO)3C3H5') for (const x of ['HCl', 'H2SO4']) nong(e, x, () => p([e, 'H2O'], ['C17H35COOH:r', 'C3H5(OH)3:dd'], 'Nước cắt chất béo thành glycerol và acid béo, acid chỉ làm xúc tác. Phản ứng hai chiều.', { kieu: 'thuy-phan', dieuKien: ['acid loãng', TE], thuanNghich: true, hienTuong: 'Phản ứng chậm. Để nguội thì acid béo đông lại thành lớp trắng nổi trên mặt.' }), 'Cần đun nóng lâu.')
}
nong('(C17H33COO)3C3H5', 'H2', () => p(['(C17H33COO)3C3H5', 'H2'], ['(C17H35COO)3C3H5'], 'Dầu lỏng vì gốc acid béo có liên kết đôi C=C. Cộng thêm hydrogen thì hết liên kết đôi và dầu đông lại. Bơ thực vật được làm theo cách này.', { kieu: 'cong', dieuKien: ['Ni', TE, 'áp suất cao'], hienTuong: 'Dầu lỏng màu vàng nhạt chuyển dần thành chất rắn màu trắng.' }), 'Cần nickel làm xúc tác, đun nóng và áp suất cao.')
dat('(C17H33COO)3C3H5', 'Br2', () => chua('Dầu có liên kết đôi C=C nên làm mất màu nước bromine giống ethylene. App chưa có sản phẩm cộng trong dữ liệu.'))
for (const [m, c] of [['CaCl2', 'Ca'], ['Ca(NO3)2', 'Ca'], ['Ca(HCO3)2', 'Ca'], ['MgCl2', 'Mg'], ['MgSO4', 'Mg'], ['Mg(NO3)2', 'Mg'], ['BaCl2', 'Ba'], ['Ba(NO3)2', 'Ba']] as const) {
  const goc = m.replace(/^(Ca|Mg|Ba)\(?/, '').replace(/\)?2$/, '')
  ngay('C17H35COONa', m, () => p(['C17H35COONa', m], [muoiHuuCo('C17H35COO', c), goc === 'SO4' ? 'Na2SO4' : `Na${goc}`], 'Muối stearate của calcium, magnesium và barium không tan. Vì vậy giặt xà phòng bằng nước cứng thì ít bọt và có cặn bám vào vải.', { kieu: 'trao-doi', hienTuong: 'Xuất hiện cặn trắng, nước ít bọt hẳn.' }))
}
for (const [x, m] of [['HCl', 'NaCl'], ['H2SO4', 'Na2SO4'], ['HNO3', 'NaNO3'], ['HBr', 'NaBr'], ['CH3COOH', 'CH3COONa']]) {
  ngay('C17H35COONa', x, () => p(['C17H35COONa', x], ['C17H35COOH', m], 'Acid mạnh hơn đẩy stearic acid ra khỏi muối. Stearic acid không tan nên tách ra. Vì vậy xà phòng mất tác dụng trong nước có acid.', { kieu: 'trao-doi', hienTuong: 'Xuất hiện chất rắn trắng nổi lên, dung dịch hết bọt.' }))
  ngay('C6H5ONa', x, () => p(['C6H5ONa', x], ['C6H5OH', m], 'Phenol là acid rất yếu nên bị acid mạnh hơn đẩy ra khỏi muối. Phenol ít tan trong nước lạnh.', { kieu: 'trao-doi', hienTuong: 'Dung dịch vẩn đục vì phenol tách ra.' }))
  if (x !== 'CH3COOH') ngay('CH3COONa', x, () => p(['CH3COONa', x], ['CH3COOH', m], 'Acetic acid là acid yếu nên bị acid mạnh đẩy ra khỏi muối.', { kieu: 'trao-doi', hienTuong: 'Dung dịch vẫn trong suốt, có mùi giấm.' }))
}
ngay('C6H5ONa', 'CO2', () => p(['C6H5ONa', 'CO2', 'H2O'], ['C6H5OH', 'NaHCO3'], 'H2CO3 có tính acid mạnh hơn phenol nên đẩy phenol ra khỏi muối. Điều này cho thấy phenol là acid rất yếu.', { kieu: 'trao-doi', hienTuong: 'Dung dịch trong suốt bị vẩn đục vì phenol tách ra.' }))
nong('CH3COONa', 'NaOH', () => p(['CH3COONa:r', 'NaOH:r'], ['Na2CO3:r', 'CH4'], 'Nung khan muối acetate với hỗn hợp vôi tôi xút thì nhóm –COONa bị tách ra. Phòng thí nghiệm điều chế methane theo cách này.', { kieu: 'phan-huy', dieuKien: ['CaO', TE], hienTuong: 'Có khí không màu (CH4) thoát ra, châm lửa thì cháy với ngọn lửa màu xanh.' }), 'Trong dung dịch thì hai chất không phản ứng. Cần nung khan với vôi tôi xút.')
for (const M of ['Na', 'K'] as const) nong('C2H5Br', `${M}OH`, () => p(['C2H5Br', `${M}OH`], ['C2H5OH:dd', `${M}Br`], 'Ion OH⁻ thế chỗ nguyên tử bromine. Nếu thay nước bằng ethanol thì sản phẩm chính lại là ethylene.', { kieu: 'the', dieuKien: [TE], hienTuong: 'Lớp chất lỏng nặng ở đáy tan dần. Thử dung dịch sau phản ứng với AgNO3 (đã trung hòa kiềm) thì có kết tủa vàng nhạt.' }), 'C2H5Br không tan trong nước, chìm xuống đáy. Cần đun nóng.')

// ---- Thủy phân carbohydrate, phản ứng màu, protein ----
const THUY: [id: string, phai: string[], ghi: string][] = [['saccharose', ['glucose', 'fructose'], 'Mỗi phân tử saccharose tách thành một phân tử glucose và một phân tử fructose.'], ['maltose', ['glucose'], 'Mỗi phân tử maltose gồm hai gốc glucose nối với nhau nên chỉ cho glucose.'], ['tinh-bot', ['glucose'], 'Tinh bột là chuỗi rất dài gồm nhiều gốc glucose, bị cắt dần tới glucose. Khi ăn, enzyme trong nước bọt và ruột cũng làm việc này.'], ['cellulose', ['glucose'], 'Cellulose cũng gồm các gốc glucose nhưng nối kiểu khác nên khó cắt hơn tinh bột nhiều.']]
for (const [a, phai, ghi] of THUY) for (const x of ['HCl', 'H2SO4']) nong(a, x, () => p([a, 'H2O'], phai, `${ghi} Acid chỉ làm xúc tác nên không bị mất đi.`, { kieu: 'thuy-phan', dieuKien: ['acid loãng', TE], he: a === 'saccharose' ? [1, 1, 1, 1] : undefined, hienTuong: a === 'tinh-bot' || a === 'cellulose' ? 'Chất rắn trắng tan dần, dung dịch trong ra. Dung dịch thu được tráng bạc được.' : 'Không thấy đổi màu, nhưng dung dịch thu được tráng bạc được.' }), 'Cần acid loãng làm xúc tác và đun nóng.')
for (const [a, ct] of [['saccharose', 'C'], ['glucose', 'C'], ['tinh-bot', 'C'], ['cellulose', 'C']]) ngay(a, 'H2SO4-dac', () => p([a === 'saccharose' || a === 'glucose' ? `${a}:r` : a], [ct, 'H2O:k'], 'H2SO4 đặc hút nước mạnh tới mức lấy cả H và O trong phân tử theo tỉ lệ của nước, để lại than. Vì vậy acid này làm cháy giấy, vải và da.', { kieu: 'phan-huy', dieuKien: ['H₂SO₄ đặc'], luuY: 'H2SO4 đặc gây bỏng rất nặng. Một phần than còn bị oxi hóa tạo khí CO2 và SO2 làm khối than phồng lên.', hienTuong: 'Chất rắn trắng chuyển vàng, nâu rồi đen, phồng lên thành khối than xốp và tỏa nhiều hơi nước.' }))
dat('tinh-bot', 'I2', (dun) => (dun ? khong('Khi đun nóng, vòng xoắn của tinh bột duỗi ra, không giữ được iodine nên màu xanh tím biến mất. Để nguội thì màu hiện lại.') : co(p(['tinh-bot', 'I2:dd'], ['mau-tinh-bot'], 'Phân tử tinh bột cuộn thành vòng xoắn, giữ các phân tử iodine ở bên trong. Phản ứng này dùng để nhận ra tinh bột, ví dụ trong gạo, chuối xanh.', { kieu: 'mau', soDo: true, hienTuong: 'Tinh bột chuyển ngay sang màu xanh tím.' }))))
for (const x of ['glucose', 'fructose', 'saccharose', 'maltose', 'cellulose', 'protein']) dat(x, 'I2', () => khong('Chất này không có cấu trúc vòng xoắn giữ được iodine như tinh bột nên không cho màu xanh tím.'))
ngay('protein', 'Cu(OH)2', () => p(['protein', 'Cu(OH)2'], ['mau-biuret'], 'Các liên kết peptide trong protein tạo phức màu tím với ion đồng(II). Đây là phản ứng màu biuret, dùng để nhận ra protein.', { kieu: 'mau', soDo: true, dieuKien: ['NaOH'], hienTuong: 'Kết tủa xanh lam tan ra, dung dịch có màu tím.' }))
for (const x of ['HNO3-dac']) ngay('protein', x, () => p(['protein', x], ['protein-vang'], 'Nitric acid gắn nhóm –NO2 vào các vòng benzene trong protein, tạo hợp chất màu vàng. Da tay dính acid này cũng bị vàng.', { kieu: 'mau', soDo: true, hienTuong: 'Lòng trắng trứng đông lại và chuyển sang màu vàng.' }))
const DONG_TU = 'Nhiệt, acid, base, cồn hoặc muối của kim loại nặng làm chuỗi protein duỗi ra rồi rối vào nhau, không còn tan trong nước. Đây là sự đông tụ.'
for (const x of ['HCl', 'H2SO4', 'HNO3', 'CH3COOH', 'C2H5OH', 'AgNO3', 'Pb(NO3)2', 'CuSO4']) ngay('protein', x, () => p(['protein', x], ['protein-dong'], DONG_TU, { soDo: true, kieu: 'phan-huy', hienTuong: x === 'CuSO4' ? 'Xuất hiện các sợi, cục đông có màu xanh nhạt của muối đồng.' : 'Xuất hiện các sợi, cục màu trắng như lòng trắng trứng chín.' }))

// ---- Amine và amino acid ----
for (const [a, g] of [['CH3NH2', 'CH3NH3'], ['C2H5NH2', 'C2H5NH3']]) {
  for (const x of ['Cl', 'Br', 'NO3']) ngay(a, `H${x}`, () => p([a, `H${x}`], [g + x], 'Nguyên tử nitrogen của amine còn một cặp electron nên nhận được H⁺, giống ammonia. Amine là base.', { kieu: 'acid-base', hienTuong: 'Khí tan hết trong acid, mùi khai mất đi. Nếu để hơi hai chất gặp nhau thì thấy khói trắng.' }))
  ngay(a, 'H2SO4', () => p([a, 'H2SO4'], [`(${g})2SO4`], 'Amine là base nên nhận H⁺ của acid tạo muối.', { kieu: 'acid-base', hienTuong: 'Khí tan hết trong acid, mùi khai mất đi.' }))
  ngay(a, 'FeCl3', () => p([a, 'FeCl3', 'H2O'], ['Fe(OH)3', `${g}Cl`], 'Dung dịch amine có tính base, tạo ra ion OH⁻ đủ để kết tủa ion Fe³⁺, giống ammonia.', { kieu: 'trao-doi', hienTuong: 'Xuất hiện kết tủa Fe(OH)3 màu nâu đỏ, màu vàng nâu của dung dịch mất dần.' }))
}
ngay('C6H5NH2', 'HCl', () => p(['C6H5NH2', 'HCl'], ['C6H5NH3Cl'], 'Aniline là base yếu nhưng vẫn nhận H⁺ của acid mạnh, tạo muối tan. Cho thêm NaOH thì aniline lại tách ra.', { kieu: 'acid-base', hienTuong: 'Các giọt aniline tan dần, dung dịch trở nên trong suốt.' }))
ngay('C6H5NH2', 'Br2', () => p(['C6H5NH2:dd', 'Br2:dd'], ['C6H2Br3NH2', 'HBr'], 'Nhóm –NH2 đẩy electron vào vòng benzene nên ba nguyên tử H ở vị trí ortho và para bị thế ngay, giống phenol.', { kieu: 'the', hienTuong: 'Nước bromine mất màu, xuất hiện ngay kết tủa trắng.' }))
for (const [a, hcl, na] of [['glycine', 'ClH3NCH2COOH', 'H2NCH2COO'], ['alanine', 'CH3CH(NH3Cl)COOH', 'CH3CH(NH2)COO']]) {
  ngay(a, 'HCl', () => p([a, 'HCl'], [hcl], 'Amino acid có cả nhóm –NH2 (tính base) và nhóm –COOH (tính acid) nên lưỡng tính. Ở đây nhóm –NH2 nhận H⁺.', { kieu: 'acid-base', hienTuong: 'Không thấy dấu hiệu rõ bằng mắt thường.' }))
  for (const M of ['Na', 'K']) ngay(a, `${M}OH`, () => p([a, `${M}OH`], [na + M, 'H2O'], 'Amino acid có cả nhóm –NH2 (tính base) và nhóm –COOH (tính acid) nên lưỡng tính. Ở đây nhóm –COOH nhường H⁺.', { kieu: 'acid-base', hienTuong: 'Không thấy dấu hiệu rõ bằng mắt thường.' }))
}
nong('(NH2)2CO', 'NaOH', () => p(['(NH2)2CO', 'NaOH'], ['Na2CO3', 'NH3'], 'Khi đun với kiềm, urea bị cắt thành ion carbonate và khí ammonia. Vì vậy không bón đạm urê chung với vôi.', { kieu: 'thuy-phan', dieuKien: [TE], hienTuong: 'Có khí mùi khai (NH3) thoát ra, làm quỳ tím ẩm hóa xanh.' }))

// ---- Carboxylic acid ----
const GOC_AXIT: Record<string, string> = { CH3COOH: 'CH3COO', HCOOH: 'HCOO' }
const KL_AXIT: Record<string, Cation> = { Li: 'Li', K: 'K', Na: 'Na', Ca: 'Ca', Ba: 'Ba', Mg: 'Mg', Al: 'Al', Mn: 'Mn', Zn: 'Zn', Fe: 'Fe2' }
const OXIDE_AXIT: Record<string, Cation> = { Li2O: 'Li', Na2O: 'Na', K2O: 'K', BaO: 'Ba', CaO: 'Ca', MgO: 'Mg', ZnO: 'Zn', FeO: 'Fe2', CuO: 'Cu' }
function axit(h: Chat, x: Chat, dun: boolean): KetQua | undefined {
  const g = GOC_AXIT[h.id], m = (c: Cation) => muoiHuuCo(g, c)
  if (x.loai === 'kim-loai') {
    if (KL_AXIT[x.id]) return co(p([x.id, h.id], [m(KL_AXIT[x.id]), 'H2'], `${ten(h)} là acid yếu nhưng vẫn tác dụng với kim loại đứng trước H trong dãy hoạt động, chậm hơn HCl cùng nồng độ.`, { kieu: 'the' }))
    if (['Cu', 'Hg', 'Ag', 'Pt', 'Au'].includes(x.id)) return khong(`${ten(x)} đứng sau H trong dãy hoạt động nên không đẩy được hydrogen ra khỏi acid.`)
  }
  if (x.loai === 'base') {
    if (x.id === 'NH3') return co(p([h.id, 'NH3'], [m('NH4')], 'Ammonia là base, nhận H⁺ của acid tạo muối ammonium.', { kieu: 'acid-base', hienTuong: 'Không thấy đổi màu, mùi khai và mùi chua giảm dần.' }))
    if (x.cation && ['Li', 'Na', 'K', 'Ca', 'Ba', 'Mg', 'Zn', 'Fe2', 'Cu', 'Mn'].includes(x.cation)) return co(p([h.id, x.id], [m(x.cation), 'H2O'], 'Acid tác dụng với base tạo muối và nước.', { kieu: 'trung-hoa', hienTuong: x.the === 'dd' ? 'Không thấy đổi màu, ống nghiệm ấm lên. Nhỏ sẵn phenolphthalein vào base thì màu hồng mất.' : undefined }))
  }
  if (OXIDE_AXIT[x.id]) return canDun(dun || x.id !== 'CuO', p([x.id, h.id], [m(OXIDE_AXIT[x.id]), 'H2O'], 'Acid tác dụng với oxide base tạo muối và nước.', { kieu: 'acid-base', dieuKien: x.id === 'CuO' ? [TE] : [] }), 'Ở nhiệt độ thường CuO tan rất chậm. Đun nhẹ thì thấy rõ.')
  if (x.anion === 'CO3' || x.anion === 'HCO3') {
    if (!['Na', 'K', 'NH4', 'Ca', 'Ba', 'Mg', 'Zn'].includes(x.cation!)) return undefined
    return co(p([h.id, x.id], [m(x.cation!), 'CO2', 'H2O'], `${ten(h)} có tính acid mạnh hơn H2CO3 nên đẩy được CO2 ra khỏi muối.${x.id === 'CaCO3' ? ' Vì vậy ngâm giấm thì tẩy được cặn đá vôi trong ấm nước.' : ''}`, { kieu: 'trao-doi' }))
  }
  if (x.id === 'Na2S' || x.id === 'K2S') return co(p([h.id, x.id], [m(x.cation!), 'H2S'], `${ten(h)} có tính acid mạnh hơn H2S nên đẩy được nó ra khỏi muối tan.`, { kieu: 'trao-doi', luuY: 'H2S rất độc, mùi trứng thối. Làm trong tủ hút.' }))
  if (x.id === 'FeS' || x.anion === 'PO4') return chua()
  if (x.loai === 'muoi' && x.anion && ['Cl', 'Br', 'I', 'NO3', 'SO4', 'S'].includes(x.anion) && x.cation !== 'Ag') return khong(`${ten(h)} là acid yếu, không đẩy được acid mạnh hơn hoặc hòa tan muối này.`)
  if (x.loai === 'acid' && !['H2SO4-dac', 'HNO3', 'HNO3-dac'].includes(x.id)) return khong('Hai acid cùng nhường H⁺ nên không tác dụng với nhau.')
  return undefined
}

// ---- Cháy trong oxygen ----
const LUA: Record<string, [PhanUng['lua'], string]> = {
  CH4: ['xanh', 'Cháy với ngọn lửa màu xanh, tỏa nhiều nhiệt'], C2H6: ['xanh', 'Cháy với ngọn lửa màu xanh, tỏa nhiều nhiệt'], C3H8: ['xanh', 'Cháy với ngọn lửa màu xanh, tỏa nhiều nhiệt'], C4H10: ['xanh', 'Cháy với ngọn lửa màu xanh, tỏa nhiều nhiệt'],
  HCHO: ['xanh', 'Cháy với ngọn lửa màu xanh nhạt'], HCOOH: ['xanh', 'Cháy với ngọn lửa màu xanh nhạt'], CH3COOH: ['xanh', 'Cháy với ngọn lửa màu xanh nhạt'], C2H2: ['sang', 'Cháy sáng chói, tỏa rất nhiều nhiệt'], C2H5OH: ['xanh', 'Cháy với ngọn lửa màu xanh mờ, tỏa nhiều nhiệt'], CH3OH: ['xanh', 'Cháy với ngọn lửa màu xanh rất nhạt, khó nhìn thấy'],
}
const NHIEU_THAN = ['C6H6', 'C6H5CH3', 'C8H8', 'C6H5OH', 'C6H5NH2']
function chay(h: Chat, dun: boolean): KetQua {
  if (h.nhom === 'muoi' || h.nhom === 'dan-xuat' || h.id === 'protein' || ['glycine', 'alanine'].includes(h.id)) return chua('Chất này cháy hoặc bị phân hủy tạo nhiều sản phẩm khác nhau. App chưa có phương trình chắc chắn.')
  if (h.id === '(NH2)2CO') return chua('Urea khi đun bị phân hủy trước khi cháy. App chưa có phương trình chắc chắn.')
  const the = h.the === 'dd' ? (h.nhom === 'axit' ? ':l' : ':r') : '', [lua, ta] = LUA[h.id] ?? ['vang', NHIEU_THAN.includes(h.id) ? 'Cháy với ngọn lửa vàng, có nhiều muội than' : 'Cháy với ngọn lửa vàng, tỏa nhiều nhiệt']
  return canDun(dun, p([h.id + the, 'O2'], ['CO2', 'H2O:k', ...(/N/.test(h.ct) ? ['N2'] : [])], `Phân tử chứa carbon và hydrogen nên cháy hết thì tạo CO2 và hơi nước${/N/.test(h.ct) ? ', còn nitrogen thoát ra dạng N2' : ''}. Thiếu oxygen thì sinh ra khí CO rất độc và muội than.`, { kieu: 'chay', dieuKien: [TE], lua, luuY: h.the === 'k' && h.nhom === 'hidrocacbon' ? 'Trộn sẵn khí này với không khí rồi châm lửa thì nổ mạnh. Ngửi thấy mùi gas thì mở cửa, khóa van, không bật công tắc điện.' : h.nhom === 'ancol' && h.the === 'l' ? 'Không rót thêm cồn khi lửa còn cháy, vì lửa cồn khó thấy và dễ bùng lên.' : undefined, hienTuong: `${ta}. Thành bình mờ đi vì hơi nước, cho nước vôi trong vào thì vẩn đục vì có CO2.` }), 'Trộn với oxygen ở nhiệt độ thường thì chưa cháy. Cần mồi lửa, hãy chọn Đun nóng.')
}

// ---- Đun riêng một chất ----
function dunRieng(h: Chat): KetQua {
  const TH = 'Khi có xúc tác, nhiệt độ và áp suất thích hợp, liên kết đôi của hàng nghìn phân tử mở ra và nối với nhau thành chuỗi rất dài.'
  const poly: Record<string, string> = { C2H4: '(C2H4)n', C3H6: '(C3H6)n', C8H8: '(C8H8)n' }
  if (poly[h.id]) return co(p([h.id], [poly[h.id]], TH, { kieu: 'trung-hop', dieuKien: ['xúc tác', TE, 'áp suất cao'], hienTuong: 'Tạo thành chất dẻo rắn, màu trắng.' }))
  if (h.id === 'CH4') return co(p(['CH4'], ['C2H2', 'H2'], 'Ở nhiệt độ rất cao, methane bị phân tách và ghép lại thành acetylene. Phải làm lạnh thật nhanh để acetylene không bị phân hủy tiếp.', { kieu: 'phan-huy', dieuKien: ['1500 °C', 'làm lạnh nhanh'], hienTuong: 'Không thấy đổi màu. Thể tích khí tăng gấp đôi.' }))
  if (h.id === 'C4H10') return co(p(['C4H10'], ['CH4', 'C3H6'], 'Ở nhiệt độ cao, mạch carbon bị bẻ gãy (cracking). Đây là một hướng; butane còn có thể tách thành C2H4 và C2H6.', { kieu: 'phan-huy', dieuKien: ['xúc tác', TE], hienTuong: 'Khí thu được làm mất màu nước bromine vì có alkene.' }))
  if (h.id === 'C2H6' || h.id === 'C3H8') return co(p([h.id], h.id === 'C2H6' ? ['C2H4', 'H2'] : ['CH4', 'C2H4'], h.id === 'C2H6' ? 'Ở nhiệt độ cao, hai nguyên tử H tách ra tạo liên kết đôi. Công nghiệp sản xuất ethylene theo cách này.' : 'Ở nhiệt độ cao, mạch carbon bị bẻ gãy (cracking). Đây là một hướng; propane còn có thể tách H2 thành propylene.', { kieu: 'phan-huy', dieuKien: ['xúc tác', TE], hienTuong: 'Khí thu được làm mất màu nước bromine vì có alkene.' }))
  if (['saccharose', 'glucose', 'fructose', 'maltose', 'tinh-bot', 'cellulose'].includes(h.id)) return co(p([h.the === 'dd' ? `${h.id}:r` : h.id], ['C', 'H2O:k'], 'Đun khan ở nhiệt độ cao thì chất này mất nước dần, cuối cùng còn lại than. Trước đó đường nóng chảy và hóa caramel màu nâu.', { kieu: 'phan-huy', dieuKien: ['t° cao'], hienTuong: 'Chất rắn trắng chuyển vàng, nâu rồi đen, có hơi nước và mùi khét.' }))
  if (h.id === 'protein') return co(p(['protein'], ['protein-dong'], DONG_TU, { soDo: true, kieu: 'phan-huy', dieuKien: [TE], hienTuong: 'Lòng trắng trứng đông lại thành khối màu trắng đục.' }))
  if (h.the === 'l' || h.id === 'C6H5OH' || h.id === 'C17H35COOH' || h.id === '(C17H35COO)3C3H5') return khong(`Đun nhẹ thì ${h.ten} chỉ ${h.the === 'l' ? 'nóng lên rồi bay hơi' : 'nóng chảy'}, đó là biến đổi vật lí. Đun quá nóng thì nó phân hủy thành nhiều chất, chương trình phổ thông không xét.`)
  return chua('App chưa có dữ liệu chắc chắn về việc đun riêng chất này.')
}

// ---- Với nước ----
function voiNuoc(h: Chat, dun: boolean): KetQua {
  if (h.nhom === 'hidrocacbon' || h.nhom === 'dan-xuat') return khong(`${ten(h)} không phân cực hoặc phân cực rất yếu nên không tan trong nước.${h.the === 'l' ? (h.nhom === 'dan-xuat' ? ' Nó nặng hơn nước nên nằm ở lớp dưới.' : ' Nó nhẹ hơn nước nên nổi thành lớp ở trên.') : ''}`)
  if (h.id === 'tinh-bot') return khong(dun ? 'Trong nước nóng, hạt tinh bột hút nước phồng lên thành hồ tinh bột. Đây là biến đổi vật lí. Muốn thủy phân thành glucose thì chọn HCl hoặc H2SO4 loãng.' : 'Tinh bột không tan trong nước lạnh, khuấy lên thì vẩn đục rồi lắng xuống.')
  if (h.id === 'cellulose') return khong('Cellulose không tan trong nước, kể cả nước nóng. Nhờ vậy vải bông giặt được.')
  if (h.id === 'protein') return dun ? co(p(['protein', 'H2O'], ['protein-dong'], DONG_TU, { soDo: true, kieu: 'phan-huy', dieuKien: [TE], hienTuong: 'Lòng trắng trứng đông lại thành các mảng trắng nổi trong nước.' })) : khong('Lòng trắng trứng phân tán trong nước tạo dung dịch keo, không tạo chất mới.')
  if (h.id === 'C6H5OH') return khong(dun ? 'Trong nước nóng phenol tan tốt hơn nhiều. Để nguội thì nó tách ra, dung dịch vẩn đục.' : 'Phenol tan ít trong nước lạnh. Dung dịch có tính acid rất yếu, không làm đổi màu quỳ tím.')
  if (h.id === 'C6H5NH2') return khong('Aniline ít tan, tạo các giọt dầu trong nước. Nó là base rất yếu nên không làm đổi màu quỳ tím.')
  if (h.id === 'CH3NH2' || h.id === 'C2H5NH2') return khong(`${ten(h)} tan nhiều trong nước. Một phần nhỏ nhận H⁺ của nước, tạo ion OH⁻ nên dung dịch làm quỳ tím hóa xanh, giống ammonia.`)
  if (h.id === 'CH3COOH' || h.id === 'HCOOH') return khong(`${ten(h)} tan vô hạn trong nước. Chỉ một phần nhỏ phân tử nhường H⁺ nên nó là acid yếu, làm quỳ tím hóa đỏ.`)
  if (h.id === 'CH3COOCH3') return khong('Methyl acetate tan được một phần trong nước, phần còn lại nổi thành lớp ở trên. Muốn cắt nó ra phải đun với acid loãng hoặc kiềm.')
  if (h.id === 'C17H35COOH' || h.nhom === 'este') return khong(`${ten(h)} không tan trong nước và nổi lên trên.${h.nhom === 'este' ? ' Muốn cắt nó ra phải đun với acid loãng hoặc kiềm.' : ''}`)
  if (h.id === 'C17H35COONa') return khong('Xà phòng tan tạo nhiều bọt. Một đầu phân tử bám dầu mỡ, đầu kia bám nước nên kéo được vết bẩn ra khỏi vải.')
  return khong(`${ten(h)} tan trong nước. Đây là sự hòa tan, không tạo chất mới.`)
}

// ---- Quy tắc chung theo nhóm chức ----
const MANH = ['F2', 'Cl2', 'Br2', 'O3', 'H2O2', 'HNO3', 'HNO3-dac', 'H2SO4-dac', 'CrO3', 'KMnO4', 'K2Cr2O7', '(NH4)2Cr2O7', 'N2O5', 'SO3', 'NO2', 'P2O5', 'NaClO', 'KClO3', 'CaOCl2', 'Li', 'Na', 'K', 'Ca', 'Ba', 'CaC2', 'Al4C3', 'men-ruou', 'men-giam']
const TRO_MUOI = ['Na', 'K', 'Ca', 'Ba', 'Mg', 'NH4']
function chung(h: Chat, x: Chat, dun: boolean): KetQua {
  const t = ten(h), nhom = h.nhom!, hcBen = ['CH4', 'C2H6', 'C3H8', 'C4H10', 'C6H6', 'C6H5CH3'].includes(h.id)
  if (x.id === 'N2') return khong('Khí nitrogen gần như trơ, không tác dụng với chất hữu cơ này.')
  if (dun && h.id === 'C6H5CH3' && ['K2Cr2O7', 'H2O2', 'NaClO'].includes(x.id)) return chua()
  if (hcBen && ['KMnO4', 'K2Cr2O7', 'K2CrO4', 'H2O2', 'NaClO'].includes(x.id)) return khong(`${t} không có liên kết đôi kiểu ethylene nên không bị ${chiSoDuoi(x.ct)} trong dung dịch oxi hóa, dung dịch giữ nguyên màu.`)
  if (['CH4', 'C2H6', 'C3H8', 'C4H10'].includes(h.id) && ['Na', 'K', 'Li', 'Ca', 'Ba'].includes(x.id)) return khong(`${t} chỉ có liên kết C–C và C–H, nguyên tử H không linh động nên kim loại không thế được.`)
  if (hcBen && ['HNO3', 'I2'].includes(x.id) && !dun) return khong(x.id === 'I2' ? `Iodine tan được trong một số hydrocarbon nhưng không phản ứng ở điều kiện này.` : `${t} không tan và không tác dụng với HNO3 loãng ở nhiệt độ thường.`)
  if (x.id === TOLLENS) {
    if (nhom === 'hidrocacbon' || nhom === 'ancol' || ['CH3COCH3', 'tinh-bot', 'cellulose', '(C17H35COO)3C3H5', '(C17H33COO)3C3H5', 'CH3COOC2H5', 'CH3COOCH3'].includes(h.id)) return khong(`${t} không có nhóm –CHO nên không khử được ion bạc, không có lớp gương.`)
    return chua()
  }
  if (h.id === 'protein' && (x.loai === 'base' || x.loai === 'acid') && x.the === 'dd') return chua('Acid và kiềm mạnh làm protein đông tụ hoặc bị cắt nhỏ tùy nồng độ và nhiệt độ. App chưa kết luận cho cặp này.')
  if (MANH.includes(x.id) || (h.id === 'C2H2' && (['Cu', 'Ag', 'Hg', 'Ag2O'].includes(x.id) || ['Cu', 'Ag'].includes(x.cation ?? '')))) return chua()
  // Magnesium tan được trong methanol; dung dịch phenolate có tính kiềm nên ăn mòn nhôm, kẽm
  if ((x.id === 'Mg' && h.id === 'CH3OH') || (h.id === 'C6H5ONa' && (['Al', 'Zn', 'Mg'].includes(x.id) || ['Mg', 'NH4'].includes(x.cation ?? '')))) return chua()
  // methylamine, ethylamine là base mạnh hơn ammonia: đẩy được NH₃, làm kết tủa ion Mg²⁺ và hòa tan muối bạc
  if (['CH3NH2', 'C2H5NH2'].includes(h.id) && ['Mg', 'NH4', 'Ag', 'Cu', 'Zn'].includes(x.cation ?? '')) return chua()
  if (h.id === 'C17H35COONa' && x.id === 'NaCl') return khong('Không tạo chất mới. Nếu nước muối đủ đậm đặc thì xà phòng bị đẩy ra khỏi dung dịch và nổi lên, người ta dùng cách này để tách xà phòng khi nấu.')
  if ((h.id === 'C17H35COONa' && x.cation === 'NH4') || (h.id === 'protein' && x.cation === 'Ba')) return chua()
  if (x.id === 'Cu(OH)2' && !dun && (nhom === 'ancol' || nhom === 'hidrocacbon' || nhom === 'este' || h.id === 'CH3COCH3')) return khong(nhom === 'ancol' && h.id !== 'C6H5OH' ? `${t} chỉ có một nhóm –OH nên không giữ được ion đồng(II), kết tủa xanh lam vẫn còn nguyên. Glycerol thì hòa tan được.` : `${t} không có nhiều nhóm –OH cạnh nhau nên không hòa tan được Cu(OH)2.`)
  if (x.loai === 'kim-loai' && nhom !== 'axit' && (!dun || nhom === 'hidrocacbon')) return nhom === 'dan-xuat' || h.id === 'glycine' || h.id === 'alanine' ? chua() : khong(`${ten(x)} không tác dụng với ${h.ten}.${nhom === 'ancol' ? ' Chỉ kim loại rất mạnh như Na, K mới thế được H của nhóm –OH.' : ''}`)
  if (x.loai === 'base' && x.the !== 'r') {
    if (nhom === 'hidrocacbon') return khong(`${t} không có tính acid nên không tác dụng với base.`)
    if (nhom === 'ancol' && h.id !== 'C6H5OH') return khong('Nhóm –OH của alcohol có tính acid quá yếu, cỡ như nước, nên coi như không tác dụng với dung dịch kiềm.')
    if (nhom === 'gluxit' && !dun && !['glucose', 'fructose', 'maltose'].includes(h.id)) return khong(`${t} không tác dụng với dung dịch kiềm ở nhiệt độ thường.`)
    if (['CH3NH2', 'C2H5NH2', 'C6H5NH2'].includes(h.id)) return khong('Amine có tính base nên không tác dụng với base.')
    return chua()
  }
  if (x.loai === 'acid') {
    if (!dun && x.id !== 'HI' && ((nhom === 'ancol' && h.id !== 'C6H5OH') || h.id === 'CH3COCH3')) return khong(`${t} chỉ tan trong dung dịch acid loãng, chưa phản ứng ở nhiệt độ thường.`)
    if (h.id === 'C6H5OH' && !dun) return khong('Phenol có tính acid yếu nên không tác dụng với acid loãng.')
    if (nhom === 'hidrocacbon' && hcBen) return khong(`${t} không tan và không tác dụng với dung dịch acid.`)
    return chua()
  }
  if (x.loai === 'muoi' && x.cation && TRO_MUOI.includes(x.cation) && ['Cl', 'Br', 'NO3', 'SO4'].includes(x.anion!) && !dun) return khong(`${t} không tạo kết tủa, khí hay chất mới với muối này.`)
  if (nhom === 'hidrocacbon' && !dun && (x.loai === 'muoi' || x.loai === 'base' || x.loai.startsWith('oxide'))) return khong(`${t} không phân cực và không phân li thành ion nên không tác dụng với chất này ở nhiệt độ thường.`)
  if (!dun && x.the === 'r' && nhom !== 'axit' && nhom !== 'amin' && nhom !== 'dan-xuat' && nhom !== 'muoi' && (x.loai.startsWith('oxide') || x.loai === 'base' || (x.loai === 'phi-kim' && x.id !== 'I2')) && !['Li2O', 'Na2O', 'K2O', 'CaO', 'BaO', 'Ag2O'].includes(x.id)) return khong(`Ở nhiệt độ thường, chất rắn này không tan và không tác dụng với ${h.ten}.`)
  // chất trung tính, không phân li thành ion: trộn nguội với muối hoặc acid loãng thì không có gì để trao đổi
  const trungTinh = (nhom === 'ancol' && h.id !== 'C6H5OH') || nhom === 'gluxit' || nhom === 'este' || h.id === 'CH3COCH3'
  if (!dun && trungTinh && x.loai === 'muoi' && x.cation) return khong(`${t} không phân li thành ion nên không trao đổi ion với ${chiSoDuoi(x.ct)}.`)
  if (!dun && x.loai === 'muoi' && x.the === 'r' && nhom !== 'axit') return khong(`${chiSoDuoi(x.ct)} không tan trong nước và không tác dụng với ${h.ten} ở nhiệt độ thường.`)
  if (!dun && nhom === 'muoi' && x.loai === 'kim-loai') return khong(`${ten(x)} không đẩy được sodium ra khỏi muối vì đứng sau sodium trong dãy hoạt động.`)
  if (!dun && nhom === 'muoi' && x.loai === 'base' && ['Na', 'K', 'Ca', 'Ba'].includes(x.cation ?? '')) return h.id === 'C17H35COONa' && ['Ca', 'Ba'].includes(x.cation!) ? chua() : khong('Trộn hai dung dịch này không tạo ra chất kết tủa, chất khí hay nước nên không có phản ứng.')
  if (!dun && x.the === 'k' && ['H2', 'CO', 'NO'].includes(x.id)) return khong(`Ở nhiệt độ thường, khí ${x.ten} không tác dụng với ${h.ten}.`)
  if (!dun && x.id === 'CO2' && (nhom === 'hidrocacbon' || nhom === 'ancol' || nhom === 'gluxit' || nhom === 'este' || h.id === 'CH3COONa')) return khong(h.id === 'CH3COONa' ? 'H2CO3 là acid yếu hơn acetic acid nên không đẩy được nó ra khỏi muối.' : `CO2 không tác dụng với ${h.ten} ở điều kiện thường.`)
  return chua()
}
function haiHuuCo(a: Chat, b: Chat, dun: boolean): KetQua {
  const n = [a.nhom!, b.nhom!], lanh = ['hidrocacbon', 'ancol', 'este', 'gluxit', 'dan-xuat']
  if (!dun && n.every((x) => lanh.includes(x)) && a.id !== 'C6H5OH' && b.id !== 'C6H5OH') return khong('Hai chất hữu cơ này chỉ trộn lẫn hoặc hòa tan vào nhau ở nhiệt độ thường, không tạo chất mới.')
  if (n.every((x) => x === 'axit')) return khong('Hai acid cùng nhường H⁺ nên không tác dụng với nhau.')
  return chua()
}

/** Kết quả khi có ít nhất một chất hữu cơ; trả về undefined khi cả hai đều là chất vô cơ. */
export function traHuuCo(a: Chat, b: Chat | null, dun: boolean): KetQua | undefined {
  const hc = (c: Chat) => c.loai === 'huu-co'
  if (!b) return hc(a) ? dunRieng(a) : a.id.startsWith('men-') ? chua('Đun nóng làm men chết nên không lên men được nữa.') : undefined
  if (!hc(a) && !hc(b)) return [a, b].some((c) => c.id.startsWith('men-')) ? chua('Men chỉ dùng cho phản ứng lên men: men rượu với glucose, men giấm với ethanol.') : undefined
  const rieng = bang.get(khoa(a.id, b.id))
  if (rieng) return rieng(dun)
  if (hc(a) && hc(b)) return haiHuuCo(...([a, b].sort((x, y) => (x.id < y.id ? -1 : 1)) as [Chat, Chat]), dun)
  const [h, x] = hc(a) ? [a, b] : [b, a]
  if (x.id === 'O2') return chay(h, dun)
  if (x.id === 'H2O') return voiNuoc(h, dun)
  return (GOC_AXIT[h.id] && axit(h, x, dun)) || chung(h, x, dun)
}
