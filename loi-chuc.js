// ================================================================
//  THIỆP NĂM MỚI 2027 — CHỖ SỬA LỜI CHÚC
// ================================================================
//  Cách sửa:
//   - Chỉ sửa chữ nằm giữa hai dấu ` ... `  (dấu huyền ngược, phím cạnh số 1).
//   - Đừng xoá dấu ` và dấu phẩy , ở cuối mỗi dòng.
//   - Muốn thêm một câu: chép nguyên một dòng `...`, rồi sửa chữ bên trong.
//   - Muốn xuống dòng giữa câu: cứ bấm Enter bên trong hai dấu ` `.
//  Sửa xong: lưu file, bấm đúp cap-nhat.bat để đưa lên web.
//
//  Toàn bộ chữ bên dưới đang là LỜI TẠM, bạn thay bằng lời của bạn.
// ================================================================

const THIEP = {

  // ----- Phong bì ở màn đầu -----
  loiGui:    `Gửi cậu yêu`,
  nguoiNhan: `MiuMiu`,
  goiYMo:    `Chạm vào phong bì để mở`,

  // ----- Màn pháo hoa -----
  cauChuc:        `Chúc mừng năm mới`,
  truocGiaoThua:  `nữa là sang năm mới`,          // hiện dưới đồng hồ đếm ngược
  sauGiaoThua:    `Năm mới đến rồi đó cậu ơi`,     // hiện khi đã qua 0 giờ

  // ----- Trang 1: lời mở đầu -----
  loiMoDau: {
    tieuDe: `Gửi MiuMiu của tớ`,
    doan: [
      `Vậy là một năm mới rồi đóoooo, chúng mình lại đón cùng nhau thêm một cái Tết nữa hihi.`,
      `Cũng là cái Tết thứ 4 cùng với nhau rồi nhỉ.`,
      `Tuy có nhiều chuyện xảy ra trong năm nay, nhưng mà chúng mình cuối cùng vẫn ở bên nhau để đón Tết cùng nhau nèeeee.`,
    ],
  },

  // ----- Trang 2: lời chúc (hiện dần từng dòng) -----
  loiChuc: {
    tieuDe: `Happy new year em bé của tớoooo`,
    dong: [
      `Èmmmm hihi, năm này là một năm vui có, buồn có, hạnh phúc có, sóng gió có, một năm thật nhiều thứ nhỉ, nhiều quá nhiều luôn ýyy.`,
      `Thật sự mọi thứ cung bậc cảm xúc đều trải qua, cuối cùng tớ vẫn ở đây để viết lời chúc này cho cậu dù trải qua quá nhiều điều hihi.`,
      `Thật sự trong mọi khoảnh khắc của năm cũ này, cậu là một trong những rắc rối lớn nhất của tớ, nhưng mà cũng là niềm hạnh phúc, điều mà tớ luôn cố gắng tiến lên đi tiếp, là nơi mà tớ mệt mỏi tớ muốn tâm sự, khi tớ mất động lực cậu là cảm hứng.`,
      `Kiểu tớ vụng về lắm ý, cũng không biết cách quan tâm yêu thương một người thật nhiều, vô tâm ham chơi :(( nhưng mà cậu vẫn ở lại với tớ, ở bên tớ dù cho bao nhiêu thứ, vẫn cùng tớ cố gắng, vẫn yêu tớ.`,
      `Thật sự vừa viết vừa muốn khóc ý. Tớ yêu cậu rất nhiều và cảm ơn cậu yêu rất nhiều ý.`,
      `Năm 2026 này tưởng dài mà trôi qua nhanh quá, chớp mắt cái đã sang năm rồi. Một năm đáng nhớ hihi, một năm vuột mất cậu nhưng mà thật may khi tìm được lại thấy cậu yêu của tớ, một năm mà bản thân muốn cố gắng, muốn khác đi trước, muốn thay đổi, muốn yêu cậu thật nhiều.`,
      `Khóc nhiều lắm nhưng mà yêu nhiều lắm ý, thật sự cảm ơn và yêu cậu rất nhiều.`,
      `Cũng thật sự hơi sướt mướt dài dòng tí hihi. Chúc cậu năm 2027 này có thật nhiều sự can đảm, có thật nhiều tự tin để theo đuổi những điều cậu mong muốn, luôn luôn may mắn để gặp được những điều tốt đẹp.`,
      `Cậu hãy tự tin nhé, luôn làm chính mình, tớ sẽ luôn ở sau cổ vũ cậu nè. Tớ biết cô bé ấy luôn rất giỏi, luôn làm được mà.`,
      `Chúc cậu tiền tiêu không hết hihi, làm được mọi thứ cậu thích, mua những món đồ cậu muốn, đi đâu cũng gặp gỡ may mắn vui vẻ, và đặc biệt là yêu tớ thiệt nhiều hihi.`,
      `Thật vui vì trong những ngày kỉ niệm cuối cùng của năm cậu vẫn ở bên tớ. Mình lại cùng nhau đi thêm nhiều nơi, chụp thêm thật nhiều ảnh và ăn những món ngon với nhau nhé, để sau này khi nhìn lại toàn là những kỉ niệm, những kí ức hạnh phúc bên nhauu.`,
      `Hãy luôn mỉm cười vì cậu rất xinh đẹp khi cười.`,
      `Tớ yêu cậu nhiều lắmmmm`,
    ],
  },

  // ----- Trang 3: ba bao lì xì (mỗi bao một lời nhắn, thứ tự được xáo ngẫu nhiên) -----
  liXi: {
    tieuDe: `Lì xì đầu năm`,
    goiY:   `Chọn một bao đi cậu`,
    loiNhan: [
      `Phiếu một buổi trà sữa, tớ bao. Dùng lúc nào cũng được.`,
      `Phiếu một lần cậu giận mà tớ xin lỗi trước, khỏi cần biết ai sai.`,
      `Phiếu một buổi đi chơi. Cậu chọn chỗ, phần còn lại tớ lo.`,
    ],
  },

  // ----- Trang cuối: lời kết -----
  loiKet: {
    tieuDe: `Năm mới vui vẻ nha`,
    doan: [
      `Cảm ơn cậu vì đã ở cạnh tớ suốt năm qua.`,
      `Sang năm mình lại đón giao thừa cùng nhau nữa nhé.`,
    ],
    kyTen: `Thương cậu,
Tớ`,
  },

};
