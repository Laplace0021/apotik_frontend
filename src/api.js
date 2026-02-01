import axios from 'axios';

// Ganti URL ini dengan URL Backend Vercel kamu yang aktif
const BASE_URL = "https://apotik-five.vercel.app/";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor: Otomatis pasang Token setiap kali request (kecuali login/register)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Helper Function untuk Warna Kategori (Sesuai Request)
export const getClassColor = (drugClass) => {
  // Sesuaikan string ini dengan persis apa yang ada di Database (Enum)
  switch (drugClass) {
    case "Obat_keras": 
      return "bg-red-600 text-white"; // 🔴 Merah
    case "Obat_Bebas": 
      return "bg-green-500 text-white"; // 🟢 Hijau
    case "Obat_Bebas_Terbatas": 
      return "bg-blue-500 text-white"; // 🔵 Biru
    default: 
      return "bg-gray-400 text-white";
  }
};