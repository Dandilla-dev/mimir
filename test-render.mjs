import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body><div id='root'></div></body></html>", {
  url: "http://localhost/",
});
global.window = dom.window;
global.document = dom.window.document;
Object.defineProperty(global, "navigator", {
  value: dom.window.navigator,
  configurable: true,
});
global.HTMLElement = dom.window.HTMLElement;
global.requestAnimationFrame = (cb) => setTimeout(cb, 0);

const errors = [];
const originalError = console.error;
console.error = (...args) => {
  errors.push(args.map(String).join(" "));
  originalError(...args);
};

const React = (await import("react")).default;
const { createRoot } = await import("react-dom/client");
const { Provider } = await import("react-redux");
const { store } = await import("./src/app/store.js");
const { default: App } = await import("./src/App.jsx");

const container = document.getElementById("root");
const root = createRoot(container);

function render() {
  root.render(React.createElement(Provider, { store }, React.createElement(App)));
}

function flush() {
  return new Promise((r) => setTimeout(r, 30));
}

function click(el) {
  el.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
}

function setValue(el, value) {
  const setter = Object.getOwnPropertyDescriptor(
    dom.window.HTMLInputElement.prototype,
    "value"
  ).set;
  setter.call(el, value);
  el.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
}

function byText(tag, text) {
  return Array.from(document.querySelectorAll(tag)).find((el) =>
    el.textContent.includes(text)
  );
}

function inputByPlaceholder(placeholder) {
  return document.querySelector(`input[placeholder="${placeholder}"]`);
}

