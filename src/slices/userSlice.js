import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [
    { id: "1", name: "Michel Dekoko", email: "dekoko.m@example.com" },
    { id: "2", name: "Jean Lusien", email: "jean.l@example.com" },
    { id: "3", name: "Luk Besson", email: "besson.l@example.com" },
  ],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
});

export const selectAllUsers = (state) => state.users.users;

export default usersSlice.reducer;
