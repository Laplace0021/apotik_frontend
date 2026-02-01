import { useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Logo from "./Logo"; // Menggunakan komponen Logo gambar yang sudah dibuat
import {
  Search,
  ShoppingCart,
  LogOut,
  User,
  History,
  LayoutDashboard,
  ArrowLeft,
} from "lucide-react";

const Navbar = ({ setSearch }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // --- LOGIKA PENGECEKAN ROLE ---
  const rawRole = user?.role || user?.data?.role || user?.roles || "";
  const cleanRole = String(rawRole).trim().toLowerCase();
  const isAdmin = cleanRole === "admin";

  // Tombol Back muncul jika kita TIDAK di halaman utama ("/")
  const showBackButton = location.pathname !== "/";

  return (
    <nav className="bg-white border-b border-gray-200 px-4 md:px-6 py-4 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto flex justify-between items-center gap-4 md:gap-6">
        
        {/* 1. LOGO & BACK BUTTON */}
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          {showBackButton && (
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-1 text-slate-500 hover:text-blue-600 font-bold transition text-sm pr-2 border-r border-slate-200"
            >
              <ArrowLeft size={20} />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}

          {/* Pemanggilan Komponen Logo Gambar */}
          <Logo />
        </div>

        {/* 2. SEARCH BAR (Hanya muncul di halaman Home) */}
        {setSearch && location.pathname === "/" && (
          <div className="flex-1 max-w-md relative hidden md:block group">
            <input
              type="text"
              placeholder="Cari obat, vitamin..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-100 px-5 py-2.5 pl-11 rounded-2xl border-none focus:ring-2 focus:ring-blue-400 outline-none text-slate-700 transition shadow-inner text-sm focus:bg-white"
            />
            <Search className="absolute left-4 top-2.5 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          </div>
        )}

        {/* 3. MENU AKSI (Kanan) */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          {user ? (
            <>
              {/* Panel Admin (Hanya muncul jika Role = Admin) */}
              {isAdmin && (
                <Link
                  to="/admin"
                  className="bg-amber-500 hover:bg-amber-600 text-white px-3 md:px-4 py-2 rounded-xl font-black text-[10px] md:text-xs flex items-center gap-2 shadow-lg shadow-amber-100 transition active:scale-95"
                >
                  <LayoutDashboard size={14} /> <span className="hidden xs:inline">ADMIN PANEL</span>
                </Link>
              )}

              {/* Menu Standar Pelanggan */}
              {!isAdmin && (
                <div className="flex items-center gap-1 md:gap-2">
                  <Link
                    to="/orders"
                    className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition"
                    title="Riwayat Pesanan"
                  >
                    <History size={20} />
                  </Link>

                  <Link
                    to="/cart"
                    className="relative p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition"
                    title="Keranjang"
                  >
                    <ShoppingCart size={20} />
                    <span className="absolute top-1 right-1 bg-rose-500 text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                      !
                    </span>
                  </Link>
                </div>
              )}

              <div className="h-6 w-px bg-gray-200 mx-1 hidden xs:block"></div>

              {/* Tombol Logout */}
              <button
                onClick={logout}
                className="flex items-center gap-2 bg-rose-50 text-rose-600 px-3 md:px-4 py-2 rounded-xl font-bold text-xs hover:bg-rose-100 transition active:scale-95"
              >
                <LogOut size={16} />
                <span className="hidden lg:inline uppercase tracking-widest">Logout</span>
              </button>
            </>
          ) : (
            /* Jika Belum Login */
            <Link
              to="/login"
              className="flex items-center gap-2 bg-slate-900 text-white px-5 md:px-7 py-2.5 rounded-2xl font-black text-xs hover:bg-slate-800 transition shadow-xl shadow-slate-200 active:scale-95 uppercase tracking-widest"
            >
              <User size={16} /> Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;