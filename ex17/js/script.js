const form = document.getElementById("registerForm");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const tbTong = document.getElementById("tb-tong");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setStatus(input, message) {
  const tb = document.getElementById(`tb-${input.id}`);
  if (message) {
    input.classList.add("loi");
    input.classList.remove("ok");
    tb.classList.add("loi");
    tb.classList.remove("ok");
    tb.textContent = `✗ ${message}`;
    return false;
  }

  input.classList.remove("loi");
  input.classList.add("ok");
  tb.classList.remove("loi");
  tb.classList.add("ok");
  tb.textContent = "✓ Hợp lệ";
  return true;
}

function validateFullname() {
  const value = fullnameInput.value.trim();
  if (!value) {
    return setStatus(fullnameInput, "Họ và tên không được để trống");
  }
  if (value.length < 2) {
    return setStatus(fullnameInput, "Họ và tên phải có ít nhất 2 ký tự");
  }
  return setStatus(fullnameInput, "");
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    return setStatus(emailInput, "Email không được để trống");
  }
  if (!value.includes("@")) {
    return setStatus(emailInput, "Email không hợp lệ (thiếu ký tự @)");
  }
  if (!emailRegex.test(value)) {
    return setStatus(emailInput, "Email không hợp lệ (thiếu tên miền)");
  }
  return setStatus(emailInput, "");
}

function validatePassword() {
  const value = passwordInput.value;
  if (!value) {
    return setStatus(passwordInput, "Mật khẩu không được để trống");
  }
  if (value.length < 6) {
    return setStatus(passwordInput, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return setStatus(passwordInput, "");
}

function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  if (!value) {
    return setStatus(confirmPasswordInput, "Vui lòng xác nhận mật khẩu");
  }
  if (value !== passwordInput.value) {
    return setStatus(confirmPasswordInput, "Mật khẩu xác nhận không khớp");
  }
  return setStatus(confirmPasswordInput, "");
}

fullnameInput.addEventListener("input", validateFullname);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", () => {
  validatePassword();
  if (confirmPasswordInput.value.length > 0) {
    validateConfirmPassword();
  }
});
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isFullnameValid = validateFullname();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();

  if (isFullnameValid && isEmailValid && isPasswordValid && isConfirmValid) {
    tbTong.textContent = "Đăng ký tài khoản thành công!";
    tbTong.classList.add("ok");
  } else {
    tbTong.textContent = "";
    tbTong.classList.remove("ok");
  }
});
