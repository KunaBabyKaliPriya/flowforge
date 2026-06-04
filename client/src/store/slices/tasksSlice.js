import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
export const fetchTasks = createAsyncThunk("tasks/fetch", async (projectId) => (await api.get(`/tasks?projectId=${projectId}`)).data.tasks);
export const createTask = createAsyncThunk("tasks/create", async (b) => (await api.post("/tasks", b)).data.task);
export const updateTask = createAsyncThunk("tasks/update", async ({id, body}) => (await api.put(`/tasks/${id}`, body)).data.task);
export const deleteTask = createAsyncThunk("tasks/delete", async (id) => { await api.delete(`/tasks/${id}`); return id; });
const slice = createSlice({
  name: "tasks",
  initialState: { items: [], loading: false },
  reducers: {
    upsert(s, a) { const i = s.items.findIndex(t => t._id === a.payload._id); if (i>=0) s.items[i] = a.payload; else s.items.push(a.payload); },
    remove(s, a) { s.items = s.items.filter(t => t._id !== a.payload); },
    setStatus(s, a) { const t = s.items.find(t=>t._id===a.payload.id); if (t) t.status = a.payload.status; }
  },
  extraReducers: (b) => {
    b.addCase(fetchTasks.pending,(s)=>{s.loading=true})
     .addCase(fetchTasks.fulfilled,(s,a)=>{s.loading=false;s.items=a.payload})
     .addCase(createTask.fulfilled,(s,a)=>{s.items.push(a.payload)})
     .addCase(updateTask.fulfilled,(s,a)=>{const i=s.items.findIndex(t=>t._id===a.payload._id);if(i>=0)s.items[i]=a.payload})
     .addCase(deleteTask.fulfilled,(s,a)=>{s.items=s.items.filter(t=>t._id!==a.payload)});
  }
});
export const { upsert, remove, setStatus } = slice.actions;
export default slice.reducer;
