/* =====================================================================
   Authorization Form — native/ этап 1
   Чистый JS без сборщиков и библиотек
   ===================================================================== */

/* --- Константы: захардкоженная верная пара --- */
const VALID_EMAIL = "admin@test.com";
const VALID_PASSWORD = "Admin123";
const STORAGE_LOGIN_KEY = "auth_login";
const STORAGE_REMEMBER_KEY = "auth_remember";

/* --- Ссылки на DOM-элементы --- */
const logo = document.getElementById("logo");
const form = document.getElementById("login-form");
const loginInput = document.getElementById("login");
const passwordInput = document.getElementById("password");
const rememberCheckbox = document.getElementById("remember");
const submitBtn = document.getElementById("submit-btn");
const btnText = document.querySelector(".btn-text");
const spinner = document.querySelector(".spinner");
const formMessage = document.getElementById("form-message");
const loginError = document.getElementById("login-error");
const passwordError = document.getElementById("password-error");
const passwordHint = document.getElementById("password-hint");
const togglePasswordBtn = document.getElementById("toggle-password");
const googleBtn = document.getElementById("btn-google");
const appleBtn = document.getElementById("btn-apple");
const confettiEl = document.getElementById("confetti");
const toastContainer = document.getElementById("toast-container");

/* --- Именованная функция: валидация email/телефона --- */
function validateLogin(value) {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return null;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^\+?\d[\d\s()-]{8,14}\d$/;
  if (!emailRegex.test(trimmed) && !phoneRegex.test(trimmed)) {
    return "Введите корректный email (с @ и доменом) или номер телефона";
  }
  return null;
}

/* --- Именованная функция: валидация пароля + динамическая подсказка --- */
function validatePassword(value) {
  if (value.length === 0) {
    return null;
  }
  let issues = [];
  if (value.length < 6) {
    issues.push(`Минимум 6 символов (осталось ещё ${6 - value.length})`);
  }
  if (!/[A-Za-z]/.test(value)) {
    issues.push("Добавьте хотя бы одну букву");
  }
  if (!/\d/.test(value)) {
    issues.push("Добавьте хотя бы одну цифру");
  }
  return issues.length > 0 ? issues.join(". ") : null;
}

/* --- Именованная функция: показать ошибку под полем --- */
function showFieldError(inputId, errorElement, message) {
  const input = document.getElementById(inputId);
  if (!input || !errorElement) return;
  input.setAttribute("aria-invalid", "true");
  input.classList.add("is-invalid", "shake");
  input.classList.remove("is-valid");
  errorElement.textContent = message;
}

/* --- Именованная функция: убрать ошибку и пометить валидным --- */
function clearFieldError(inputId, errorElement) {
  const input = document.getElementById(inputId);
  if (!input || !errorElement) return;
  input.setAttribute("aria-invalid", "false");
  input.classList.remove("is-invalid", "shake");
  input.classList.add("is-valid");
  errorElement.textContent = "";
}

/* --- Именованная функция: показать toast-уведомление --- */
function showToast(message, type) {
  if (!toastContainer) return;
  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.setAttribute("role", "alert");
  toast.setAttribute("aria-live", "polite");

  const icon = document.createElement("div");
  icon.className = "toast-icon";
  if (type === "error") {
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>';
  } else if (type === "success") {
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
  } else {
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v4m0-4h.01"/></svg>';
  }

  const msg = document.createElement("div");
  msg.className = "toast-message";
  msg.textContent = message;

  toast.appendChild(icon);
  toast.appendChild(msg);
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "toastOut 0.3s ease forwards";
    setTimeout(() => toast.remove(), 300);
  }, 2700);
}

