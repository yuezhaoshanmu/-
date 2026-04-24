import { Video, Heart, Sparkles, MessageCircle, Phone, ArrowLeft, Settings, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ElderlyFamily() {
  const [calling, setCalling] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const members = [
    {
      name: "小孙子小明",
      role: "孙子",
      status: "online",
      exploredMemories: 12,
      lastGift: "见习情报员勋章",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=child1"
    },
    {
      name: "儿子王大强",
      role: "儿子",
      status: "offline",
      lastSeen: "1小时前",
      exploredMemories: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=man1"
    }
  ];

  const handleCall = (name: string) => {
    setCalling(name);
    setTimeout(() => {
      setCalling(null);
      setToast("对方暂时无法接听，请稍后再拨");
      setTimeout(() => setToast(null), 3000);
    }, 3000);
  };

  const handleMessage = () => {
    setToast("消息已发送给家人");
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="px-6 py-10 pb-32 flex flex-col gap-8 max-w-2xl mx-auto bg-stone-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={() => window.history.back()}
          className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform"
        >
          <ArrowLeft className="w-8 h-8 text-primary" />
        </button>
        <h2 className="font-elderly-heading !text-3xl text-on-surface">家庭情报站</h2>
        <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform">
          <Settings className="w-8 h-8 text-primary" />
        </button>
      </div>

      <div className="bg-primary/5 rounded-[40px] p-8 border-4 border-dashed border-primary/20 mb-4 text-center">
        <Heart className="w-12 h-12 text-primary mx-auto mb-4 fill-current" />
        <h3 className="font-elderly-heading !text-2xl text-primary">连接正在发生</h3>
        <p className="font-elderly-body text-stone-600 mt-2">
          已有 <span className="text-primary font-bold text-3xl">17</span> 段珍贵回忆被家人探索
        </p>
      </div>

      {members.map((member, i) => (
        <motion.article 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white border-2 border-stone-100 rounded-[40px] p-8 shadow-md flex flex-col gap-8"
        >
          <div className="flex items-center gap-8">
            <div className="relative">
              <div className="w-28 h-28 rounded-full border-8 border-primary/10 overflow-hidden bg-stone-50">
                <img 
                  src={member.avatar} 
                  alt={member.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className={`absolute bottom-1 right-1 w-8 h-8 rounded-full border-4 border-white shadow-md ${
                member.status === "online" ? "bg-green-500" : "bg-stone-400"
              }`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-elderly-heading !text-3xl text-on-surface">{member.name}</h3>
                <span className="px-3 py-1 bg-stone-100 text-stone-500 rounded-full text-sm font-bold uppercase">{member.role}</span>
              </div>
              <div className="flex items-center gap-2 text-stone-400">
                <Sparkles className="w-5 h-5 text-orange-400" />
                <span className="font-elderly-body !text-xl">已探索 {member.exploredMemories} 次记忆</span>
              </div>
            </div>
          </div>

          <div className="bg-orange-50/50 p-6 rounded-3xl border border-orange-100">
            <p className="text-stone-500 text-lg mb-2">最新互动奖励：</p>
            <p className="font-elderly-heading !text-2xl text-orange-600">{member.lastGift || "暂无奖励"}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => handleCall(member.name)}
              className="h-24 bg-primary text-white rounded-3xl flex flex-col items-center justify-center gap-2 shadow-[0_8px_0_rgb(29,78,216)] active:translate-y-1 active:shadow-none transition-all"
            >
              <Phone className="w-8 h-8 fill-current" />
              <span className="font-elderly-heading !text-xl">语音通话</span>
            </button>
            <button 
              onClick={() => handleCall(member.name)}
              className="h-24 bg-blue-600 text-white rounded-3xl flex flex-col items-center justify-center gap-2 shadow-[0_8px_0_rgb(30,58,138)] active:translate-y-1 active:shadow-none transition-all"
            >
              <Video className="w-8 h-8 fill-current" />
              <span className="font-elderly-heading !text-xl">视频通话</span>
            </button>
            <button 
              onClick={handleMessage}
              className="col-span-2 h-20 bg-stone-100 text-stone-600 rounded-3xl flex items-center justify-center gap-4 active:scale-95 transition-transform"
            >
              <MessageCircle className="w-8 h-8" />
              <span className="font-elderly-heading !text-xl">留言发图</span>
            </button>
          </div>
        </motion.article>
      ))}

      {/* Calling Animation */}
      <AnimatePresence>
        {calling && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center text-white"
          >
            <div className="w-48 h-48 rounded-full border-8 border-white/20 flex items-center justify-center mb-12 relative">
              <motion.div 
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 border-8 border-white rounded-full"
              />
              <Phone className="w-24 h-24 fill-current animate-bounce" />
            </div>
            <h2 className="text-4xl font-elderly-heading mb-4">正在呼叫 {calling}...</h2>
            <p className="text-white/60 text-xl font-bold">请稍候</p>
            <button 
              onClick={() => setCalling(null)}
              className="mt-20 w-24 h-24 bg-red-500 rounded-full flex items-center justify-center shadow-2xl active:scale-90"
            >
              <X className="w-12 h-12" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[110] bg-stone-800 text-white px-8 py-4 rounded-full font-bold shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
