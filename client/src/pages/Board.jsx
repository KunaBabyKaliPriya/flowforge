import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { fetchTasks, createTask, updateTask, deleteTask } from "../store/slices/tasksSlice";
import { setStatus } from "../store/slices/tasksSlice";
import { Plus, Calendar, Trash2, MessageSquare, X } from "lucide-react";
import { getSocket } from "../services/socket";
import api from "../services/api";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";

const COLS = [
  { id: "todo",        title: "📋 To Do" },
  { id: "in_progress", title: "⚡ In Progress" },
  { id: "review",      title: "👀 Review" },
  { id: "completed",   title: "✅ Completed" }
];
const priorityColor = { low:"bg-slate-500/20 text-slate-300", medium:"bg-aqua/20 text-aqua", high:"bg-amber/20 text-amber", critical:"bg-rose-500/20 text-rose-300" };

export default function Board() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const tasks = useSelector(s => s.tasks.items);
  const [project, setProject] = useState(null);
  const [active, setActive] = useState(null);
  const [adding, setAdding] = useState(null);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    dispatch(fetchTasks(id));
    api.get(`/projects/${id}`).then(r => setProject(r.data.project));
    const s = getSocket(); s?.emit("project:join", id);
    return () => s?.emit("project:leave", id);
  }, [id, dispatch]);

  const onDragEnd = (r) => {
    if (!r.destination) return;
    const newStatus = r.destination.droppableId;
    dispatch(setStatus({ id: r.draggableId, status: newStatus }));
    dispatch(updateTask({ id: r.draggableId, body: { status: newStatus } }));
  };

  const onCreate = (data) => {
    dispatch(createTask({ ...data, projectId: id, status: adding }));
    reset(); setAdding(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">{project?.title || "Board"}</h1>
          <p className="text-slate-400 text-sm mt-1">{project?.description}</p>
        </div>
        <div className="flex -space-x-2">
          {project?.members?.map(m =>
            <div key={m._id} title={m.name} className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-glow to-aqua border-2 border-ink-900 grid place-items-center text-sm font-semibold">{m.name?.[0]}</div>
          )}
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {COLS.map(col => {
            const colTasks = tasks.filter(t => t.status === col.id);
            return (
              <Droppable droppableId={col.id} key={col.id}>
                {(provided, snap) => (
                  <div ref={provided.innerRef} {...provided.droppableProps}
                    className={`kanban-col ${snap.isDraggingOver ? "ring-1 ring-violet-glow" : ""}`}>
                    <div className="flex items-center justify-between mb-1 px-1">
                      <h3 className="font-display font-semibold text-sm">{col.title} <span className="text-slate-500 ml-1">{colTasks.length}</span></h3>
                      <button onClick={()=>setAdding(col.id)} className="text-slate-500 hover:text-violet-glow"><Plus className="w-4 h-4"/></button>
                    </div>
                    {colTasks.map((t, idx) => (
                      <Draggable draggableId={t._id} index={idx} key={t._id}>
                        {(p) => (
                          <div ref={p.innerRef} {...p.draggableProps} {...p.dragHandleProps}
                            data-status={t.status} className="kanban-card"
                            onClick={() => setActive(t)}>
                            <div className="text-sm font-medium">{t.title}</div>
                            <div className="flex items-center gap-2 mt-2 text-xs">
                              <span className={`pill ${priorityColor[t.priority]}`}>{t.priority}</span>
                              {t.dueDate && <span className="text-slate-500 flex items-center gap-1"><Calendar className="w-3 h-3"/>{new Date(t.dueDate).toLocaleDateString()}</span>}
                              <div className="flex -space-x-1 ml-auto">
                                {t.assignedTo?.slice(0,3).map(u =>
                                  <div key={u._id} title={u.name} className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-glow to-aqua border border-ink-800 text-[9px] grid place-items-center font-semibold">{u.name?.[0]}</div>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                    {adding === col.id && (
                      <form onSubmit={handleSubmit(onCreate)} className="glass p-2 space-y-2">
                        <input autoFocus className="field text-sm" placeholder="Task title" {...register("title", { required: true })}/>
                        <select className="field text-sm" {...register("priority")} defaultValue="medium">
                          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="critical">Critical</option>
                        </select>
                        <div className="flex gap-1">
                          <button className="btn btn-primary text-xs py-1.5 flex-1">Add</button>
                          <button type="button" onClick={()=>setAdding(null)} className="btn btn-ghost text-xs py-1.5">×</button>
                        </div>
                      </form>
                    )}
                  </div>
                )}
              </Droppable>
            );
          })}
        </div>
      </DragDropContext>

      <AnimatePresence>
        {active && <TaskDrawer task={active} onClose={() => setActive(null)} onDelete={() => { dispatch(deleteTask(active._id)); setActive(null); }}/>}
      </AnimatePresence>
    </div>
  );
}

function TaskDrawer({ task, onClose, onDelete }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  useEffect(() => {
    api.get(`/comments/${task._id}`).then(r => setComments(r.data.comments));
    const s = getSocket(); s?.emit("task:join", task._id);
    const handler = (c) => { if (c.taskId === task._id) setComments(cs => [...cs, c]); };
    s?.on("comment:new", handler);
    return () => s?.off("comment:new", handler);
  }, [task._id]);

  const send = async (e) => {
    e.preventDefault(); if (!text.trim()) return;
    await api.post("/comments", { taskId: task._id, content: text }); setText("");
  };

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
      className="fixed inset-0 bg-black/60 backdrop-blur z-50" onClick={onClose}>
      <motion.div initial={{x:500}} animate={{x:0}} exit={{x:500}} transition={{type:"spring",damping:25}}
        onClick={e=>e.stopPropagation()}
        className="absolute right-0 top-0 h-full w-full max-w-lg glass border-l border-white/10 p-6 overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-2xl font-bold flex-1">{task.title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X/></button>
        </div>
        <div className="flex gap-2 mt-3">
          <span className="pill bg-white/5 capitalize">{task.status.replace("_"," ")}</span>
          <span className="pill bg-violet-glow/20 text-violet-glow">{task.priority}</span>
        </div>
        <p className="text-sm text-slate-400 mt-4">{task.description || "No description provided."}</p>

        <div className="mt-8">
          <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><MessageSquare className="w-4 h-4"/> Comments</h3>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {comments.length === 0 && <p className="text-sm text-slate-500">Be the first to comment.</p>}
            {comments.map(c => (
              <div key={c._id} className="glass p-3">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-glow to-aqua grid place-items-center text-[10px] font-bold">{c.userId?.name?.[0]}</div>
                  <span className="text-slate-200">{c.userId?.name}</span>
                  <span>· {new Date(c.createdAt).toLocaleString()}</span>
                </div>
                <p className="text-sm">{c.content}</p>
              </div>
            ))}
          </div>
          <form onSubmit={send} className="flex gap-2 mt-3">
            <input value={text} onChange={e=>setText(e.target.value)} className="field flex-1" placeholder="Write a comment…"/>
            <button className="btn btn-primary">Send</button>
          </form>
        </div>

        <button onClick={onDelete} className="btn btn-danger mt-8 w-full"><Trash2 className="w-4 h-4"/> Delete task</button>
      </motion.div>
    </motion.div>
  );
}
