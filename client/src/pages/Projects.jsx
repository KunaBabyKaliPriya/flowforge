import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects, createProject, deleteProject } from "../store/slices/projectsSlice";
import { Link } from "react-router-dom";
import { Plus, Trash2, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const priorityColor = { low: "text-slate-400", medium: "text-aqua", high: "text-amber", critical: "text-rose-400" };

export default function Projects() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(s => s.projects);
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => { dispatch(fetchProjects()); }, [dispatch]);

  const onCreate = async (data) => {
    try { await dispatch(createProject(data)).unwrap(); toast.success("Project created"); reset(); setOpen(false); }
    catch (e) { toast.error("Failed to create"); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Projects</h1>
          <p className="text-slate-400 text-sm mt-1">{items.length} active workspace{items.length===1?"":"s"}</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn btn-primary"><Plus className="w-4 h-4"/> New project</button>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_,i)=><div key={i} className="skeleton h-40"/>)}
        </div>
      ) : items.length === 0 ? (
        <div className="glass p-16 text-center">
          <div className="font-display text-2xl mb-2">No projects yet</div>
          <p className="text-slate-400 mb-6">Create your first project to start organizing work.</p>
          <button onClick={() => setOpen(true)} className="btn btn-primary"><Plus className="w-4 h-4"/> Create project</button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((p, i) => (
            <motion.div key={p._id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*.04}}>
              <Link to={`/projects/${p._id}`} className="block glass glass-hover p-5 group transition h-full">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="w-10 h-10 rounded-lg mb-3" style={{background: `linear-gradient(135deg, ${p.color || "#7c5cff"}, #22d3ee)`}}/>
                    <h3 className="font-display font-semibold text-lg">{p.title}</h3>
                    <p className="text-sm text-slate-400 line-clamp-2 mt-1">{p.description || "No description"}</p>
                  </div>
                  <button onClick={(e)=>{e.preventDefault();if(confirm("Delete project?"))dispatch(deleteProject(p._id))}}
                    className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 transition">
                    <Trash2 className="w-4 h-4"/>
                  </button>
                </div>
                <div className="flex items-center gap-3 mt-4 text-xs">
                  <span className={`pill bg-white/5 ${priorityColor[p.priority]}`}>{p.priority}</span>
                  {p.deadline && <span className="text-slate-500 flex items-center gap-1"><Calendar className="w-3 h-3"/>{new Date(p.deadline).toLocaleDateString()}</span>}
                  <div className="flex -space-x-2 ml-auto">
                    {p.members?.slice(0,3).map(m =>
                      <div key={m._id} className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-glow to-aqua border-2 border-ink-900 text-[10px] grid place-items-center font-semibold">{m.name?.[0]}</div>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="fixed inset-0 bg-black/60 backdrop-blur grid place-items-center p-6 z-50" onClick={()=>setOpen(false)}>
            <motion.form initial={{scale:.95,y:10}} animate={{scale:1,y:0}} exit={{scale:.95,y:10}}
              onClick={e=>e.stopPropagation()} onSubmit={handleSubmit(onCreate)}
              className="glass p-6 w-full max-w-md space-y-4">
              <h2 className="font-display text-xl font-bold">New Project</h2>
              <input className="field" placeholder="Project title" {...register("title", { required: true })}/>
              <textarea className="field" rows="3" placeholder="Description" {...register("description")}/>
              <div className="grid grid-cols-2 gap-3">
                <select className="field" {...register("priority")}>
                  <option value="low">Low priority</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
                <input className="field" type="date" {...register("deadline")}/>
              </div>
              <div className="flex gap-2 justify-end">
                <button type="button" onClick={()=>setOpen(false)} className="btn btn-ghost">Cancel</button>
                <button className="btn btn-primary">Create</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
