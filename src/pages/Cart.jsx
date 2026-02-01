import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Trash2, ShoppingBag, CreditCard, ChevronLeft } from "lucide-react";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(items);
  }, []);

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalHarga = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    const itemsToSend = cartItems.map(item => ({
      medicineId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      qty: item.qty
    }));

    navigate("/checkout", { 
      state: { 
        items: itemsToSend,
        totalAmount: totalHarga
      } 
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-10">
      <Navbar />
      
      <div className="container mx-auto px-4 py-6 max-w-5xl">
        {/* Header Responsif */}
        <header className="flex items-center justify-between mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3">
            <button onClick={() => navigate("/")} className="md:hidden p-2 -ml-2">
              <ChevronLeft size={24} />
            </button>
            <h1 className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2">
              <ShoppingBag className="text-blue-600 hidden xs:block" size={24} /> 
              KERANJANG
            </h1>
          </div>
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">
            {cartItems.length} Produk
          </span>
        </header>

        {cartItems.length === 0 ? (
          <div className="bg-white p-10 md:p-16 rounded-3xl shadow-sm text-center border border-slate-100">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="text-slate-300" size={40} />
            </div>
            <h2 className="text-lg font-bold text-slate-700 mb-2">Wah, keranjangmu kosong</h2>
            <p className="text-slate-500 text-sm mb-8">Yuk, cari obat atau kebutuhan kesehatanmu sekarang!</p>
            <button 
              onClick={() => navigate("/")} 
              className="w-full md:w-auto bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              BELANJA SEKARANG
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
            
            {/* List Barang - Full width on Mobile */}
            <div className="lg:flex-1 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white p-3 md:p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3 md:gap-5 group transition-all hover:border-blue-200">
                  {/* Gambar - Lebih kecil di Mobile */}
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-slate-50 rounded-xl flex-shrink-0 flex items-center justify-center border border-slate-50 overflow-hidden">
                    {item.image ? (
                      <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                    ) : (
                      <ShoppingBag className="text-slate-200" size={24} />
                    )}
                  </div>

                  {/* Info Produk */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-800 text-sm md:text-base leading-tight truncate uppercase">
                      {item.name}
                    </h3>
                    <p className="text-blue-600 font-black text-sm mt-1">
                      Rp {item.price.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] md:text-xs font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
                        Jumlah: {item.qty}
                      </span>
                    </div>
                  </div>

                  {/* Tombol Hapus */}
                  <button 
                    onClick={() => removeItem(item.id)} 
                    className="p-2.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all active:scale-90"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>

            {/* Sidebar Ringkasan - Fixed at bottom on Mobile, Sidebar on Desktop */}
            <div className="lg:w-80 xl:w-96">
              <div className="bg-white p-5 md:p-6 rounded-3xl shadow-xl lg:shadow-sm border border-slate-100 lg:sticky lg:top-24">
                <h2 className="hidden lg:block font-bold text-slate-800 mb-5 border-b pb-4 text-sm uppercase tracking-wider">
                  Ringkasan Pesanan
                </h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-xs md:text-sm text-slate-500">
                    <span>Subtotal ({cartItems.length} Produk)</span>
                    <span className="font-bold text-slate-700 font-mono">Rp {totalHarga.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm text-slate-500">
                    <span>Biaya Layanan</span>
                    <span className="text-emerald-500 font-bold uppercase text-[10px]">Gratis</span>
                  </div>
                  
                  <div className="border-t border-dashed pt-4 flex justify-between items-center">
                    <span className="font-bold text-slate-800 text-sm">Total Bayar</span>
                    <span className="text-xl md:text-2xl text-blue-600 font-black font-mono">
                      Rp {totalHarga.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Tombol Checkout - Full width & Menarik */}
                <button 
                  onClick={handleCheckout}
                  className="w-full py-4 md:py-5 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-100 flex items-center justify-center gap-3 transition-all hover:bg-blue-700 active:scale-95 text-sm tracking-widest"
                >
                  <CreditCard size={18} /> CHECKOUT SEKARANG
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;