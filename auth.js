const USERS_KEY = "reelist-users";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; }
  catch (e) { return {}; }
}
async function hashPassword(email, password) {
  const text = email + ":" + password;
  if (window.crypto && crypto.subtle) {
    const buffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buffer)).map(b => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 5381;                                 
  for (let c of text) h = ((h << 5) + h + c.charCodeAt(0)) | 0;
  return "x" + h;
}

function startSession(name, remember) {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify({ name: name }));
  location.href = "index.html";
}

function fail(msgBox, text, field) {
  msgBox.className = "form-msg";
  msgBox.textContent = text;
  field.focus();
}

for (let btn of document.querySelectorAll(".toggle-pw")) {
  btn.addEventListener("click", () => {
    const input = $(btn.getAttribute("data-target"));
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    btn.textContent = showing ? "Show" : "Hide";
    btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  });
}

const loginForm = $("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = $("login-msg");
    const email = $("login-email");
    const password = $("login-password");
    msg.textContent = "";

    if (!emailPattern.test(email.value.trim())) return fail(msg, "Enter a valid email address.", email);
    if (password.value.length < 6) return fail(msg, "Your password has at least 6 characters.", password);

    const key = email.value.trim().toLowerCase();
    const user = getUsers()[key];
    const hash = await hashPassword(key, password.value);
    if (!user || user.hash !== hash) return fail(msg, "Wrong email or password.", email);

    startSession(user.name, $("remember").checked);
  });
}

const registerForm = $("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = $("register-msg");
    const name = $("reg-name");
    const email = $("reg-email");
    const password = $("reg-password");
    const confirm = $("reg-confirm");
    const country = $("reg-country");
    const pref = document.querySelector('input[name="pref"]:checked');
    msg.textContent = "";

    if (name.value.trim().length < 2) return fail(msg, "Enter your full name.", name);
    if (!emailPattern.test(email.value.trim())) return fail(msg, "Enter a valid email address.", email);
    if (password.value.length < 6) return fail(msg, "Your password needs at least 6 characters.", password);
    if (!/\d/.test(password.value)) return fail(msg, "Your password needs at least one number.", password);
    if (password.value !== confirm.value) return fail(msg, "The two passwords don't match.", confirm);
    if (country.value === "") return fail(msg, "Choose your country.", country);
    if (!pref) return fail(msg, "Choose what you mostly watch.", document.querySelector('input[name="pref"]'));
    if (!$("reg-terms").checked) return fail(msg, "You need to accept the terms of use.", $("reg-terms"));

    const users = getUsers();
    const key = email.value.trim().toLowerCase();
    if (users[key]) return fail(msg, "This email is already registered.", email);

    const genres = [];
    for (let box of document.querySelectorAll('input[name="genre"]:checked')) genres.push(box.value);

    users[key] = {
      name: name.value.trim(),
      hash: await hashPassword(key, password.value),
      country: country.value,
      pref: pref.value,
      genres: genres
    };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    startSession(name.value.trim(), true);
  });
}
