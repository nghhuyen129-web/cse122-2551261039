const manHinhPhepTinh = document.getElementById("phep-tinh");
const manHinhKetQua = document.getElementById("ket-qua");
const cacNut = document.querySelectorAll(".ban-phim .nut");

let bieuThuc = "";
let vuaTinhXong = false;

function capNhatManHinh() {
  manHinhPhepTinh.textContent = bieuThuc === "" ? "0" : bieuThuc;
}

function xoaTatCa() {
  bieuThuc = "";
  vuaTinhXong = false;
  manHinhPhepTinh.textContent = "0";
  manHinhKetQua.textContent = "0";
}

function tinhBieuThucAnToan(chuoi) {
  // Chuẩn hóa ký tự toán học hiển thị sang toán tử JavaScript
  const chuanHoa = chuoi
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");

  // Chỉ cho phép các ký tự toán học hợp lệ, chặn tuyệt đối mã độc
  if (!/^[0-9+\-*/().\s]+$/.test(chuanHoa)) {
    throw new Error("Biểu thức không hợp lệ");
  }

  const ketQua = Function('"use strict"; return (' + chuanHoa + ')')();

  if (!Number.isFinite(ketQua)) {
    throw new Error("Lỗi chia cho 0");
  }

  // Làm tròn tránh sai số dấu phẩy động (ví dụ 0.1 + 0.2)
  return Number(ketQua.toFixed(10));
}

function xuLyBamNut(nut) {
  const hanhDong = nut.dataset.action;
  const giaTri = nut.dataset.value;

  if (hanhDong === "clear") {
    xoaTatCa();
    return;
  }

  if (hanhDong === "equal") {
    if (bieuThuc.trim() === "") return;
    try {
      const ketQua = tinhBieuThucAnToan(bieuThuc);
      manHinhKetQua.textContent = ketQua;
      vuaTinhXong = true;
    } catch (loi) {
      manHinhKetQua.textContent = "Lỗi";
      vuaTinhXong = true;
    }
    return;
  }

  // Nếu vừa bấm "=" xong: nhập số thì bắt đầu phép tính mới, nhập toán tử thì tính tiếp trên kết quả
  if (vuaTinhXong) {
    if (/^[0-9.(]$/.test(giaTri)) {
      bieuThuc = giaTri;
    } else if (manHinhKetQua.textContent !== "Lỗi") {
      bieuThuc = manHinhKetQua.textContent + giaTri;
    } else {
      bieuThuc = "";
    }
    vuaTinhXong = false;
    capNhatManHinh();
    return;
  }

  bieuThuc += giaTri;
  capNhatManHinh();
}

// Lắng nghe sự kiện bấm chuột trên các phím
cacNut.forEach(function (nut) {
  nut.addEventListener("click", function () {
    xuLyBamNut(nut);
  });
});

// Hỗ trợ gõ trực tiếp từ bàn phím vật lý
document.addEventListener("keydown", function (e) {
  const phim = e.key;
  if (/^[0-9.+\-*/()%]$/.test(phim)) {
    const quyDoi = phim === "*" ? "×" : phim === "/" ? "÷" : phim;
    if (vuaTinhXong) {
      bieuThuc = /^[0-9.(]$/.test(quyDoi)
        ? quyDoi
        : manHinhKetQua.textContent !== "Lỗi"
        ? manHinhKetQua.textContent + quyDoi
        : "";
      vuaTinhXong = false;
    } else {
      bieuThuc += quyDoi;
    }
    capNhatManHinh();
  } else if (phim === "Enter" || phim === "=") {
    e.preventDefault();
    document.querySelector('[data-action="equal"]').click();
  } else if (phim === "Escape" || phim.toLowerCase() === "c") {
    xoaTatCa();
  } else if (phim === "Backspace") {
    if (!vuaTinhXong) {
      bieuThuc = bieuThuc.slice(0, -1);
      capNhatManHinh();
    }
  }
});
