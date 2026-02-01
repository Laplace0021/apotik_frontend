import { useState, useEffect } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Package, Calendar, ChevronRight, ShoppingBag, Clock } from "lucide-react";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/transaction/me") 
      .then((res) => {
        const data = res.data.data || [];
        // Urutkan transaksi terbaru di paling atas
        setOrders(Array.isArray(data) ? data.sort((a,b) => new Date(b.dates) - new Date(a.dates)) : []);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Helper untuk warna status yang lebih menarik
  const getStatusColor = (status) => {
    switch (status) {
      case 'SUCCESS': return 'bg-emerald-100 text-emerald-600 border-emerald-200';
      case 'PENDING': return 'bg-amber-100 text-amber-600 border-amber-200';
      case 'CANCELLED': return 'bg-rose-100 text-rose-600 border-rose-200';
      default: return 'bg-slate-100 text-slate-500 border-slate-200';
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="flex flex-col items-center justify-center pt-32 gap-4">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 font-black text-xs uppercase tracking-widest">Memuat Riwayat...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 flex items-center gap-3 tracking-tight">
            <Package className="text-blue-600" size={32} /> PESANAN SAYA
          </h1>
          <div className="hidden md:block text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase">Total Pesanan</p>
            <p className="text-lg font-black text-blue-600 leading-none">{orders.length}</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm text-center border border-slate-100">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
               <ShoppingBag className="text-slate-200" size={40} />
            </div>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Belum ada pesanan</h2>
            <p className="text-slate-500 text-sm mb-8">Sepertinya kamu belum pernah berbelanja di sini.</p>
            <button 
              onClick={() => navigate("/")}
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              Mulai Belanja
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order?.id} className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden transition-all hover:shadow-md group">
                
                {/* Header: ID & Status */}
                <div className="px-6 py-4 border-b border-slate-50 flex flex-wrap justify-between items-center gap-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-50 p-2 rounded-xl text-blue-600">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase leading-none">ID Transaksi</p>
                      <p className="text-sm font-bold text-slate-700 font-mono">#{order?.id?.substring(0, 8).toUpperCase()}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase border ${getStatusColor(order?.status)}`}>
                    {order?.status}
                  </span>
                </div>

                {/* Body: Item List */}
                <div className="p-6 space-y-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar size={14} className="text-slate-400" />
                    <span className="text-xs font-bold text-slate-500">
                      {new Date(order?.dates).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {order?.detail?.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center group/item">
                        <div className="flex gap-4 items-center min-w-0">
                          <div className="w-12 h-12 bg-slate-50 rounded-2xl flex-shrink-0 flex items-center justify-center border border-slate-100 overflow-hidden">
                            {item?.medicine?.image ? (
                               <img src={item.medicine.image} className="w-full h-full object-cover p-1 group-hover/item:scale-110 transition-transform" alt="" />
                            ) : <Package className="text-slate-200" size={20} />}
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-slate-800 text-sm truncate uppercase tracking-tight">
                              {item?.medicine?.name || "Produk Terhapus"}
                            </h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">
                              {item?.qty} Item <span className="mx-1">•</span> Rp {item?.price?.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <p className="font-black text-slate-700 text-sm whitespace-nowrap ml-4">
                          Rp {(item?.qty * item?.price).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Total */}
                <div className="px-6 py-5 bg-slate-50 border-t border-slate-100 flex justify-between items-center group-hover:bg-blue-600 transition-colors duration-500">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-blue-100 transition-colors">Total Pembayaran</span>
                    <span className="text-xl font-black text-blue-600 group-hover:text-white transition-colors tracking-tighter">
                      Rp {order?.totalPay?.toLocaleString()}
                    </span>
                  </div>
                  <ChevronRight className="text-slate-300 group-hover:text-white transition-all transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;