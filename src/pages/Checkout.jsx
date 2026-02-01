import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { api } from "../api"; 
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";
import { CreditCard, ShieldCheck, ChevronLeft, PackageCheck } from "lucide-react";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const receivedState = location.state;

  const [items, setItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (receivedState && receivedState.items && receivedState.items.length > 0) {
      setItems(receivedState.items);
      setTotalPrice(receivedState.totalAmount);
    } else {
      Swal.fire("Data Kosong", "Tidak ada barang yang akan dibayar.", "warning")
        .then(() => navigate("/cart"));
    }
  }, [receivedState, navigate]);

  const handlePayment = async () => {
    setLoading(true);
    try {
      const payload = {
        items: items.map(item => ({
          medicineId: item.medicineId || item.id,
          qty: item.qty || item.quantity
        })),
        totalPrice: totalPrice + 2000 // Menambahkan biaya layanan
      };

      const res = await api.post("/transaction", payload);

      if (res.data.status === "success") {
        Swal.fire({
            title: "Pembayaran Berhasil!",
            text: "Terima kasih telah berbelanja.",
            icon: "success",
            timer: 2000,
            showConfirmButton: false
        }).then(() => {
            if (receivedState && !receivedState.isDirectBuy) {
                localStorage.removeItem("cart");
            }
            navigate("/orders");
        });
      }
    } catch (err) {
      Swal.fire("Gagal", err.response?.data?.error || "Terjadi kesalahan transaksi", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <Navbar />
      
      <div className="container mx-auto px-4 py-6 max-w-5xl">
        {/* Header Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold mb-6 transition-colors"
        >
          <ChevronLeft size={20} /> Kembali
        </button>

        <h1 className="text-2xl md:text-3xl font-black text-slate-800 mb-8 uppercase tracking-tight">
          Penyelesaian Pesanan
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* Kolom Kiri: Rincian Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-5 md:p-8 rounded-[2rem] shadow-sm border border-slate-100">
              <h3 className="font-bold text-lg text-slate-800 mb-6 flex items-center gap-2">
                 <PackageCheck className="text-blue-600" size={24}/> 
                 Items yang dipesan
              </h3>
              
              <div className="divide-y divide-slate-100">
                {items.length > 0 ? (
                  items.map((item, idx) => (
                    <div key={idx} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                      {/* Thumbnail Produk */}
                      <div className="w-20 h-20 md:w-24 md:h-24 bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 flex-shrink-0 flex items-center justify-center">
                         {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                         ) : (
                            <div className="text-[10px] font-bold text-slate-300">NO IMAGE</div>
                         )}
                      </div>
                      
                      {/* Deskripsi Produk */}
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <h4 className="font-black text-slate-700 text-sm md:text-base leading-tight uppercase truncate max-w-[180px] md:max-w-none">
                            {item.name}
                          </h4>
                          <p className="text-slate-400 text-xs font-bold mt-1 uppercase">
                            Jumlah: {item.qty || item.quantity} pcs
                          </p>
                        </div>
                        <p className="font-black text-blue-600 text-sm md:text-base">
                          Rp {(item.price * (item.qty || item.quantity)).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-10 text-center animate-pulse text-slate-300 font-bold uppercase tracking-widest text-xs">
                    Memverifikasi pesanan...
                  </div>
                )}
              </div>
            </div>

            {/* Jaminan Keamanan (Mobile Only Visible) */}
            <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 md:hidden">
              <ShieldCheck className="text-emerald-500 flex-shrink-0" size={24} />
              <p className="text-[10px] text-emerald-700 font-bold leading-tight">
                Pembayaran Anda dienkripsi dan aman. Obat yang kami jual 100% asli dari apotek resmi.
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Ringkasan & Tombol Bayar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-blue-50 lg:sticky lg:top-24">
              <h3 className="font-black text-xl text-slate-800 mb-6 uppercase tracking-wider">Ringkasan</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                  <span>Harga Barang</span>
                  <span className="text-slate-700">Rp {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-tighter">
                  <span>Biaya Layanan & Admin</span>
                  <span className="text-slate-700">Rp 2.000</span>
                </div>
                
                <div className="pt-4 border-t border-dashed border-slate-200 flex justify-between items-center">
                  <span className="font-black text-slate-800 text-sm md:text-base uppercase">Total Tagihan</span>
                  <span className="text-2xl font-black text-blue-600 tracking-tighter">
                    Rp {(totalPrice + 2000).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Tombol Bayar Utama */}
              <button 
                onClick={handlePayment}
                disabled={loading || items.length === 0}
                className={`w-full py-5 rounded-3xl text-white font-black text-sm uppercase tracking-widest shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
                    loading || items.length === 0 
                    ? "bg-slate-200 cursor-not-allowed text-slate-400 shadow-none" 
                    : "bg-blue-600 hover:bg-blue-700 shadow-blue-200"
                }`}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Memproses...
                  </span>
                ) : (
                  <> <CreditCard size={20} /> Bayar Sekarang </>
                )}
              </button>

              <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                <ShieldCheck size={14} /> Transaksi Terenkripsi
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;