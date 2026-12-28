const form = document.getElementById("register-form");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const formStatus = document.getElementById("form-status");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(input, msgEl, isValid, message) {
  input.classList.remove("ok", "loi");
  msgEl.classList.remove("ok", "loi");
