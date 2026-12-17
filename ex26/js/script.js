const frmClb = document.getElementById("frmClb");
const hopKetQua = document.getElementById("ketQua");

frmClb.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!frmClb.checkValidity()) {
    frmClb.reportValidity();
    return;
  }

  const hoTen = document.getElementById("hoTen").value.trim();
  const masv = document.getElementById("masv").value.trim();
  const lop = document.getElementById("lop").value;
  const kyNangDaChon = frmClb.querySelector('input[name="kn"]:checked');
  const kyNang = kyNangDaChon ? kyNangDaChon.value : "";

  hopKetQua.textContent =
    "Đăng ký thành công: " + hoTen + " (" + masv + " - " + lop + ") | Kỹ năng: " + kyNang;
  hopKetQua.classList.remove("d-none");
});

frmClb.addEventListener("reset", function () {
  hopKetQua.textContent = "";
  hopKetQua.classList.add("d-none");
});
