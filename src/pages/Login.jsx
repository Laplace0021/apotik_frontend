import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { api } from "../api";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import { Eye, EyeOff, Lock, Mail, ArrowRight } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return Swal.fire("Oops!", "Email dan password wajib diisi.", "warning");
    }
    
    setIsLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.data?.token || res.data.token);
      Swal.fire({ 
        icon: "success", 
        title: "Selamat Datang!", 
        text: "Anda berhasil masuk ke sistem.",
        timer: 1500, 
        showConfirmButton: false 
      });
      navigate("/");
    } catch (error) {
      Swal.fire({ 
        icon: "error", 
        title: "Gagal Login", 
        text: error.response?.data?.message || "Email atau Password salah." 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-200 via-sky-50 to-white px-4 py-10">
      <div className="w-full max-w-[420px] bg-white/70 backdrop-blur-md p-6 md:p-10 rounded-[2.5rem] shadow-2xl border border-white/50 animate-in fade-in zoom-in duration-500">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-sky-200 rotate-3">
             <Lock className="text-white" size={32} />
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">Welcome Back</h1>
          <p className="text-slate-500 text-sm mt-1 font-medium italic">Apotek Sehat Selalu</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          
          {/* Email Input */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest ml-4">Email Address</label>
            <div className="relative group">
              <div className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-sky-500 transition-colors">
                <Mail size={18} />
              </div>
              <input
                type="email"
                required
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-5 py-3.5 rounded-2xl bg-white border border-slate-100 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 outline-none transition-all shadow-sm text-sm"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest ml-4">Password</label>
            <div className="relative group">
              <div className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-sky-500 transition-colors">
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-white border border-slate-100 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 outline-none transition-all shadow-sm text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <div className="flex justify-end pr-2">
               <button type="button" className="text-[10px] text-slate-400 hover:text-sky-600 font-bold uppercase tracking-tighter">Lupa Password?</button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-sky-200 transition-all active:scale-[0.98] text-sm tracking-widest flex items-center justify-center gap-2 group disabled:bg-slate-300 disabled:shadow-none"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>LOGIN <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
            )}
          </button>

          {/* Social Login Section */}
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center"><span className="bg-transparent px-3 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Atau</span></div>
          </div>

          <button
            type="button"
            className="w-full bg-white hover:bg-slate-50 text-slate-600 font-bold py-3.5 rounded-2xl border border-slate-100 shadow-sm transition-all flex items-center justify-center gap-3 text-xs active:scale-[0.98]"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="google" />
            Lanjut dengan Google
          </button>

          <p className="mt-8 text-center text-xs text-slate-400 font-medium">
            Belum punya akun? <Link to="/register" className="font-black text-sky-600 hover:underline underline-offset-4">DAFTAR SEKARANG</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;