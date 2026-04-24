import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Users, Baby } from "lucide-react";

export default function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleRoleSelect = (role: "elderly" | "child") => {
    if (!username.trim()) {
      alert("请输入您的名字");
      return;
    }
    localStorage.setItem("user_name", username);
    localStorage.setItem("user_role", role);
    navigate(role === "elderly" ? "/elderly" : "/child");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[32px] p-8 shadow-xl border border-white"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-primary font-plus mb-2">老幼共育智慧平台</h1>
          <p className="text-stone-500">连接两代人的温情与智慧</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-stone-600 mb-2 ml-1">您的称呼</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 w-5 h-5" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入名字..."
                className="w-full h-14 pl-12 pr-4 bg-stone-50 border-2 border-stone-100 rounded-2xl focus:border-primary outline-none transition-colors"
              />
            </div>
          </div>

          <div className="pt-4">
            <label className="block text-sm font-bold text-stone-600 mb-4 ml-1">请选择您的身份</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleRoleSelect("elderly")}
                className="flex flex-col items-center gap-3 p-6 rounded-3xl border-4 border-orange-100 bg-orange-50 hover:bg-orange-100 transition-colors group"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-orange-500" />
                </div>
                <span className="font-bold text-orange-700">我是长辈</span>
              </button>

              <button
                onClick={() => handleRoleSelect("child")}
                className="flex flex-col items-center gap-3 p-6 rounded-3xl border-4 border-blue-100 bg-blue-50 hover:bg-blue-100 transition-colors group"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Baby className="w-8 h-8 text-blue-500" />
                </div>
                <span className="font-bold text-blue-700">我是孩子</span>
              </button>
            </div>
          </div>
        </div>

        <p className="text-center mt-12 text-stone-400 text-xs">
          © 2026 老幼共育智慧平台 - 极简安全交互
        </p>
      </motion.div>
    </div>
  );
}