/* --- Именованная функция: показать подсказку пароля --- */
function showPasswordHint(value) {
  if (value.length === 0) {
    passwordHint.textContent = "Минимум 6 символов, хотя бы одна буква и одна цифра";
    passwordHint.className = "password-hint password-hint--empty";
    return;
  }
  let issues = [];
  if (value.length < 6) {
    issues.push(`Минимум 6 символов (осталось ещё ${6 - value.length})`);
  }
  if (!/[A-Za-z]/.test(value)) {
    issues.push("Добавьте хотя бы одну букву");
  }
  if (!/\d/.test(value)) {
    issues.push("Добавьте хотя бы одну цифру");
  }
  if (issues.length > 0) {
    passwordHint.textContent = issues.join(". ");
    passwordHint.className = "password-hint password-hint--partial";
  } else {
    passwordHint.textContent = "Пароль надёжный";
    passwordHint.className = "password-hint password-hint--valid";
  }
}

/* --- Именованная функция: глобальное сообщение (тост + плашка внутри формы) --- */
function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = "form-message";
  if (type === "success") {
    formMessage.classList.add("form-message--success");
  } else if (type === "error") {
    formMessage.classList.add("form-message--error");
  }
  formMessage.style.display = "block";
  showToast(message, type);
}

/* --- Именованная функция: скрыть сообщение --- */
function hideFormMessage() {
  formMessage.style.display = "none";
  formMessage.textContent = "";
  formMessage.className = "form-message";
}

/* --- Стрелочная функция: переключить видимость пароля --- */
const togglePasswordVisibility = () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.setAttribute("aria-pressed", String(!isPassword));
  togglePasswordBtn.textContent = isPassword ? "Hide" : "Show";
};

togglePasswordBtn.addEventListener("click", togglePasswordVisibility);

/* --- Обработчики ввода email: только визуальная подсветка, без ошибок --- */
loginInput.addEventListener("input", () => {
  hideFormMessage();
  const value = loginInput.value.trim();
  const error = validateLogin(value);
  if (value.length === 0) {
    loginInput.classList.remove("is-valid", "is-invalid");
    loginError.textContent = "";
    loginInput.setAttribute("aria-invalid", "false");
    return;
  }
  if (error === null) {
    clearFieldError("login", loginError);
  } else {
    loginInput.classList.remove("is-valid");
    loginError.textContent = "";
    loginInput.setAttribute("aria-invalid", "false");
  }
});

/* --- blur на email: показать ошибку если невалидно --- */
loginInput.addEventListener("blur", () => {
  const value = loginInput.value.trim();
  if (value.length === 0) {
    loginInput.classList.remove("is-valid", "is-invalid");
    loginError.textContent = "";
    loginInput.setAttribute("aria-invalid", "false");
    return;
  }
  const error = validateLogin(value);
  if (error === null) {
    clearFieldError("login", loginError);
  } else {
    showFieldError("login", loginError, error);
  }
});

/* --- Обработчики ввода пароля: подсказка + ошибки --- */
passwordInput.addEventListener("input", () => {
  hideFormMessage();
  const value = passwordInput.value;
  showPasswordHint(value);
  const error = validatePassword(value);
  if (error) {
    showFieldError("password", passwordError, error);
  } else {
    passwordError.textContent = "";
    passwordInput.setAttribute("aria-invalid", "false");
    passwordInput.classList.remove("shake");
    if (value.length > 0) {
      passwordInput.classList.add("is-valid");
      passwordInput.classList.remove("is-invalid");
    }
  }
});

/* --- blur на пароль: finalizar статус --- */
passwordInput.addEventListener("blur", () => {
  const value = passwordInput.value;
  if (value.length === 0) {
    passwordInput.classList.remove("is-valid", "is-invalid");
    passwordError.textContent = "";
    passwordInput.setAttribute("aria-invalid", "false");
    return;
  }
  const error = validatePassword(value);
  if (error === null) {
    clearFieldError("password", passwordError);
  } else {
    showFieldError("password", passwordError, error);
  }
});

/* --- Обработчик отправки формы: кнопка всегда активна, при клике валидируем --- */
form.addEventListener("submit", handleFormSubmit);

