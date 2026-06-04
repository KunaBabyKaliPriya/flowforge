import { useDispatch, useSelector } from "react-redux";
import { markAllRead } from "../store/slices/notificationsSlice";
import { Bell, Check } from "lucide-react";

export default function NotificationsPage() {
  const items = useSelector(s => s.notifications.items);
  const dispatch = useDispatch();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Notifications</h1>
        <button onClick={()=>dispatch(markAllRead())} className="btn btn-ghost"><Check className="w-4 h-4"/> Mark all read</button>
      </div>
      {items.length === 0 ? (
        <div className="glass p-16 text-center">
          <Bell className="w-12 h-12 text-slate-600 mx-auto mb-3"/>
          <div className="font-display text-xl">You're all caught up</div>
          <p className="text-slate-400 mt-1">New alerts will show here in real-time.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map(n => (
            <div key={n._id} className={`glass p-4 flex items-start gap-3 ${!n.isRead ? "border-violet-glow/40" : ""}`}>
              <div className={`w-2 h-2 rounded-full mt-2 ${n.isRead ? "bg-slate-600" : "bg-violet-glow shadow-glow"}`}/>
              <div className="flex-1">
                <p className="text-sm">{n.message}</p>
                <p className="text-xs text-slate-500 mt-1">{new Date(n.createdAt).toLocaleString()} · {n.type.replace("_"," ")}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
