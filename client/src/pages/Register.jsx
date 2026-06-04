import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { register as registerThunk } from "../store/slices/authSlice";
import toast from "react-hot-toast";
import { Zap } from "lucide-react";

export default function Register() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const nav = useNavigate();
  const onSubmit = async (data) => {
    try { await dispatch(registerThunk(data)).unwrap(); nav("/dashboard"); }
    catch (e) { toast.error(e.response?.data?.message || "Register failed"); }
  };
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="glass p-8 w-full max-w-md">
        <div className="flex items-center gap-2 font-display text-2xl font-bold mb-1">
          <Zap className="text-violet-glow"/> Create your account
        </div>
        <p className="text-slate-400 text-sm mb-6">It takes about 12 seconds.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input className="field" placeholder="Full name" {...register("name", { required: true })} />
          <input className="field" type="email" placeholder="Email" {...register("email", { required: true })} />
          <input className="field" type="password" placeholder="Password (8+ chars)" {...register("password", { required: true, minLength: 8 })} />
          <select className="field" {...register("role")} defaultValue="member">
            <option value="member">Team Member</option>
            <option value="manager">Project Manager</option>
            <option value="admin">Admin</option>
          </select>
          <button className="btn btn-primary w-full">Create account</button>
        </form>
        <p className="text-sm text-slate-500 mt-5 text-center">
          Have an account? <Link to="/login" className="text-violet-glow hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
