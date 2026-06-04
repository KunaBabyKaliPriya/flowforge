import { configureStore } from "@reduxjs/toolkit";
import auth from "./slices/authSlice";
import projects from "./slices/projectsSlice";
import tasks from "./slices/tasksSlice";
import notifications from "./slices/notificationsSlice";
export const store = configureStore({ reducer: { auth, projects, tasks, notifications } });
