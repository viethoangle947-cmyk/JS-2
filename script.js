const danhSachMonAnTheoBuoi = {
  sang: ["Phở bò", "Bánh mì trứng", "Xôi mặn", "Bánh cuốn", "Hủ tiếu", "Bún riêu", "Cháo lòng", "Bánh bao"],
  trua: ["Cơm tấm sườn", "Cơm gà xối mỡ", "Bún chả", "Mì xào bò", "Cơm sườn bì chả", "Bún bò Huế"],
  chieu: ["Trà sữa", "Chè thái", "Bánh tráng trộn", "Nem chua rán", "Bánh flan", "Sữa chua nếp cẩm"],
  toi: ["Lẩu thái", "Cơm rang dưa bò", "Bún đậu mắm tôm", "Pizza", "Gà rán", "Mì cay", "Cháo đêm", "Phở gà"]
};
const cauHoiTheoBuoi = {
  sang: "Buổi sáng ăn gì?",
  trua: "Buổi trưa ăn gì?",
  chieu: "Buổi chiều ăn gì?",
  toi: "Buổi tối ăn gì?"
};
const nhanHienThiTheoBuoi = {
  sang: "Buổi sáng",
  trua: "Buổi trưa",
  chieu: "Buổi chiều",
  toi: "Buổi tối"
};
let buoiHienTai = "sang";
let monAnHienTai = "";
function taoSoNguyenNgauNhien(soNhoNhat, soLonNhat) {
  return Math.floor(Math.random() * (soLonNhat - soNhoNhat + 1)) + soNhoNhat;
}
function xacDinhBuoiTrongNgay(gioHienTai) {
  if (gioHienTai >= 6 && gioHienTai <= 11) {
    return "sang";
  }
  if (gioHienTai >= 12 && gioHienTai <= 13) {
    return "trua";
  }
  if (gioHienTai >= 14 && gioHienTai <= 17) {
    return "chieu";
  }
  return "toi";
}
function chonMonAnNgauNhien(danhSachMonAn, tenMonCanTranh) {
  if (danhSachMonAn.length === 1) {
    return danhSachMonAn[0];
  }
  let monDuocChon = tenMonCanTranh;
  while (monDuocChon === tenMonCanTranh) {
    let viTriNgauNhien = taoSoNguyenNgauNhien(0, danhSachMonAn.length - 1);
    monDuocChon = danhSachMonAn[viTriNgauNhien];
  }
  return monDuocChon;
}
function capNhatGiaoDien(buoi, tenMonAn, gioHienTai) {
  document.getElementById("nhan-buoi").textContent = nhanHienThiTheoBuoi[buoi];
  document.getElementById("cau-hoi").textContent = cauHoiTheoBuoi[buoi];
  document.getElementById("ten-mon-an").textContent = tenMonAn;
  document.getElementById("gio-hien-tai").textContent = "Bây giờ là " + gioHienTai + " giờ";
}
function hienThiGoiYBanDau() {
  const thoiGianHienTai = new Date();
  const gioHienTai = thoiGianHienTai.getHours();
  buoiHienTai = xacDinhBuoiTrongNgay(gioHienTai);
  const danhSachMonCuaBuoi = danhSachMonAnTheoBuoi[buoiHienTai];
  monAnHienTai = danhSachMonCuaBuoi[taoSoNguyenNgauNhien(0, danhSachMonCuaBuoi.length - 1)];
  capNhatGiaoDien(buoiHienTai, monAnHienTai, gioHienTai);
}
function xuLyKhiBamNutDoiMon() {
  const danhSachMonCuaBuoi = danhSachMonAnTheoBuoi[buoiHienTai];
  monAnHienTai = chonMonAnNgauNhien(danhSachMonCuaBuoi, monAnHienTai);

  document.getElementById("ten-mon-an").textContent = monAnHienTai;
}
hienThiGoiYBanDau();