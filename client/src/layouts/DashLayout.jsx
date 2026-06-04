import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LayoutDashboard, FolderKanban, Bell, LogOut, Zap } from "lucide-react";
import { logout } from "../store/slices/authSlice";
import { useEffect } from "react";
import { connectSocket, disconnectSocket } from "../services/socket";
import { push } from "../store/slices/notificationsSlice";
import { upsert, remove } from "../store/slices/tasksSlice";
import toast from "react-hot-toast";
import { fetchNotifications } from "../store/slices/notificationsSlice";

const link = ({ isActive }) =>
  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
    isActive ? "bg-gradient-to-r from-violet-glow/20 to-transparent text-white border-l-2 border-violet-glow"
             : "text-slate-400 hover:text-white hover:bg-white/5"
  }`;

export default function DashLayout() {
  const dispatch = useDispatch();
  const nav = useNavigate();
  const user = useSelector(s => s.auth.user);
  const notif = useSelector(s => s.notifications.items);
  const unread = notif.filter(n => !n.isRead).length;

  useEffect(() => {
    const s = connectSocket();
    dispatch(fetchNotifications());
    if (s) {
      s.on("notification:new", (n) => { dispatch(push(n)); toast.success(n.message); });
      s.on("task:created", (t) => dispatch(upsert(t)));
      s.on("task:updated", (t) => dispatch(upsert(t)));
      s.on("task:deleted", ({ id }) => dispatch(remove(id)));
    }
    return () => disconnectSocket();
  }, [dispatch]);

  return (
    <div className="min-h-screen flex">
      <aside className="w-60 shrink-0 border-r border-white/5 p-4 flex flex-col gap-1">
        <div className="flex items-center gap-2 mb-6 px-2">
          <Zap className="w-6 h-6 text-violet-glow" />
          <span className="font-display text-xl font-bold tracking-tight">FlowForge</span>
        </div>
        <NavLink to="/dashboard" className={link}><LayoutDashboard className="w-4 h-4"/> Dashboard</NavLink>
        <NavLink to="/projects" className={link}><FolderKanban className="w-4 h-4"/> Projects</NavLink>
        <NavLink to="/notifications" className={link}>
          <Bell className="w-4 h-4"/> Notifications
          {unread > 0 && <span className="ml-auto pill bg-violet-glow/20 text-violet-glow">{unread}</span>}
        </NavLink>
        <div className="mt-auto pt-4 border-t border-white/5">
          <div className="flex items-center gap-3 p-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-glow to-aqua grid place-items-center font-semibold text-sm">
              {user?.name?.[0]}
            </div>
            <div className="text-sm leading-tight">
              <div className="font-medium">{user?.name}</div>
              <div className="text-xs text-slate-500 capitalize">{user?.role}</div>
            </div>
          </div>
          <button onClick={() => dispatch(logout()).then(() => nav("/login"))}
            className="w-full flex items-center gap-2 px-3 py-2 mt-1 rounded-lg text-sm text-slate-400 hover:bg-white/5 hover:text-white">
            <LogOut className="w-4 h-4"/> Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-x-hidden"><div className="p-8 max-w-7xl mx-auto"><Outlet/></div></main>
    </div>
  );
}
