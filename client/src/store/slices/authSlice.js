import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const login = createAsyncThunk("auth/login", async (creds) => {
  const { data } = await api.post("/auth/login", creds);
  localStorage.setItem("accessToken", data.accessToken);
  localStorage.setItem("refreshToken", data.refreshToken);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data.user;
});
export const register = createAsyncThunk("auth/register", async (body) => {
  const { data } = await api.post("/auth/register", body);
  localStorage.setItem("accessToken", data.accessToken);
  localStorage.setItem("refreshToken", data.refreshToken);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data.user;
});
export const logout = createAsyncThunk("auth/logout", async () => {
  try { await api.post("/auth/logout"); } catch {}
  localStorage.clear();
});

const slice = createSlice({
  name: "auth",
  initialState: { user: JSON.parse(localStorage.getItem("user") || "null"), loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(login.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(login.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; })
     .addCase(login.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })
     .addCase(register.fulfilled, (s, a) => { s.user = a.payload; })
     .addCase(logout.fulfilled, (s) => { s.user = null; });
  }
});
export default slice.reducer;
