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
  root.render(
    React.createElement(Provider, { store }, React.createElement(App))
  );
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

function findByText(text) {
  const all = Array.from(document.querySelectorAll("button, div, span"));
  return all.find((el) => el.textContent.trim() === text && el.children.length <= 1) ||
    all.find((el) => el.textContent.includes(text));
}

async function main() {
  render();
  await flush();
  console.log("[1] Initial render OK. Body length:", document.body.innerHTML.length);

  // --- click through each nav item ---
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

  // --- system login modal: wrong credentials then correct ---
  const systemBtn = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("СИСТЕМА")
  );
  click(systemBtn);
  await flush();
  const userInput = document.getElementById("loginUser") || Array.from(document.querySelectorAll("input[autocomplete='username']"))[0];
  const passInput = document.getElementById("loginPass") || Array.from(document.querySelectorAll("input[autocomplete='current-password']"))[0];
  if (!userInput || !passInput) {
    console.log("[LOGIN] ✗ login inputs not found after opening modal");
  } else {
    setValue(userInput, "wrong");
    setValue(passInput, "wrong");
    const submitBtn = Array.from(document.querySelectorAll("button")).find(
      (b) => b.textContent.trim() === "Войти"
    );
    click(submitBtn);
    await flush();
    const hasError = document.body.textContent.includes(
      "Неверный логин или пароль"
    );
    console.log("[LOGIN] wrong creds shows error:", hasError);

    setValue(userInput, "admin");
    setValue(passInput, "admin");
    click(submitBtn);
    await flush();
    const unlocked = document.body.textContent.includes("В РАЗРАБОТКЕ");
    console.log("[LOGIN] correct creds unlocks system view:", unlocked);
    console.log("[DEBUG] redux state:", JSON.stringify(store.getState().navigation));
    console.log("[DEBUG] body text snippet:", document.body.textContent.slice(0,400));
  }

  // back to chat
  const chatBtn = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("ЧАТ")
  );
  click(chatBtn);
  await flush();

  // --- switch channel then send a message ---
  const igorChannel = Array.from(document.querySelectorAll("button")).find(
    (b) => b.textContent.includes("Игорь Соин")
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
    const sent = document.body.textContent.includes("Тестовое сообщение 12345");
    console.log("[CHAT] message sent and appears in log:", sent);
  } else {
    console.log("[CHAT] ✗ message input not found");
  }

  // --- erase modal ---
  const eraseBtn = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("СТЕРЕТЬ")
  );
  click(eraseBtn);
  await flush();
  const eraseModalShown = document.body.textContent.includes("Стереть данные?");
  console.log("[ERASE] confirmation modal opened:", eraseModalShown);

  const confirmBtn = Array.from(document.querySelectorAll("button")).find(
    (b) => b.textContent.trim() === "Стереть"
  );
  if (confirmBtn) {
    click(confirmBtn);
    await flush();
    console.log("[ERASE] confirm clicked OK");
    await new Promise((r) => setTimeout(r, 1000));
    console.log("[ERASE] modal closed after timeout:", !document.body.textContent.includes("Стереть данные?"));
  } else {
    console.log("[ERASE] ✗ confirm button not found");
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
    click(firstSwitch.nextElementSibling); // click the visible track
    await flush();
    console.log("[SETTINGS] toggle flips state:", firstSwitch.checked !== before);
  } else {
    console.log("[SETTINGS] ✗ no toggle switch found");
  }

  // --- escape key closes erase modal ---
  const chatBtn2 = Array.from(document.querySelectorAll("button")).find((b) =>
    b.textContent.includes("ЧАТ")
  );
  click(chatBtn2);
  await flush();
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

  console.log("\n=== console.error calls captured during test:", errors.length, "===");
  errors.forEach((e, i) => console.log(`  [${i}]`, e.slice(0, 300)));

  console.log("\nDONE");
}

main().catch((e) => {
  console.error("FATAL TEST ERROR:", e);
  process.exit(1);
});

