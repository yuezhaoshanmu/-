import { Outlet, Link, useLocation } from "react-router-dom";
import { Mic, History, Users, Gamepad2, Map as MapIcon, Star, Smile, Menu } from "lucide-react";
import { motion } from "framer-motion";

interface LayoutProps {
  role: "elderly" | "child";
}

export default function Layout({ role }: LayoutProps) {
  const location = useLocation();

  const isElderly = role === "elderly";

  return (
    <div className={`min-h-screen flex flex-col ${isElderly ? "bg-[#FFF9F2]" : "bg-surface"}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b-4 ${
        isElderly 
          ? "bg-orange-50 border-stone-200 shadow-sm" 
          : "bg-white/80 backdrop-blur-md border-blue-50 shadow-md rounded-b-[32px]"
      }`}>
        <button className="p-2 rounded-full hover:bg-stone-100 transition-colors">
          <Menu className={`w-10 h-10 ${isElderly ? "text-primary" : "text-blue-500"}`} />
        </button>
        
        <h1 className={`${
          isElderly 
            ? "text-2xl font-black text-primary font-plus" 
            : "text-2xl font-black text-blue-600 tracking-tight"
        }`}>
          {isElderly ? "怀旧人生回顾" : "时空情报局"}
        </h1>

        <div className={`w-12 h-12 rounded-full overflow-hidden border-2 ${isElderly ? "border-primary" : "border-white shadow-sm"}`}>
          <img 
            src={isElderly 
              ? "https://api.dicebear.com/7.x/avataaars/svg?seed=elderly" 
              : "https://api.dicebear.com/7.x/avataaars/svg?seed=child"} 
            alt="Avatar"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Bottom Navigation */}
      <nav className={`fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white border-t-2 ${
        isElderly 
          ? "rounded-t-[32px] border-stone-100" 
          : "rounded-t-[40px] border-blue-50 h-24"
      }`}>
        {isElderly ? (
          <>
            <NavLink to="/elderly" icon={Mic} label="回顾" active={location.pathname === "/elderly"} isElderly />
            <NavLink to="/elderly/timeline" icon={History} label="回忆录" active={location.pathname === "/elderly/timeline"} isElderly />
            <NavLink to="/elderly/family" icon={Users} label="家人" active={location.pathname === "/elderly/family"} isElderly />
          </>
        ) : (
          <>
            <NavLink to="/child" icon={Gamepad2} label="情报沙盒" active={location.pathname === "/child"} />
            <NavLink to="/child/map" icon={MapIcon} label="记忆地图" active={location.pathname === "/child/map"} />
            <NavLink to="/child/stars" icon={Star} label="勋章" active={location.pathname === "/child/stars"} />
            <NavLink to="/child/friends" icon={Smile} label="伙伴" active={location.pathname === "/child/friends"} />
          </>
        )}
      </nav>
    </div>
  );
}

function NavLink({ to, icon: Icon, label, active, isElderly }: { to: string, icon: any, label: string, active: boolean, isElderly?: boolean }) {
  if (isElderly) {
    return (
      <Link to={to} className={`flex flex-col items-center justify-center px-8 py-3 rounded-2xl transition-all duration-300 ${
        active ? "bg-primary text-white scale-110 shadow-lg" : "text-stone-500"
      }`}>
        <Icon className="w-8 h-8" />
        <span className="font-plus font-bold text-lg mt-1">{label}</span>
      </Link>
    );
  }

  return (
    <Link to={to} className={`flex flex-col items-center justify-center transition-all ${
      active ? "bg-blue-500 text-white rounded-full px-6 py-2 shadow-lg -translate-y-2" : "text-slate-400"
    }`}>
      <Icon className="w-6 h-6 mb-1" />
      <span className="font-plus font-extrabold text-[12px]">{label}</span>
    </Link>
  );
}
