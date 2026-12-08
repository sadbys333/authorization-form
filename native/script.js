/* =====================================================================
   Authorization Form — native/ этап 1
   Чистый JS без сборщиков и библиотек
   ===================================================================== */

/* --- Константы (захардкоженная верная пара) --- */
const VALID_EMAIL = "admin@test.com";
const VALID_PASSWORD = "123456";
const STORAGE_LOGIN_KEY = "auth_login";
const STORAGE_REMEMBER_KEY = "auth_remember";

/* --- Ссылки на DOM-элементы --- */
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
const togglePasswordBtn = document.getElementById("toggle-password");
const googleBtn = document.getElementById("btn-google");
const appleBtn = document.getElementById("btn-apple");

/* --- Именованная функция: валидация email/телефона --- */
function validateLogin(value) {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return "Введите email или номер телефона";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+?[\d\s\-()]{7,}$/;
  if (!emailRegex.test(trimmed) && !phoneRegex.test(trimmed)) {
    return "Введите корректный email или номер телефона";
  }
  return null;
}

/* --- Именованная функция: валидация пароля --- */
function validatePassword(value) {
  if (value.length === 0) {
    return "Введите пароль";
  }
  if (value.length < 6) {
    return "Пароль должен содержать не менее 6 символов";
  }
  return null;
}

/* --- Именованная функция: показать ошибку под полем --- */
function showFieldError(inputId, errorElement, message) {
  const input = document.getElementById(inputId);
  if (!input || !errorElement) return;
  input.setAttribute("aria-invalid", "true");
  input.classList.add("shake");
  errorElement.textContent = message;
  input.addEventListener("input", () => {
    input.classList.remove("shake");
    errorElement.textContent = "";
    input.setAttribute("aria-invalid", "false");
  }, { once: true });
}

/* --- Именованная функция: показать глобальное сообщение --- */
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

/* --- Именованная функция: скрыть глобальное сообщение --- */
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
  togglePasswordBtn.querySelector(".visually-hidden").textContent = isPassword
    ? "Скрыть пароль"
    : "Показать пароль";
};

/* --- Обработчик клика по кнопке Show/Hide --- */
togglePasswordBtn.addEventListener("click", togglePasswordVisibility);

/* --- Стрелочная функция: проверить готовность формы к отправке --- */
const checkFormReady = () => {
  const loginValid = validateLogin(loginInput.value) === null;
  const passwordValid = validatePassword(passwordInput.value) === null;
  submitBtn.disabled = !(loginValid && passwordValid);
};

/* --- Обработчики ввода (именованные функции) --- */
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
  checkFormReady();
});

passwordInput.addEventListener("input", () => {
  hideFormMessage();
  const error = validatePassword(passwordInput.value);
  if (error) {
    showFieldError("password", passwordError, error);
  } else {
    passwordError.textContent = "";
    passwordInput.setAttribute("aria-invalid", "false");
    passwordInput.classList.remove("shake");
  }
  checkFormReady();
});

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

  /* Имитация запроса к несуществующему API (задержка) */
  await new Promise((resolve) => setTimeout(resolve, 1200));

  /* Проверка на захардкоженную верную пару */
  if (loginValue === VALID_EMAIL && passwordValue === VALID_PASSWORD) {
    /* Сохранение сессии: localStorage если галочка, иначе sessionStorage */
    const storage = rememberCheckbox.checked ? localStorage : sessionStorage;
    storage.setItem(STORAGE_LOGIN_KEY, loginValue);
    localStorage.setItem(STORAGE_REMEMBER_KEY, rememberCheckbox.checked);

    showFormMessage("Вход выполнен успешно", "success");
    submitBtn.classList.add("submit-success");

    /* Сброс формы через 2 секунды */
    setTimeout(() => {
      form.reset();
      hideFormMessage();
      submitBtn.disabled = true;
      submitBtn.classList.remove("submit-success");
      btnText.textContent = "Sign in";
      spinner.style.opacity = "0";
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

/* --- Сохранение данных при загрузке страницы --- */
function restoreSavedData() {
  const savedLogin = localStorage.getItem(STORAGE_LOGIN_KEY);
  const savedRemember = sessionStorage.getItem(STORAGE_REMEMBER_KEY) === "true";
  if (savedLogin) {
    loginInput.value = savedLogin;
  }
  rememberCheckbox.checked = savedRemember;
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