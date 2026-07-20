import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "Иван Петров",
  role: "Юрист",
  company: "Ковалева, Соин и партнёры",
  birthday: "1990-03-14",
  email: "i.petrov@firm.example",
  color: "#8FA3B8",
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateProfile(state, action) {
      Object.assign(state, action.payload);
    },
  },
});

export const { updateProfile } = profileSlice.actions;

export const selectProfile = (state) => state.profile;

export const selectInitials = (state) => {
  const parts = state.profile.name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

export default profileSlice.reducer;
