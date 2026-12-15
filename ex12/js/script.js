const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const hienThiNam = document.getElementById("hien-thi-nam");
const hienThiThang = document.getElementById("hien-thi-thang");
const hienThiNgay = document.getElementById("hien-thi-ngay");
const hienThiThu = document.getElementById("hien-thi-thu");
const loiChao = document.getElementById("loi-chao");

const boDinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function layLoiChaoTheoGio() {
  const gio = new Date().getHours();
  if (gio < 12) {
    return "Chào buổi sáng!";
  }
  if (gio <= 17) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function capNhatLoiChao() {
  loiChao.textContent = layLoiChaoTheoGio();
}

function dinhDangThuTiengViet(dateObj) {
  const tenThu = boDinhDangThu.format(dateObj);
  return tenThu.charAt(0).toUpperCase() + tenThu.slice(1);
}

function inLich(ngay, thang, nam) {
  const dateObj = new Date(nam, thang - 1, ngay);

  if (
    dateObj.getFullYear() !== nam ||
    dateObj.getMonth() !== thang - 1 ||
    dateObj.getDate() !== ngay
  ) {
    alert("Ngày, tháng, năm không hợp lệ. Vui lòng kiểm tra lại!");
    return;
  }

  hienThiNam.textContent = String(nam);
  hienThiThang.textContent = `Tháng ${thang}`;
  hienThiNgay.textContent = String(ngay);
  hienThiThu.textContent = dinhDangThuTiengViet(dateObj);
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);

  inLich(ngay, thang, nam);
});

capNhatLoiChao();
inLich(Number(inputNgay.value), Number(inputThang.value), Number(inputNam.value));
