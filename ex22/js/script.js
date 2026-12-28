const nutChuyenCheDo = document.getElementById("nut-chuyen-che-do");
const dongTrangThai = document.getElementById("dong-trang-thai");

function capNhatTrangThai() {
  const dangBatToi = document.body.classList.contains("toi");
  nutChuyenCheDo.setAttribute("aria-pressed", String(dangBatToi));
  dongTrangThai.textContent = dangBatToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

nutChuyenCheDo.addEventListener("click", () => {
  document.body.classList.toggle("toi");
  capNhatTrangThai();
});

capNhatTrangThai();
