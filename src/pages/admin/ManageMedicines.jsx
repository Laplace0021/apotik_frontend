import { useState, useEffect } from "react";
import { api } from "../../api";
import { AdminNav } from "./AdminDashboard";
import Swal from "sweetalert2";
import { 
  Plus, Trash2, Edit3, Image as ImageIcon, X, 
  Link as LinkIcon, Info, ClipboardList, User 
} from "lucide-react";

const ManageMedicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [formData, setFormData] = useState({
    medicineName: "", categoryId: "", price: "", stock: "",
    drug_class: "Obat_Bebas", image_url: "", indication: "", dosage: "", min_age: 0,
  });

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get("/medicines");
      const dataObat = res.data.data.medicines || res.data.data; // Patch for different API responses
      setMedicines(dataObat);

      const extractCategories = dataObat
        .map(med => med.category)
        .filter(cat => cat !== null);

      const uniqueCategories = Array.from(new Map(extractCategories.map(item => [item.id, item])).values());
      setCategories(uniqueCategories);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setFormData(prev => ({ ...prev, image_url: "" }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setSelectedId(null);
    setFormData({
      medicineName: "", categoryId: "", price: "", stock: "",
      drug_class: "Obat_Bebas", image_url: "", indication: "", dosage: "", min_age: 0,
    });
    setPreview(null);
    setImageFile(null);
  };

  const handleEditClick = (med) => {
    setIsEditing(true);
    setSelectedId(med.id);
    setFormData({
      medicineName: med.name,
      categoryId: med.categoryId ? String(med.categoryId) : "",
      price: med.price,
      stock: med.stock,
      drug_class: med.drug_class,
      indication: med.indication || "",
      dosage: med.dosage || "",
      min_age: med.min_age || 0,
      image_url: "" 
    });
    setPreview(med.image);
    setShowModal(true);
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  const data = new FormData();
  
  // 1. Masukkan semua data teks wajib
  data.append("medicineName", formData.medicineName);
  data.append("categoryId", formData.categoryId);
  data.append("price", formData.price);
  data.append("stock", formData.stock);
  data.append("drug_class", formData.drug_class);
  data.append("indication", formData.indication);
  data.append("dosage", formData.dosage);
  data.append("min_age", formData.min_age);

  // 2. LOGIKA PERBAIKAN GAMBAR:
  if (imageFile) {
    // Jika ada file baru (dari komputer/HP)
    data.append("image", imageFile);
  } else if (preview && preview.startsWith("http")) {
    // Jika tidak ada file baru, kirim URL gambar yang sudah ada 
    // agar backend TIDAK menggantinya jadi default
    data.append("image_url", preview);
  }

  const url = isEditing ? `/medicines/${selectedId}` : "/medicines";
  const method = isEditing ? "put" : "post";

  try {
    await api[method](url, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    Swal.fire("Berhasil!", isEditing ? "Data diperbarui" : "Data ditambahkan", "success");
    handleCloseModal();
    fetchData();
  } catch (err) {
    Swal.fire("Gagal", err.response?.data?.error || "Terjadi kesalahan", "error");
  } finally {
    setLoading(false);
  }
};

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Hapus Obat?",
      text: "Data yang dihapus tidak bisa dikembalikan!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#94a3b8",
      confirmButtonText: "Ya, Hapus!",
      cancelButtonText: "Batal"
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/medicines/${id}`);
        fetchData();
        Swal.fire("Terhapus!", "Obat telah dihapus.", "success");
      } catch (err) {
        Swal.fire("Error", "Gagal menghapus", "error");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav />
      <div className="container mx-auto p-4 md:p-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase tracking-tight">Inventaris Obat</h2>
            <p className="text-slate-500 text-sm font-medium">Kelola stok dan informasi obat secara real-time.</p>
          </div>
          <button 
            onClick={() => setShowModal(true)} 
            className="w-full md:w-auto bg-blue-600 text-white px-6 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all active:scale-95"
          >
            <Plus size={20} /> Tambah Item Baru
          </button>
        </div>

        {/* Desktop & Mobile Responsive Table */}
        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
                <tr>
                  <th className="p-5">Produk</th>
                  <th className="p-5 hidden md:table-cell">Kategori</th>
                  <th className="p-5">Stok</th>
                  <th className="p-5 hidden sm:table-cell">Golongan</th>
                  <th className="p-5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-sm">
                {medicines.map((med) => (
                  <tr key={med.id} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="p-5">
                      <div className="flex items-center gap-4">
                        <div className="relative flex-shrink-0">
                          <img 
                            src={med.image} 
                            className="w-12 h-12 rounded-2xl object-cover bg-slate-100 border border-slate-200 shadow-sm" 
                            alt={med.name} 
                            onError={(e) => (e.target.src = "https://placehold.co/400x400?text=No+Image")} 
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-black text-slate-700 uppercase truncate max-w-[150px] md:max-w-xs">{med.name}</span>
                          <span className="block md:hidden text-[10px] text-slate-400 font-bold uppercase">{med.category?.name || "General"}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-5 hidden md:table-cell">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">{med.category?.name || "Uncategorized"}</span>
                    </td>
                    <td className="p-5">
                      <div className="flex flex-col">
                        <span className={`font-mono font-black text-base ${med.stock <= 5 ? "text-rose-500" : "text-blue-600"}`}>
                          {med.stock}
                        </span>
                        {med.stock <= 5 && <span className="text-[9px] font-black text-rose-400 uppercase leading-none">Low Stock</span>}
                      </div>
                    </td>
                    <td className="p-5 hidden sm:table-cell">
                      <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                        med.drug_class === "Obat_keras" 
                        ? "bg-rose-100 text-rose-600 border border-rose-200" 
                        : "bg-emerald-100 text-emerald-600 border border-emerald-200"
                      }`}>
                        {med.drug_class?.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="p-5">
                      <div className="flex justify-center items-center gap-1 md:gap-3">
                        <button 
                          onClick={() => handleEditClick(med)} 
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                          title="Edit"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(med.id)} 
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                          title="Hapus"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {medicines.length === 0 && !loading && (
            <div className="p-20 text-center text-slate-400 font-bold uppercase tracking-widest text-xs">
              Belum ada data obat
            </div>
          )}
        </div>

        {/* Modal - Improved Layout */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-[2.5rem] w-full max-w-3xl shadow-2xl p-6 md:p-10 my-auto animate-in zoom-in duration-300">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">
                    {isEditing ? "Perbarui Item" : "Registrasi Obat"}
                  </h3>
                  <p className="text-sm text-slate-400 font-medium">Lengkapi parameter informasi obat di bawah ini.</p>
                </div>
                <button onClick={handleCloseModal} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors text-slate-400 hover:text-slate-800">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Image Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="group border-2 border-dashed border-slate-200 rounded-[2rem] p-6 text-center hover:border-blue-400 transition-all relative overflow-hidden bg-slate-50/50">
                    {preview ? (
                      <div className="relative">
                        <img src={preview} className="h-40 mx-auto rounded-[1.5rem] object-cover shadow-lg" alt="Preview" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-[1.5rem]">
                          <span className="text-white text-xs font-bold uppercase">Ganti Gambar</span>
                        </div>
                      </div>
                    ) : (
                      <div className="py-6">
                        <ImageIcon className="mx-auto text-slate-300 mb-2" size={48} />
                        <p className="text-[10px] text-slate-400 font-black uppercase">Click / Drop File</p>
                      </div>
                    )}
                    <input type="file" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-5 bg-blue-50 rounded-3xl border border-blue-100">
                      <label className="text-[10px] font-black text-blue-400 uppercase flex items-center gap-1 mb-2">
                        <LinkIcon size={12} /> Atau URL Gambar Online
                      </label>
                      <input 
                        placeholder="https://images.com/obat-a.jpg" 
                        value={formData.image_url} 
                        className="w-full p-4 bg-white border border-blue-100 rounded-2xl text-xs outline-none focus:ring-4 focus:ring-blue-100 transition-all" 
                        onChange={(e) => { 
                          setFormData({...formData, image_url: e.target.value}); 
                          setPreview(e.target.value); 
                          setImageFile(null); 
                        }} 
                      />
                    </div>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Nama Produk</label>
                    <input 
                      required 
                      placeholder="Contoh: Paracetamol 500mg"
                      value={formData.medicineName} 
                      className="w-full p-4.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-50/50 focus:border-blue-200 transition-all" 
                      onChange={(e) => setFormData({ ...formData, medicineName: e.target.value })} 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Kategori</label>
                    <select 
                      required 
                      value={formData.categoryId} 
                      className="w-full p-4.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-50/50 focus:border-blue-200 transition-all appearance-none" 
                      onChange={e => setFormData({...formData, categoryId: e.target.value})}
                    >
                      <option value="">Pilih Kategori</option>
                      {categories.map((c) => (
                        <option key={c.id} value={String(c.id)}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Harga (IDR)</label>
                    <input type="number" required value={formData.price} placeholder="0" className="w-full p-4.5 bg-slate-50 border border-slate-100 rounded-2xl" onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Jumlah Stok</label>
                    <input type="number" required value={formData.stock} placeholder="0" className="w-full p-4.5 bg-slate-50 border border-slate-100 rounded-2xl" onChange={(e) => setFormData({ ...formData, stock: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Golongan</label>
                    <select value={formData.drug_class} className="w-full p-4.5 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm" onChange={(e) => setFormData({ ...formData, drug_class: e.target.value })}>
                      <option value="Obat_Bebas">Obat Bebas</option>
                      <option value="Obat_Bebas_Terbatas">Bebas Terbatas</option>
                      <option value="Obat_keras">Obat Keras</option>
                    </select>
                  </div>
                </div>

                <button 
                  disabled={loading} 
                  className="w-full py-5 bg-blue-600 text-white font-black rounded-3xl hover:bg-blue-700 shadow-2xl shadow-blue-200 transition-all disabled:bg-slate-300 uppercase tracking-widest text-sm active:scale-95"
                >
                  {loading ? "Menyimpan ke Cloud..." : "Finalisasi & Simpan"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageMedicines;