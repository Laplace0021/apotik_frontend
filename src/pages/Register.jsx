import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";
import Swal from "sweetalert2";
import { User, Mail, Lock, UserPlus, ArrowRight, ShieldCheck } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/auth/register", formData);
      
      if (response.data.status === "success") {
        Swal.fire({
          title: "Registrasi Berhasil!",
          text: "Selamat! Akun Anda telah aktif. Silakan login.",
          icon: "success",
          confirmButtonColor: "#2563eb",
          confirmButtonText: "Buka Halaman Login",
          customClass: {
            popup: 'rounded-[2rem]',
            confirmButton: 'rounded-xl font-bold px-8 py-3'
          }
        });
        navigate("/login");
      }
    } catch (error) {
      Swal.fire({
        title: "Registrasi Gagal",
        text: error.response?.data?.Error || "Email mungkin sudah terdaftar atau terjadi kesalahan.",
        icon: "error",
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-100 flex items-center justify-center p-4 md:p-6">
      <div className="bg-white w-full max-w-[440px] rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/50 animate-in fade-in zoom-in duration-500">
        
        {/* Decorative Header */}
        <div className="bg-blue-600 p-6 md:p-10 text-white text-center relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="bg-white/20 w-16 h-16 md:w-20 md:h-20 rounded-3xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md rotate-3 shadow-lg">
            <UserPlus size={36} className="text-white" />
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight uppercase">Join Us</h1>
          <p className="text-blue-100 text-xs md:text-sm mt-2 font-medium opacity-90">
            Daftar untuk akses layanan kesehatan tercepat
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-4 md:space-y-6">
          
          {/* Input Nama */}
          <div className="space-y-1.5 md:space-y-2">
            <label className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest ml-4">Nama Lengkap</label>
            <div className="relative group">
              <User className="absolute left-4 top-3.5 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input
                type="text"
                name="name"
                placeholder="Nama sesuai KTP"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all text-sm md:text-base"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Input Email */}
          <div className="space-y-1.5 md:space-y-2">
            <label className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest ml-4">Alamat Email</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-3.5 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input
                type="email"
                name="email"
                placeholder="nama@email.com"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all text-sm md:text-base"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Input Password */}
          <div className="space-y-1.5 md:space-y-2">
            <label className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest ml-4">Kata Sandi</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-3.5 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input
                type="password"
                name="password"
                placeholder="Min. 8 karakter"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all text-sm md:text-base"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Tombol Register */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4.5 md:py-5 rounded-2xl text-white font-black text-sm tracking-widest shadow-xl flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] mt-4 ${
              loading ? "bg-slate-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-blue-200"
            }`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                BUAT AKUN SEKARANG <ArrowRight size={18} />
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 pt-2">
            <ShieldCheck size={14} className="text-emerald-500" />
            <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-tight">Data Anda tersimpan dengan aman</p>
          </div>

          <div className="pt-6 border-t border-slate-50 text-center">
            <p className="text-xs md:text-sm text-slate-400 font-medium">
              Sudah punya akun?{" "}
              <Link to="/login" className="text-blue-600 font-black hover:underline underline-offset-4">
                LOGIN DI SINI
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;