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
    tieuDe: `Năm 2027, tớ chúc cậu`,
    dong: [
      `Ăn ngon, ngủ đủ, ít phải thức khuya.`,
      `Muốn gì được nấy, thi đâu qua đó.`,
      `Cười nhiều hơn năm ngoái.`,
      `Còn lúc nào buồn thì cứ để tớ nghe.`,
      `Và năm nay tụi mình vẫn đi cùng nhau nhé.`,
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
