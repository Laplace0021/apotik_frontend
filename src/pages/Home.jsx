import { useState, useEffect } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { 
  LayoutGrid, Activity, Microscope, Droplets, Wind, Pill, ShieldCheck, ChevronRight 
} from "lucide-react";

const DEFAULT_IMAGE = "https://placehold.co/400x400/f1f5f9/475569?text=Obat+Generic";

const Home = () => {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua Obat");

  useEffect(() => {
    fetchMedicines();
  }, [search, selectedCategory]);

  const fetchMedicines = async () => {
    try {
      let url = `/medicines?search=${search}`;
      if (selectedCategory !== "Semua Obat") {
        url += `&category=${selectedCategory}`;
      }
      const res = await api.get(url);
      // Menangani berbagai kemungkinan struktur data dari backend
      const data = res.data.data?.medicines || res.data.data || [];
      setMedicines(data);
    } catch (error) {
      console.error("Gagal ambil data:", error);
    }
  };

  const categories = [
    { icon: LayoutGrid, label: "Semua Obat" },
    { icon: Activity, label: "Analgesik & Antipiretik" },
    { icon: Microscope, label: "Antibiotik" },
    { icon: Droplets, label: "Antihistamin / Alergi" },
    { icon: Wind, label: "Flu & Batuk" },
    { icon: Pill, label: "Pencernaan" },
    { icon: ShieldCheck, label: "Vitamin & Suplemen" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <Navbar setSearch={setSearch} />

      {/* MOBILE CATEGORIES: Slider horizontal hanya muncul di layar kecil */}
      <div className="lg:hidden bg-white border-b sticky top-[64px] z-30 shadow-sm overflow-x-auto no-scrollbar">
        <div className="flex whitespace-nowrap p-4 gap-3">
          {categories.map((item, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(item.label)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategory === item.label 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                : 'bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <item.icon size={14} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="container mx-auto flex flex-col lg:flex-row pt-6 px-4 gap-8">
        
        {/* DESKTOP SIDEBAR: Tetap ada di layar besar */}
        <aside className="w-72 hidden lg:block flex-shrink-0">
          <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-slate-100 sticky top-24">
            <h3 className="font-black text-slate-800 mb-6 px-2 uppercase tracking-widest text-xs flex items-center gap-2">
              <div className="w-1 h-4 bg-blue-600 rounded-full"></div> Kategori Obat
            </h3>
            <ul className="space-y-2">
              {categories.map((item, i) => (
                <li 
                  key={i} 
                  onClick={() => setSelectedCategory(item.label)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-2xl cursor-pointer transition-all duration-300 text-sm font-bold ${
                    selectedCategory === item.label 
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-100 -translate-y-1' 
                    : 'text-slate-500 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  <item.icon size={18} className={selectedCategory === item.label ? 'text-white' : 'text-slate-400'} />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* MAIN GRID */}
        <main className="flex-1">
          {/* Judul Halaman / Breadcrumb */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-black text-slate-800 uppercase tracking-tight">
              {selectedCategory}
            </h2>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border">
              {medicines.length} Produk
            </span>
          </div>

          {medicines.length === 0 ? (
            <div className="bg-white p-20 rounded-[2rem] text-center border-2 border-dashed border-slate-200">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                 <LayoutGrid className="text-slate-200" size={40} />
              </div>
              <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Tidak ada produk ditemukan</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {medicines.map((med) => (
                <div key={med.id} className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-100 transition-all duration-500 border border-slate-100 flex flex-col h-full">
                  
                  {/* Foto Produk */}
                  <div className="h-48 bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
                    <img 
                      src={med.image && med.image !== "default.png" ? med.image : DEFAULT_IMAGE} 
                      className="h-full object-contain group-hover:scale-110 transition duration-700 mix-blend-multiply" 
                      alt={med.name}
                    />
                    {/* Badge Stock (Opsional) */}
                    {med.stock <= 5 && (
                      <div className="absolute top-4 left-4 bg-rose-500 text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-lg">
                        STOK TERBATAS
                      </div>
                    )}
                  </div>

                  {/* Informasi Produk */}
                  <div className="p-5 flex flex-col flex-1 bg-white border-t border-slate-50">
                    <h3 className="font-black text-slate-800 text-sm md:text-base leading-tight uppercase mb-2 truncate">
                      {med.name}
                    </h3>
                    
                    <p className="text-[11px] text-slate-400 font-medium mb-4 line-clamp-2 min-h-[32px]">
                      {med.indication || "Gunakan sesuai dengan petunjuk dokter atau apoteker."}
                    </p>

                    <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between gap-2">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Harga</span>
                          <span className="text-blue-600 font-black text-sm md:text-base tracking-tighter">
                             Rp {med.price?.toLocaleString()}
                          </span>
                       </div>
                       <Link 
                         to={`/medicine/${med.id}`}
                         className="flex items-center justify-center w-10 h-10 md:w-auto md:px-5 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 group-hover:translate-x-1"
                       >
                         <span className="hidden md:inline text-[11px] font-black uppercase tracking-widest">Detail</span>
                         <ChevronRight size={18} className="md:hidden" />
                       </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Home;