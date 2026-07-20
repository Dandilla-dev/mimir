import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeSection: "chat", // 'chat' | 'system' | 'profile' | 'settings'
  systemUnlocked: false,
  loginModalOpen: false,
  loginError: false,
  eraseModalOpen: false,
  mobileChannelsOpen: false, // channel list drawer on narrow viewports
};

const navigationSlice = createSlice({
  name: "navigation",
  initialState,
  reducers: {
    // used by every rail item except "Система" (that one is gated) and "Стереть" (an action, not a section)
    setActiveSection(state, action) {
      state.activeSection = action.payload;
      state.mobileChannelsOpen = false;
    },
    openLoginModal(state) {
      state.loginModalOpen = true;
      state.loginError = false;
    },
    closeLoginModal(state) {
      state.loginModalOpen = false;
    },
    loginFailed(state) {
      state.loginError = true;
    },
    loginSucceeded(state) {
      state.systemUnlocked = true;
      state.loginModalOpen = false;
      state.loginError = false;
      state.activeSection = "system";
    },
    openEraseModal(state) {
      state.eraseModalOpen = true;
    },
    closeEraseModal(state) {
      state.eraseModalOpen = false;
    },
    toggleMobileChannels(state) {
      state.mobileChannelsOpen = !state.mobileChannelsOpen;
    },
    closeMobileChannels(state) {
      state.mobileChannelsOpen = false;
    },
  },
});

export const {
  setActiveSection,
  openLoginModal,
  closeLoginModal,
  loginFailed,
  loginSucceeded,
  openEraseModal,
  closeEraseModal,
  toggleMobileChannels,
  closeMobileChannels,
} = navigationSlice.actions;

export default navigationSlice.reducer;
