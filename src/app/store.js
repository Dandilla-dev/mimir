import { configureStore } from "@reduxjs/toolkit";
import navigationReducer from "../features/navigation/navigationSlice";
import chatReducer from "../features/chat/chatSlice";
import profileReducer from "../features/profile/profileSlice";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    navigation: navigationReducer,
    chat: chatReducer,
    profile: profileReducer,
    auth: authReducer,
  },
});
