import { Link } from "react-router-dom";
// Ganti path ini sesuai lokasi file gambar logo Anda
import logoImg from "../assets/logo.png"; 

const Logo = ({ light = false }) => (
  <Link to="/" className="flex items-center gap-3 group">
    {/* CONTAINER LOGO GAMBAR */}
    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl overflow-hidden p-1.5 transition-all duration-500 group-hover:rotate-[360deg] shadow-sm ${
      light ? 'bg-white/10 backdrop-blur-sm' : 'bg-blue-50'
    }`}>
      <img 
        src={logoImg} 
        alt="Logo Apotek Five" 
        className="w-full h-full object-contain"
      />
    </div>

    {/* TEXT LOGO */}
    <div className={`flex flex-col leading-none ${light ? 'text-white' : 'text-slate-800'}`}>
      <span className="font-black text-lg md:text-xl tracking-tighter uppercase">
        APOTEK<span className="text-blue-500"> Sehat Selalu</span>
      </span>
      <span className="text-[9px] font-bold tracking-[0.2em] uppercase opacity-60">
        Health Center
      </span>
    </div>
  </Link>
);

export default Logo;