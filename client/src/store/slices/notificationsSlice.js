import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
export const fetchNotifications = createAsyncThunk("notif/fetch", async () => (await api.get("/notifications")).data.notifications);
export const markAllRead = createAsyncThunk("notif/read", async () => { await api.put("/notifications/read"); });
const slice = createSlice({
  name: "notifications",
  initialState: { items: [] },
  reducers: { push(s,a){ s.items.unshift(a.payload); } },
  extraReducers: (b) => {
    b.addCase(fetchNotifications.fulfilled,(s,a)=>{s.items=a.payload})
     .addCase(markAllRead.fulfilled,(s)=>{s.items.forEach(n=>n.isRead=true)});
  }
});
export const { push } = slice.actions;
export default slice.reducer;
