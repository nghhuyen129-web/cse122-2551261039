
let danhSachCongViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
  { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
  { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
];

const formThemViec = document.getElementById("form-them-viec");
const oNhapViec = document.getElementById("o-nhap-viec");
const ulDanhSach = document.getElementById("danh-sach-viec");
const chanTrang = document.getElementById("chan-trang");

function capNhatBoDem() {
  const soViecChuaXong = danhSachCongViec.filter(function (viec) {
    return !viec.hoanThanh;
  }).length;

  chanTrang.textContent = "Còn " + soViecChuaXong + " việc chưa hoàn thành";
}

function hienThiDanhSach() {
  ulDanhSach.innerHTML = "";

  danhSachCongViec.forEach(function (viec) {
    const li = document.createElement("li");
    if (viec.hoanThanh) {
      li.classList.add("done");
    }

    const vungChon = document.createElement("div");
    vungChon.className = "vung-chon";
    vungChon.addEventListener("click", function () {
      doiTrangThai(viec.id);
    });

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    vungChon.appendChild(oKiem);
    vungChon.appendChild(tenViec);

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.addEventListener("click", function () {
      xoaCongViec(viec.id);
    });

    li.appendChild(vungChon);
    li.appendChild(nutXoa);
    ulDanhSach.appendChild(li);
  });

  capNhatBoDem();
}

function themCongViec(tenMoi) {
  const noiDungSach = tenMoi.trim();
  if (noiDungSach === "") return;

  danhSachCongViec.push({
    id: Date.now(),
    ten: noiDungSach,
    hoanThanh: false
  });

  hienThiDanhSach();
}

function doiTrangThai(id) {
  danhSachCongViec = danhSachCongViec.map(function (viec) {
    if (viec.id === id) {
      return {
        id: viec.id,
        ten: viec.ten,
        hoanThanh: !viec.hoanThanh
      };
    }
    return viec;
  });

  hienThiDanhSach();
}

function xoaCongViec(id) {
  danhSachCongViec = danhSachCongViec.filter(function (viec) {
    return viec.id !== id;
  });

  hienThiDanhSach();
}

formThemViec.addEventListener("submit", function (e) {
  e.preventDefault();
  themCongViec(oNhapViec.value);
  oNhapViec.value = "";
  oNhapViec.focus();
});

// Hiển thị danh sách ban đầu khi tải trang
hienThiDanhSach();
