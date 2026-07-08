import { configureStore } from "@reduxjs/toolkit";
import navigationReducer from "../features/navigation/navigationSlice";
import chatReducer from "../features/chat/chatSlice";

export const store = configureStore({
  reducer: {
    navigation: navigationReducer,
    chat: chatReducer,
  },
});
