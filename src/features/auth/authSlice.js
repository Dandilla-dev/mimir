import { createSlice } from "@reduxjs/toolkit";

// Demo-only "database" of registered accounts, kept in memory.
// A real backend should replace this with actual signup/login endpoints —
// see README for the note on wiring this up.
const initialState = {
  isAuthenticated: false,
  mode: "register", // 'login' | 'register' — which form the auth screen shows
  users: [
    // seed one account so "Войти" can be demoed without registering first
    {
      name: "Иван Петров",
      email: "demo@mimir.app",
      password: "demo1234",
      company: "",
    },
  ],
  currentUserEmail: null,
  error: null,
};

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setMode(state, action) {
      state.mode = action.payload;
      state.error = null;
    },
    register(state, action) {
      const { name, email, password, company } = action.payload;
      const normalized = normalizeEmail(email);

      if (state.users.some((u) => u.email === normalized)) {
        state.error = "Аккаунт с таким email уже существует";
        return;
      }
      if (!name.trim() || !normalized || password.length < 6) {
        state.error = "Заполните имя, email и пароль (от 6 символов)";
        return;
      }

      state.users.push({ name: name.trim(), email: normalized, password, company: company.trim() });
      state.isAuthenticated = true;
      state.currentUserEmail = normalized;
      state.error = null;
    },
    login(state, action) {
      const { email, password } = action.payload;
      const normalized = normalizeEmail(email);
      const user = state.users.find((u) => u.email === normalized);

      if (!user || user.password !== password) {
        state.error = "Неверный email или пароль";
        return;
      }

      state.isAuthenticated = true;
      state.currentUserEmail = normalized;
      state.error = null;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.currentUserEmail = null;
      state.mode = "login";
    },
  },
});

export const { setMode, register, login, logout } = authSlice.actions;

export const selectAuth = (state) => state.auth;
export const selectCurrentUser = (state) =>
  state.auth.users.find((u) => u.email === state.auth.currentUserEmail) || null;

export default authSlice.reducer;