async function main() {
  render();
  await flush();
  console.log("[1] Initial render OK. Body length:", document.body.innerHTML.length);

  // === AUTH: standalone registration ===
  const onAuthScreen = document.body.textContent.includes("Регистрация");
  console.log("[AUTH] shows auth screen before login:", onAuthScreen);

  setValue(inputByPlaceholder("Как к вам обращаться"), "Новый Сотрудник");
  setValue(inputByPlaceholder("you@example.com"), "new.user@example.com");
  setValue(inputByPlaceholder("Минимум 6 символов"), "secret123");
  setValue(inputByPlaceholder("Ещё раз"), "MISMATCH");
  click(byText("button", "Создать аккаунт"));
  await flush();
  console.log(
    "[AUTH] mismatched passwords blocked:",
    document.body.textContent.includes("Пароли не совпадают")
  );

  setValue(inputByPlaceholder("Ещё раз"), "secret123");
  click(byText("button", "Создать аккаунт"));
  await flush();
  const registeredIntoApp = !!byText("button", "ЧАТ");
  console.log("[AUTH] successful registration enters the app:", registeredIntoApp);

  click(byText("button", "ПРОФИЛЬ"));
  await flush();
  console.log(
    "[AUTH] profile shows registered name after nav:",
    document.body.textContent.includes("Новый Сотрудник")
  );

  // === logout, then log back in with the seeded demo account ===
  const logoutBtn = byText("button", "Выйти из аккаунта");
  click(logoutBtn);
  await flush();
  console.log(
    "[AUTH] logout returns to auth screen:",
    document.body.textContent.includes("Регистрация") || document.body.textContent.includes("Войти")
  );

  // logout already switches the auth screen to login mode
  setValue(inputByPlaceholder("you@example.com"), "wrong@example.com");
  setValue(inputByPlaceholder("••••••••"), "wrongpass");
  click(document.querySelector('form button[type="submit"]'));
  await flush();
  console.log(
    "[AUTH] wrong login credentials show error:",
    document.body.textContent.includes("Неверный email или пароль")
  );

  setValue(inputByPlaceholder("you@example.com"), "demo@mimir.app");
  setValue(inputByPlaceholder("••••••••"), "demo1234");
  click(document.querySelector('form button[type="submit"]'));
  await flush();
  const loggedInOK = !!byText("button", "ЧАТ");
  console.log("[AUTH] demo account login enters the app:", loggedInOK);

  // === from here on, the rest of the app should behave exactly as before ===

  for (const label of ["ПРОФИЛЬ", "НАСТРОЙКИ", "ЧАТ"]) {
    const btn = Array.from(document.querySelectorAll("button")).find((b) =>
      b.textContent.includes(label)
    );
    if (!btn) {
      console.log(`[NAV] ✗ could not find button for "${label}"`);
      continue;
    }
    click(btn);
    await flush();
    console.log(`[NAV] clicked "${label}" OK`);
  }

  // --- system login modal (admin gate — separate from personal auth) ---
  const systemBtn = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("СИСТЕМА")
  );
  click(systemBtn);
  await flush();
  const userInput =
    document.getElementById("loginUser") ||
    document.querySelectorAll("input[autocomplete='username']")[0];
  const passInput =
    document.getElementById("loginPass") ||
    document.querySelectorAll("input[autocomplete='current-password']")[0];
  if (!userInput || !passInput) {
    console.log("[SYSTEM-LOGIN] ✗ login inputs not found after opening modal");
  } else {
    setValue(userInput, "wrong");
    setValue(passInput, "wrong");
    const submitBtn = Array.from(document.querySelectorAll("button")).find(
      (b) => b.textContent.trim() === "Войти"
    );
    click(submitBtn);
    await flush();
    console.log(
      "[SYSTEM-LOGIN] wrong creds shows error:",
      document.body.textContent.includes("Неверный логин или пароль")
    );

    setValue(userInput, "admin");
    setValue(passInput, "admin");
    click(submitBtn);
    await flush();
    console.log(
      "[SYSTEM-LOGIN] correct creds unlocks system view:",
      document.body.textContent.includes("В РАЗРАБОТКЕ")
    );
  }

  const chatBtn = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("ЧАТ")
  );
  click(chatBtn);
  await flush();

  // --- switch channel then send a message ---
  const igorChannel = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("Игорь Соин")
  );
  if (igorChannel) {
    click(igorChannel);
    await flush();
    console.log("[CHAT] switched to Игорь Соин channel OK");
  } else {
    console.log("[CHAT] ✗ could not find Игорь Соин channel button");
  }

  const msgInput = document.querySelector('input[placeholder="Сообщение…"]');
  if (msgInput) {
    setValue(msgInput, "Тестовое сообщение 12345");
    const form = msgInput.closest("form");
    form.dispatchEvent(new dom.window.Event("submit", { bubbles: true, cancelable: true }));
    await flush();
    console.log(
      "[CHAT] message sent and appears in log:",
      document.body.textContent.includes("Тестовое сообщение 12345")
    );
  } else {
    console.log("[CHAT] ✗ message input not found");
  }

  // --- settings: toggle switch actually flips ---
  const settingsBtn = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("НАСТРОЙКИ")
  );
  click(settingsBtn);
  await flush();
  const firstSwitch = document.querySelector(".switch input");
  if (firstSwitch) {
    const before = firstSwitch.checked;
    click(firstSwitch.nextElementSibling);
    await flush();
    console.log("[SETTINGS] toggle flips state:", firstSwitch.checked !== before);
  } else {
    console.log("[SETTINGS] ✗ no toggle switch found");
  }

  // --- profile: edit the name field and verify it persists in the header card ---
  const profileBtn = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("ПРОФИЛЬ")
  );
  click(profileBtn);
  await flush();
  const editBtn = Array.from(document.querySelectorAll("button")).find(
    (b) => b.getAttribute("aria-label") === "Изменить: Имя"
  );
  if (editBtn) {
    click(editBtn);
    await flush();
    const nameInput = document.querySelector("input[type='text']");
    setValue(nameInput, "Мария Соколова");
    const saveBtn = Array.from(document.querySelectorAll("button")).find(
      (b) => b.getAttribute("aria-label") === "Сохранить"
    );
    click(saveBtn);
    await flush();
    console.log(
      "[PROFILE] name updates in header:",
      document.body.textContent.includes("Мария Соколова"),
      "| initials updated:",
      document.body.textContent.includes("МС")
    );
  } else {
    console.log("[PROFILE] ✗ edit button for Имя not found");
  }

  // --- erase modal ---
  const chatBtn2 = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("ЧАТ")
  );
  click(chatBtn2);
  await flush();
  const eraseBtn = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("СТЕРЕТЬ")
  );
  click(eraseBtn);
  await flush();
  console.log(
    "[ERASE] confirmation modal opened:",
    document.body.textContent.includes("Стереть данные?")
  );
  const confirmBtn = Array.from(document.querySelectorAll("button")).find(
    (b) => b.textContent.trim() === "Стереть"
  );
  if (confirmBtn) {
    click(confirmBtn);
    await flush();
    console.log("[ERASE] confirm clicked OK");
    await new Promise((r) => setTimeout(r, 1000));
    console.log(
      "[ERASE] modal closed after timeout:",
      !document.body.textContent.includes("Стереть данные?")
    );
  } else {
    console.log("[ERASE] ✗ confirm button not found");
  }

  // --- escape key closes erase modal ---
  const eraseBtn2 = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("СТЕРЕТЬ")
  );
  click(eraseBtn2);
  await flush();
  document.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await flush();
  console.log(
    "[ESC] erase modal closes on Escape:",
    !document.body.textContent.includes("Стереть данные?")
  );

  // --- mobile channel drawer: hamburger toggles open state (class change) ---
  const chatBtn3 = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("ЧАТ")
  );
  click(chatBtn3);
  await flush();
  const hamburger = document.querySelector('button[aria-label="Список чатов"]');
  const drawer = document.querySelector("aside");
  if (hamburger && drawer) {
    const closedHasTranslateFull = drawer.className.includes("-translate-x-full");
    click(hamburger);
    await flush();
    const openHasTranslateZero = drawer.className.includes("translate-x-0");
    console.log(
      "[MOBILE] drawer starts hidden, opens on hamburger click:",
      closedHasTranslateFull && openHasTranslateZero
    );
    click(hamburger);
    await flush();
    console.log(
      "[MOBILE] drawer closes again on second click:",
      drawer.className.includes("-translate-x-full")
    );
  } else {
    console.log("[MOBILE] ✗ hamburger or drawer not found");
  }

  console.log("\n=== console.error calls captured during test:", errors.length, "===");
  errors.forEach((e, i) => console.log(`  [${i}]`, e.slice(0, 300)));

  console.log("\nDONE");
}

main().catch((e) => {
  console.error("FATAL TEST ERROR:", e);
  process.exit(1);
});
