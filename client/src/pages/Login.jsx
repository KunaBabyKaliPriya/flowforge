import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/slices/authSlice";
import toast from "react-hot-toast";
import { Zap } from "lucide-react";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const nav = useNavigate();
  const { loading } = useSelector(s => s.auth);

  const onSubmit = async (data) => {
    try { await dispatch(login(data)).unwrap(); nav("/dashboard"); }
    catch (e) { toast.error(e.message || "Login failed"); }
  };

  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="glass p-8 w-full max-w-md">
        <div className="flex items-center gap-2 font-display text-2xl font-bold mb-1">
          <Zap className="text-violet-glow"/> FlowForge
        </div>
        <p className="text-slate-400 text-sm mb-6">Welcome back. Let's ship something.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input className="field" type="email" placeholder="you@work.com" {...register("email", { required: true })} />
          <input className="field" type="password" placeholder="••••••••" {...register("password", { required: true })} />
          <button className="btn btn-primary w-full" disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
        </form>
        <p className="text-sm text-slate-500 mt-5 text-center">
          New here? <Link to="/register" className="text-violet-glow hover:underline">Create an account</Link>
        </p>
        <div className="mt-5 p-3 bg-white/[.03] rounded-lg text-xs text-slate-500 font-mono">
          demo: admin@flowforge.io / Admin@123
        </div>
      </div>
    </div>
  );
}
