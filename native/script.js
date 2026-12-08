/* =====================================================================
   Authorization Form — native/ этап 1
   Чистый JS без сборщиков и библиотек
   ===================================================================== */

/* --- Константы: захардкоженная верная пара --- */
const VALID_EMAIL = "admin@test.com";
const VALID_PASSWORD = "123456";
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

/* --- Именованная функция: ошибка под полем --- */
function showFieldError(inputId, errorElement, message) {
  const input = document.getElementById(inputId);
  if (!input || !errorElement) return;
  input.setAttribute("aria-invalid", "true");
  input.classList.add("shake");
  errorElement.textContent = message;
  input.addEventListener(
    "input",
    () => {
      input.classList.remove("shake");
      errorElement.textContent = "";
      input.setAttribute("aria-invalid", "false");
    },
    { once: true }
  );
}

/* --- Именованная функция: глобальное сообщение (тост) --- */
function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = "form-message";
  if (type === "success") {
    formMessage.classList.add("form-message--success");
  } else if (type === "error") {
    formMessage.classList.add("form-message--error");
  }
  formMessage.style.display = "block";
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

/* --- Стрелочная функция: проверить готовность формы --- */
const checkFormReady = () => {
  const loginValid = validateLogin(loginInput.value) === null;
  const passwordValid = validatePassword(passwordInput.value) === null;
  submitBtn.disabled = !(loginValid && passwordValid);
};

/* --- Обработчики ввода (без ошибок при загрузке) --- */
loginInput.addEventListener("input", () => {
  hideFormMessage();
  const error = validateLogin(loginInput.value);
  if (error) {
    showFieldError("login", loginError, error);
  } else {
    loginError.textContent = "";
    loginInput.setAttribute("aria-invalid", "false");
    loginInput.classList.remove("shake");
  }
/* --- Обработчик отправки формы --- */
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
      submitBtn.disabled = true;
      btnText.textContent = "Sign in";
      spinner.style.opacity = "0";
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
    checkFormReady();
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
  }
  rememberCheckbox.checked = savedRemember;
  /* Не показываем ошибки при загрузке — форма чистая */
  checkFormReady();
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
  checkFormReady();
});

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
  }
  checkFormReady();
});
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