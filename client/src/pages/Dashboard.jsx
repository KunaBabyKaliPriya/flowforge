import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProjects } from "../store/slices/projectsSlice";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from "recharts";
import api from "../services/api";
import { motion } from "framer-motion";

const COLORS = ["#7c5cff", "#22d3ee", "#fbbf24", "#10b981"];

export default function Dashboard() {
  const dispatch = useDispatch();
  const projects = useSelector(s => s.projects.items);
  const user = useSelector(s => s.auth.user);
  const [stats, setStats] = useState(null);
  const [myTasks, setMyTasks] = useState([]);

  useEffect(() => {
    dispatch(fetchProjects());
    api.get("/users/stats").then(r => setStats(r.data.stats));
    api.get("/tasks?assigned=me").then(r => setMyTasks(r.data.tasks));
  }, [dispatch]);

  const byStatus = ["todo","in_progress","review","completed"].map(s => ({
    name: s.replace("_"," "), value: myTasks.filter(t => t.status === s).length
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-bold">Welcome back, <span className="text-gradient">{user?.name?.split(" ")[0]}</span></h1>
        <p className="text-slate-400 mt-1">Here's what's happening across your workspace.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Projects", value: projects.length, accent: "text-violet-glow" },
          { label: "My tasks", value: myTasks.length, accent: "text-aqua" },
          { label: "Completed", value: myTasks.filter(t=>t.status==="completed").length, accent: "text-emerald-400" },
          { label: "Completion %", value: (stats?.completionRate ?? 0) + "%", accent: "text-amber" }
        ].map((s, i) => (
          <motion.div key={s.label} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*.05}}
            className="glass p-5">
            <div className="text-xs uppercase tracking-wider text-slate-500">{s.label}</div>
            <div className={`font-display text-3xl font-bold mt-1 ${s.accent}`}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass p-6">
          <h3 className="font-display font-semibold mb-4">Tasks by status</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byStatus}>
              <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{ background: "#11122b", border: "1px solid rgba(255,255,255,.1)", borderRadius: 8 }}/>
              <Bar dataKey="value" fill="#7c5cff" radius={[8,8,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="glass p-6">
          <h3 className="font-display font-semibold mb-4">Distribution</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={byStatus} dataKey="value" innerRadius={50} outerRadius={90} paddingAngle={4}>
                {byStatus.map((_, i) => <Cell key={i} fill={COLORS[i]}/>)}
              </Pie>
              <Tooltip contentStyle={{ background: "#11122b", border: "1px solid rgba(255,255,255,.1)", borderRadius: 8 }}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
