import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../slices/userSlice.js";

export const store = configureStore({
  reducer: {
    users: usersReducer,
  },
});
