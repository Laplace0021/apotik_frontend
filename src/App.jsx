import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Pages Utama & Customer
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DetailMedicine from "./pages/DetailMedicine";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Checkout from "./pages/Checkout";

// Pages Admin
import  AdminDashboard from "./pages/admin/AdminDashboard";
import ManageMedicines from "./pages/admin/ManageMedicines";
import ManageOrders from "./pages/admin/ManageOrders";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Kontainer Utama */}
        <div className="min-h-screen bg-gray-50 text-slate-900">
          <Routes>
            {/* --- Rute Publik & Customer --- */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/medicine/:id" element={<DetailMedicine />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/checkout" element={<Checkout />} />
            {/* --- Rute Admin --- */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/medicines" element={<ManageMedicines />} />
            <Route path="/admin/orders" element={<ManageOrders />} />

            {/* --- Fallback (Jika halaman tidak ditemukan) --- */}
            <Route path="*" element={<div className="p-20 text-center font-bold">404 - Halaman Tidak Ditemukan</div>} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;