/* --- Именованная функция: обработка отправки --- */
async function handleFormSubmit(event) {
  event.preventDefault();
  hideFormMessage();

  const loginValue = loginInput.value.trim();
  const passwordValue = passwordInput.value;

  const loginErrorMsg = validateLogin(loginValue);
  const passwordErrorMsg = validatePassword(passwordValue);

  if (loginErrorMsg || passwordErrorMsg) {
    if (loginErrorMsg) showFieldError("login", loginError, loginErrorMsg);
    if (passwordErrorMsg) showFieldError("password", passwordError, passwordErrorMsg);
    return;
  }

  /* Состояние загрузки */
  setLoading(true);

  /* Имитация запроса к несуществующему API */
  await new Promise((resolve) => setTimeout(resolve, 1200));

  /* Проверка на захардкоженную верную пару */
  if (loginValue === VALID_EMAIL && passwordValue === VALID_PASSWORD) {
    /* Сохранение сессии: localStorage если галочка, иначе sessionStorage */
    const storage = rememberCheckbox.checked ? localStorage : sessionStorage;
    storage.setItem(STORAGE_LOGIN_KEY, loginValue);
    localStorage.setItem(STORAGE_REMEMBER_KEY, rememberCheckbox.checked);

    showFormMessage("Вход выполнен успешно", "success");
    runConfetti();

    setTimeout(() => {
      form.reset();
      hideFormMessage();
      btnText.textContent = "Sign in";
      spinner.style.opacity = "0";
      loginInput.classList.remove("is-valid", "is-invalid");
      passwordInput.classList.remove("is-valid", "is-invalid");
      passwordHint.textContent = "Минимум 6 символов, хотя бы одна буква и одна цифра";
      passwordHint.className = "password-hint password-hint--empty";
    }, 2000);
  } else {
    showFormMessage("Неверный email/телефон или пароль", "error");
    passwordInput.classList.add("shake");
    passwordInput.focus();
  }

  setLoading(false);
}

/* --- Именованная функция: состояние загрузки (спиннер/кнопка) --- */
function setLoading(isLoading) {
  if (isLoading) {
    submitBtn.disabled = true;
    btnText.textContent = "";
    spinner.style.opacity = "1";
  } else {
    btnText.textContent = "Sign in";
    spinner.style.opacity = "0";
    submitBtn.disabled = false;
  }
}

/* --- Именованная функция: конфетти при успешном входе --- */
function runConfetti() {
  confettiEl.style.display = "block";
  const canvas = document.createElement("canvas");
  confettiEl.appendChild(canvas);
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");
  const particles = [];
  const colors = ["#0a66c2", "#ffffff", "#ffd700", "#2e8540", "#d43838"];
  const particleCount = 120;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.5) * 14 - 5,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 100,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.4;
      p.life -= 2;
      if (p.life > 0) {
        active = true;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (active) {
      requestAnimationFrame(animate);
    } else {
      confettiEl.style.display = "none";
      confettiEl.removeChild(canvas);
    }
  }
  animate();
}

/* --- Сохранение данных при загрузке (форма чистая, без ошибок) --- */
function restoreSavedData() {
  const savedLogin = localStorage.getItem(STORAGE_LOGIN_KEY);
  const savedRemember = sessionStorage.getItem(STORAGE_REMEMBER_KEY) === "true";
  if (savedLogin) {
    loginInput.value = savedLogin;
    loginInput.classList.add("is-valid");
  }
  rememberCheckbox.checked = savedRemember;
  /* Не показываем ошибки при загрузке — форма чистая */
}

window.addEventListener("DOMContentLoaded", restoreSavedData);

/* --- Социальные кнопки (заглушки) --- */
googleBtn.addEventListener("click", () => {
  showFormMessage("Вход через Google скоро будет доступен", "error");
});

appleBtn.addEventListener("click", () => {
  showFormMessage("Вход через Apple скоро будет доступен", "error");
});

/* --- Пасхалка на логотип LinkedIn: preventDefault + тост + конфетти --- */
let logoClicks = 0;
logo.addEventListener("click", (event) => {
  event.preventDefault();
  logoClicks++;
  if (logoClicks >= 5) {
    logoClicks = 0;
    logo.style.filter = "hue-rotate(90deg)";
    setTimeout(() => {
      logo.style.filter = "";
    }, 1500);
    showFormMessage("Пасхалка: логотип оживил на миг!", "success");
    runConfetti();
  }
});