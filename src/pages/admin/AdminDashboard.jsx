import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api"; 
import { 
  Package, ShoppingCart, DollarSign, LogOut, ArrowLeft, 
  AlertTriangle, RefreshCcw, Menu, X 
} from "lucide-react";
import Logo from "../../components/Logo";
// --- NAVBAR RESPONSIVE ---
export const AdminNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-900 text-white p-4 sticky top-0 z-50 shadow-lg border-b border-slate-800">
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-6">
            {/* INTEGRASI LOGO BARU */}
            <Logo light={true} />
            
            <div className="h-8 w-px bg-slate-700 hidden md:block"></div> {/* Separator */}
            
            <Link to="/" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold transition border border-slate-700">
              <ArrowLeft size={14} /> <span className="hidden xs:inline">Ke Toko</span>
            </Link>
          </div>

          {/* Hamburger Menu (Mobile Only) */}
          <button className="md:hidden p-2 hover:bg-slate-800 rounded-xl transition" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-xs font-black uppercase tracking-widest">
            <Link to="/admin" className="text-blue-400 border-b-2 border-blue-400 pb-1">Dashboard</Link>
            <Link to="/admin/medicines" className="text-slate-400 hover:text-white transition">Obat</Link>
            <Link to="/admin/orders" className="text-slate-400 hover:text-white transition">Transaksi</Link>
            <button 
              onClick={() => { localStorage.removeItem("token"); window.location.href="/login"; }} 
              className="text-red-400 flex gap-2 items-center hover:text-red-300 transition"
            >
              <LogOut size={14}/> Keluar
            </button>
          </div>
        </div>

        {/* Mobile Menu (Dropdown) */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-2 border-t border-slate-800 flex flex-col gap-2 pt-4 animate-in slide-in-from-top duration-300">
            <Link to="/admin" onClick={() => setIsOpen(false)} className="bg-blue-600/10 text-blue-400 p-3 rounded-xl font-bold flex items-center gap-3 text-sm">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div> Dashboard
            </Link>
            <Link to="/admin/medicines" onClick={() => setIsOpen(false)} className="p-3 text-slate-300 hover:text-white text-sm font-bold">Manajemen Obat</Link>
            <Link to="/admin/orders" onClick={() => setIsOpen(false)} className="p-3 text-slate-300 hover:text-white text-sm font-bold">Manajemen Transaksi</Link>
            <button 
              onClick={() => { localStorage.removeItem("token"); window.location.href="/login"; }} 
              className="text-red-400 font-bold p-3 flex gap-2 items-center text-sm border-t border-slate-800 mt-2"
            >
              <LogOut size={16}/> Keluar Aplikasi
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
// --- STAT CARD (Adjusted Padding) ---
const StatCard = ({ title, value, icon: Icon, color, subtext }) => (
  <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 md:gap-5 transition-transform hover:scale-[1.02]">
    <div className={`p-3 md:p-4 rounded-xl ${color} text-white shadow-lg`}>
      <Icon size={24} className="md:w-7 md:h-7" />
    </div>
    <div className="min-w-0">
      <p className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-wider truncate">{title}</p>
      <h3 className="text-xl md:text-2xl font-black text-slate-800 mt-1 truncate">{value}</h3>
      {subtext && <p className="text-[10px] md:text-xs text-slate-500 mt-1 font-medium truncate">{subtext}</p>}
    </div>
  </div>
);

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [rawMedicines, setRawMedicines] = useState([]);
  const [rawTransactions, setRawTransactions] = useState([]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [resMed, resTrx] = await Promise.all([
        api.get("/medicines"),
        api.get("/transaction")
      ]);
      let meds = resMed.data?.data?.medicines || resMed.data?.data || (Array.isArray(resMed.data) ? resMed.data : []);
      let trxs = resTrx.data?.data?.transactions || resTrx.data?.data || (Array.isArray(resTrx.data) ? resTrx.data : []);
      setRawMedicines(Array.isArray(meds) ? meds : []);
      setRawTransactions(Array.isArray(trxs) ? trxs : []);
    } catch (err) {
      console.error("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const stats = useMemo(() => {
    const successTrx = rawTransactions.filter(t => t.status === 'SUCCESS');
    const totalRevenue = successTrx.reduce((acc, curr) => acc + (curr.totalPay || 0), 0);
    const lowStock = rawMedicines.filter(m => m.stock <= 5);
    return { totalRevenue, countTrx: rawTransactions.length, countMed: rawMedicines.length, lowStock };
  }, [rawMedicines, rawTransactions]);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
      <RefreshCcw className="animate-spin text-blue-500" size={32}/>
      <p className="text-slate-400 font-bold animate-pulse">Menghubungkan ke database...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <AdminNav />
      <div className="container mx-auto p-4 md:p-8">
        {/* Header Responsive */}
        <div className="mb-6 md:mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">Dashboard</h1>
            <p className="text-slate-500 text-sm md:text-base font-medium">Pantau aktivitas apotek Anda secara real-time.</p>
          </div>
          <button 
            onClick={loadData} 
            className="w-full sm:w-auto bg-white hover:bg-slate-50 px-4 py-2.5 rounded-xl text-sm font-bold border border-slate-200 flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
          >
            <RefreshCcw size={16}/> Segarkan Data
          </button>
        </div>

        {/* Statistik Grid: 1 Kolom HP, 2 Kolom Tablet, 4 Kolom Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
          <StatCard title="Total Omzet" value={`Rp ${stats.totalRevenue.toLocaleString()}`} icon={DollarSign} color="bg-emerald-500" subtext="Hanya status Lunas" />
          <StatCard title="Total Transaksi" value={stats.countTrx} icon={ShoppingCart} color="bg-blue-500" subtext="Semua riwayat" />
          <StatCard title="Data Produk" value={stats.countMed} icon={Package} color="bg-indigo-500" subtext="Item terdaftar" />
          <StatCard title="Stok Kritis" value={stats.lowStock.length} icon={AlertTriangle} color={stats.lowStock.length > 0 ? "bg-rose-500" : "bg-slate-400"} subtext="Perlu restock segera" />
        </div>

        {/* List Stok Kritis Responsive Grid */}
        {stats.lowStock.length > 0 && (
          <div className="bg-white p-5 md:p-8 rounded-3xl shadow-sm border border-slate-200">
             <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-rose-100 text-rose-600 rounded-lg">
                  <AlertTriangle size={24} />
                </div>
                <h3 className="font-bold text-lg md:text-xl text-slate-800">Perhatian: Stok Menipis</h3>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {stats.lowStock.map(m => (
                   <div key={m.id} className="group p-4 bg-slate-50 hover:bg-rose-50 border border-slate-100 hover:border-rose-200 rounded-2xl transition-all flex justify-between items-center">
                      <div className="min-w-0">
                        <p className="font-bold text-slate-700 text-sm md:text-base truncate">{m.name}</p>
                        <p className="text-[10px] uppercase font-black text-slate-400 group-hover:text-rose-400 tracking-tighter">ID: {m.id.substring(0,8)}</p>
                      </div>
                      <div className="bg-white px-3 py-1.5 rounded-xl text-rose-600 font-black text-xs md:text-sm border border-rose-100 shadow-sm">
                        Sisa: {m.stock}
                      </div>
                   </div>
                ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;