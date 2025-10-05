import { createSlice } from "@reduxjs/toolkit";

// Retrieve user from sessionStorage if available
const storedUser = sessionStorage.getItem("user");
const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  isAuthenticated: !!storedUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      sessionStorage.setItem("user", JSON.stringify(action.payload)); // persist session
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      sessionStorage.removeItem("user"); // clear session
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
