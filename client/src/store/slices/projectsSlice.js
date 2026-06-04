import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
export const fetchProjects = createAsyncThunk("projects/fetch", async () => (await api.get("/projects")).data.projects);
export const createProject = createAsyncThunk("projects/create", async (b) => (await api.post("/projects", b)).data.project);
export const deleteProject = createAsyncThunk("projects/delete", async (id) => { await api.delete(`/projects/${id}`); return id; });
const slice = createSlice({
  name: "projects",
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProjects.pending, (s)=>{s.loading=true})
     .addCase(fetchProjects.fulfilled,(s,a)=>{s.loading=false;s.items=a.payload})
     .addCase(createProject.fulfilled,(s,a)=>{s.items.unshift(a.payload)})
     .addCase(deleteProject.fulfilled,(s,a)=>{s.items=s.items.filter(p=>p._id!==a.payload)});
  }
});
export default slice.reducer;
