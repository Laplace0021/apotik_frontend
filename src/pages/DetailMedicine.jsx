import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api, getClassColor } from "../api";
import Swal from "sweetalert2";
import Navbar from "../components/Navbar";
import { ShoppingCart, CreditCard, Plus, Minus, ArrowLeft, ShieldCheck } from "lucide-react";

const DetailMedicine = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [med, setMed] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/medicines/${id}`)
      .then((res) => {
        const data = res.data.data?.medicine || res.data.data;
        setMed(data);
      })
      .catch((err) => {
        console.error("Gagal mengambil detail:", err);
        Swal.fire("Error", "Gagal memuat data obat", "error");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const addToCart = () => {
    if (!med) return;
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItemIndex = cart.findIndex((item) => item.id === med.id);

    if (existingItemIndex > -1) {
      cart[existingItemIndex].qty += qty;
    } else {
      cart.push({
        id: med.id,
        name: med.name,
        price: med.price,
        image: med.image,
        qty: qty,
        stock: med.stock
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    Swal.fire({
      title: "Berhasil!",
      text: "Obat dimasukkan ke keranjang.",
      icon: "success",
      timer: 1500,
      showConfirmButton: false
    });
  };

  const handleBuyNow = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      return Swal.fire("Akses Ditolak", "Silakan login untuk membeli", "warning");
    }
    if (!med) return;

    const directItem = {
      medicineId: med.id,
      name: med.name,
      price: med.price,
      image: med.image,
      qty: qty,
      subtotal: med.price * qty
    };

    navigate("/checkout", { 
      state: { 
        isDirectBuy: true, 
        items: [directItem], 
        totalAmount: directItem.subtotal 
      } 
    });
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="flex flex-col justify-center items-center h-[60vh] gap-4">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-bold text-slate-400">Menyiapkan rincian obat...</p>
      </div>
    </div>
  );

  if (!med) return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="text-center p-20">
        <h2 className="text-2xl font-black text-rose-500">OBAT TIDAK DITEMUKAN</h2>
        <button onClick={() => navigate("/")} className="mt-4 text-blue-600 font-bold underline">Kembali ke Beranda</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-12">
      <Navbar />
      
      <div className="container mx-auto px-4 py-6">
        {/* Tombol Kembali (Mobile Friendly) */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-slate-500 font-bold mb-6 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={18} /> Kembali
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Kolom Gambar (Sticky di Layar Besar) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-[2.5rem] p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center justify-center aspect-square md:h-[500px] overflow-hidden">
               {med?.image && med?.image !== "default.png" ? (
                  <img src={med.image} alt={med.name} className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
               ) : (
                  <div className="text-slate-200 text-3xl font-black uppercase tracking-widest text-center">
                    Gamba Tidak Tersedia
                  </div>
               )}
            </div>
          </div>

          {/* Kolom Informasi & Aksi */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
              {/* Badge & Title */}
              <div className="mb-6">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-sm ${getClassColor(med?.drug_class)}`}>
                  {med?.drug_class?.replace(/_/g, " ")}
                </span>
                <h1 className="text-3xl md:text-4xl font-black text-slate-800 mt-4 leading-tight uppercase italic tracking-tighter">
                  {med?.name}
                </h1>
                <div className="flex items-center gap-2 mt-2">
                  <ShieldCheck size={16} className="text-emerald-500" />
                  <p className="text-emerald-600 font-bold text-xs uppercase tracking-wider">Obat Terverifikasi & Asli</p>
                </div>
              </div>

              {/* Harga & Stok */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 border-y border-dashed border-slate-200">
                <p className="text-4xl font-black text-blue-600 tracking-tighter">
                  Rp {med?.price?.toLocaleString()}
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Ketersediaan:</span>
                  <span className={`font-black text-sm ${med?.stock > 0 ? "text-emerald-500" : "text-rose-500"}`}>
                    {med?.stock > 0 ? `${med?.stock} UNIT` : "HABIS"}
                  </span>
                </div>
              </div>

              {/* Deskripsi/Rincian */}
              <div className="pt-6 space-y-6">
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <div className="w-1.5 h-4 bg-blue-600 rounded-full"></div> Indikasi Umum
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{med?.indication || "Informasi indikasi belum tersedia."}</p>
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <div className="w-1.5 h-4 bg-blue-600 rounded-full"></div> Dosis & Aturan Pakai
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{med?.dosage || "Konsultasikan dengan apoteker atau dokter."}</p>
                </div>
              </div>
            </div>

            {/* Panel Aksi (Desktop) - Hidden on Mobile Below */}
            <div className="hidden md:block bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
              <div className="flex items-center gap-6">
                <div className="flex items-center bg-slate-50 p-1.5 rounded-2xl border border-slate-200">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="p-3 bg-white text-slate-600 rounded-xl shadow-sm active:scale-90 transition-transform"><Minus size={18}/></button>
                  <input type="number" value={qty} readOnly className="w-14 text-center font-black text-lg bg-transparent" />
                  <button onClick={() => setQty(q => Math.min(med?.stock || 1, q + 1))} className="p-3 bg-white text-slate-600 rounded-xl shadow-sm active:scale-90 transition-transform"><Plus size={18}/></button>
                </div>
                <button onClick={addToCart} className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border-2 border-blue-600 text-blue-600 font-black uppercase text-xs tracking-widest hover:bg-blue-50 transition-all active:scale-95">
                  <ShoppingCart size={20} /> Tambah Keranjang
                </button>
              </div>
              <button 
                onClick={handleBuyNow}
                disabled={med?.stock === 0}
                className={`w-full mt-4 py-5 rounded-[1.5rem] text-white font-black text-sm tracking-[0.2em] shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
                  med?.stock === 0 ? "bg-slate-300 cursor-not-allowed shadow-none" : "bg-blue-600 hover:bg-blue-700 shadow-blue-200"
                }`}
              >
                <CreditCard size={20} /> {med?.stock === 0 ? "STOK HABIS" : "BELI SEKARANG"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Bar (Mobile Only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-slate-100 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-50 animate-in slide-in-from-bottom duration-500">
        <div className="flex gap-3">
          <button 
            onClick={addToCart}
            className="p-4 rounded-2xl border-2 border-blue-600 text-blue-600 active:scale-90 transition-transform"
          >
            <ShoppingCart size={24} />
          </button>
          <button 
            onClick={handleBuyNow}
            disabled={med?.stock === 0}
            className={`flex-1 py-4 rounded-2xl text-white font-black text-xs tracking-widest transition-all active:scale-95 ${
              med?.stock === 0 ? "bg-slate-300" : "bg-blue-600 shadow-lg shadow-blue-100"
            }`}
          >
            {med?.stock === 0 ? "STOK HABIS" : "BELI SEKARANG"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailMedicine;