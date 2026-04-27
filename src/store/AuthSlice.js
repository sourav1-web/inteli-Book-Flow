import { createSlice } from "@reduxjs/toolkit";
const Authslice = createSlice({
  name: "user",
  initialState: {
    user:null,
    loader: true,
    notifications: [],
    unreadCount: 0,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("TOKEN");
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    stopLoading: (state) => {
      state.loader = false;
    },
    startLoading: (state) => {
      state.loader = true;
    },
    setNotifications: (state, action) => {
      state.notifications = action.payload;
    },
    setUnreadCount: (state, action) => {
      state.unreadCount = action.payload;
    },
  },
});
export const {
  login,
  logout,
  setUser,
  stopLoading,
  startLoading,
  setNotifications,
  setUnreadCount,
} = Authslice.actions;
export default Authslice.reducer;
