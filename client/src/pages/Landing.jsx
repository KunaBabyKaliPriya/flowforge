import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, Layers, Bell, Users, BarChart3, ShieldCheck } from "lucide-react";

const features = [
  { icon: Layers,      title: "Kanban Boards",      desc: "Drag, drop, ship. Trello-style boards with real-time sync." },
  { icon: Bell,        title: "Live Notifications", desc: "Socket.io alerts the second anything changes." },
  { icon: Users,       title: "Team Collab",        desc: "Comments, @mentions and presence baked in." },
  { icon: BarChart3,   title: "Analytics",          desc: "Productivity, velocity & completion rate at a glance." },
  { icon: ShieldCheck, title: "Enterprise Auth",    desc: "JWT + refresh tokens + role-based access." },
  { icon: Zap,         title: "Blazing Fast",       desc: "Vite, Redux Toolkit, MongoDB indexes." }
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 font-display text-xl font-bold">
          <Zap className="text-violet-glow" /> FlowForge
        </div>
        <div className="flex gap-2">
          <Link to="/login" className="btn btn-ghost">Sign in</Link>
          <Link to="/register" className="btn btn-primary">Get started</Link>
        </div>
      </nav>

      <section className="text-center max-w-4xl mx-auto px-6 pt-20 pb-32">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
          <span className="pill bg-violet-glow/10 text-violet-glow border border-violet-glow/30 mb-6">
            <Zap className="w-3 h-3"/> Built for the CodeAlpha Internship
          </span>
          <h1 className="font-display text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight">
            Ship work,<br/><span className="text-gradient">not status updates.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto">
            FlowForge is an enterprise-grade collaborative project management platform —
            Kanban boards, real-time updates, threaded comments, and analytics, in one place.
          </p>
          <div className="mt-10 flex gap-3 justify-center">
            <Link to="/register" className="btn btn-primary text-base px-6 py-3">Start free →</Link>
            <Link to="/login" className="btn btn-ghost text-base px-6 py-3">Live demo</Link>
          </div>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <motion.div key={f.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
            viewport={{ once: true }} transition={{ delay: i*0.05 }}
            className="glass glass-hover p-6 transition">
            <f.icon className="w-7 h-7 text-violet-glow mb-3"/>
            <h3 className="font-display text-lg font-semibold">{f.title}</h3>
            <p className="text-sm text-slate-400 mt-1">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      <footer className="border-t border-white/5 py-8 text-center text-sm text-slate-500">
        Built with MERN · Socket.io · Tailwind · for CodeAlpha Internship
      </footer>
    </div>
  );
}
