const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeText = document.getElementById("theme-text");

function applyTheme(theme) {
  htmlElement.setAttribute("data-theme", theme);
  if (theme === "dark") {
    themeIcon.textContent = "☀️";
    themeText.textContent = "Chế độ Sáng";
  } else {
    themeIcon.textContent = "🌙";
    themeText.textContent = "Chế độ Tối";
  }
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);
