import { useState, useEffect } from "react";
import { api } from "../../api";
import { AdminNav } from "./AdminDashboard";
import Swal from "sweetalert2";
import { Eye, X, CheckCircle, XCircle, Clock } from "lucide-react";

const ManageOrders = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTrx, setSelectedTrx] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res = await api.get("/transaction"); 
      const data = res.data?.data || [];
      setTransactions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Gagal load transaksi:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTransactions(); }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      await api.put(`/transaction/${id}`, { status: newStatus }); 
      Swal.fire({
        title: "Berhasil",
        text: `Pesanan statusnya kini: ${newStatus}`,
        icon: "success",
        confirmButtonColor: "#2563eb"
      });
      fetchTransactions();
      setShowModal(false);
    } catch (error) {
      Swal.fire("Gagal", "Gagal update status", "error");
    }
  };

  // Helper untuk warna badge status yang lebih hidup
  const getStatusStyle = (status) => {
    switch (status) {
      case 'SUCCESS': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'PENDING': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'CANCELLED': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav />
      <div className="container mx-auto p-4 md:p-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 uppercase tracking-tight">Riwayat Transaksi</h1>
          <p className="text-slate-500 text-sm font-medium">Pantau dan kelola status pembayaran masuk.</p>
        </div>
        
        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-400 font-black uppercase text-[10px] tracking-widest border-b">
                <tr>
                  <th className="p-5">ID Order</th>
                  <th className="p-5">Waktu</th>
                  <th className="p-5">Total</th>
                  <th className="p-5 hidden sm:table-cell">Status</th>
                  <th className="p-5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((trx) => (
                  <tr key={trx.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-5 font-mono font-bold text-blue-600">
                      #{trx.id.substring(0, 8).toUpperCase()}
                    </td>
                    <td className="p-5 text-slate-500">
                      <div className="font-bold text-slate-700">{new Date(trx.dates).toLocaleDateString('id-ID')}</div>
                      <div className="text-[10px]">{new Date(trx.dates).toLocaleTimeString('id-ID')} WIB</div>
                    </td>
                    <td className="p-5 font-black text-slate-800">
                      Rp {trx.totalPay?.toLocaleString('id-ID')}
                    </td>
                    <td className="p-5 hidden sm:table-cell">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black border ${getStatusStyle(trx.status)}`}>
                        {trx.status}
                      </span>
                    </td>
                    <td className="p-5 text-center">
                      <button 
                        onClick={() => { setSelectedTrx(trx); setShowModal(true); }}
                        className="bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2 mx-auto"
                      >
                        <Eye size={14} /> <span className="hidden md:inline">Detail</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {transactions.length === 0 && !loading && (
            <div className="p-20 text-center text-slate-400 font-bold uppercase tracking-widest text-xs italic">
              Belum ada data transaksi masuk
            </div>
          )}
        </div>

        {/* MODAL DETAIL RESPONSIVE */}
        {showModal && selectedTrx && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[2.5rem] w-full max-w-xl p-6 md:p-10 shadow-2xl animate-in zoom-in duration-300">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Struk Digital</h3>
                  <p className="text-xs text-slate-400 font-mono">ID: {selectedTrx.id}</p>
                </div>
                <button 
                  onClick={() => setShowModal(false)} 
                  className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl text-slate-400 hover:text-slate-800 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4 mb-8 border-y border-dashed border-slate-200 py-6 overflow-y-auto max-h-[40vh] custom-scrollbar">
                {selectedTrx.detail && selectedTrx.detail.length > 0 ? (
                  selectedTrx.detail.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start gap-4">
                      <div className="min-w-0">
                        <p className="font-black text-slate-700 uppercase text-sm truncate">{item.medicine?.name || "Obat dihapus"}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                          {item.qty} x Rp {item.price?.toLocaleString()}
                        </p>
                      </div>
                      <p className="font-black text-slate-800 text-sm whitespace-nowrap">
                        Rp {(item.qty * item.price).toLocaleString()}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-slate-400 py-4 italic">Rincian item kosong</p>
                )}
              </div>

              <div className="flex justify-between items-center mb-8 px-2">
                <span className="text-slate-400 font-black uppercase text-xs">Total Pembayaran</span>
                <span className="text-2xl font-black text-blue-600 tracking-tighter">
                  Rp {selectedTrx.totalPay?.toLocaleString()}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  disabled={selectedTrx.status === "SUCCESS"}
                  onClick={() => updateStatus(selectedTrx.id, "SUCCESS")}
                  className={`flex items-center justify-center gap-2 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 ${
                    selectedTrx.status === "SUCCESS" 
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                    : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xl shadow-emerald-100"
                  }`}
                >
                  <CheckCircle size={18} /> Setujui
                </button>
                <button 
                  disabled={selectedTrx.status === "CANCELLED"}
                  onClick={() => updateStatus(selectedTrx.id, "CANCELLED")}
                  className={`flex items-center justify-center gap-2 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 ${
                    selectedTrx.status === "CANCELLED" 
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                    : "bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-100"
                  }`}
                >
                  <XCircle size={18} /> Batalkan
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageOrders;