function layTenAnhSo(chuSo) {
  return "images/0" + chuSo + ".gif";
}

function layLoiChao(gio) {
  if (gio >= 0 && gio < 12) {
    return "Chào buổi sáng";
  }
  if (gio >= 12 && gio < 17) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();
  const gioChuc = Math.floor(gio / 10);
  const gioDonVi = gio % 10;

  const phutChuc = Math.floor(phut / 10);
  const phutDonVi = phut % 10;

  const giayChuc = Math.floor(giay / 10);
  const giayDonVi = giay % 10;

  // Cập nhật đường dẫn ảnh tương ứng 00.gif ... 09.gif
  document.getElementById("gio-chuc").src = layTenAnhSo(gioChuc);
  document.getElementById("gio-don-vi").src = layTenAnhSo(gioDonVi);

  document.getElementById("phut-chuc").src = layTenAnhSo(phutChuc);
  document.getElementById("phut-don-vi").src = layTenAnhSo(phutDonVi);

  document.getElementById("giay-chuc").src = layTenAnhSo(giayChuc);
  document.getElementById("giay-don-vi").src = layTenAnhSo(giayDonVi);
  document.getElementById("loi-chao").textContent = layLoiChao(gio);
}
capNhat();
setInterval(capNhat, 1000);
