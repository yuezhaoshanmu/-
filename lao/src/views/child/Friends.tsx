import { Users, Search, MessageCircle, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function ChildFriends() {
  const friends = [
    {
      name: "小明",
      level: 12,
      online: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
    },
    {
      name: "小红",
      level: 8,
      online: false,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Coco"
    },
    {
      name: "爷爷",
      level: 99,
      online: true,
      isSenior: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=elderly"
    }
  ];

  return (
    <div className="min-h-screen bg-blue-50 p-6 pb-32">
      <header className="mb-8">
        <h1 className="font-child-headline text-on-surface mb-4">我的伙伴</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="搜索新朋友..." 
            className="w-full h-14 pl-12 pr-4 bg-white rounded-2xl border-2 border-white focus:border-blue-300 outline-none shadow-sm transition-all text-sm font-child-body"
          />
        </div>
      </header>

      <div className="space-y-4">
        {friends.map((f, i) => (
          <motion.div
            key={i}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-4 rounded-[24px] shadow-sm flex items-center gap-4 border border-white"
          >
            <div className="relative">
              <img src={f.avatar} alt={f.name} className="w-16 h-16 rounded-full bg-slate-100 border-2 border-white" />
              {f.online && (
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
              )}
            </div>

            <div className="flex-grow">
              <div className="flex items-center gap-2">
                <h3 className="font-child-ui-game text-base">{f.name}</h3>
                {f.isSenior && (
                  <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded text-[10px] font-bold">超级智者</span>
                )}
              </div>
              <p className="text-xs text-stone-400 font-bold">Lv.{f.level} 探险等级</p>
            </div>

            <div className="flex gap-2">
              <button className="p-3 bg-blue-50 text-blue-500 rounded-2xl hover:bg-blue-100 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </button>
              <button className="p-3 bg-pink-50 text-pink-500 rounded-2xl hover:bg-pink-100 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 bg-white/60 rounded-[32px] p-6 border-2 border-white border-dashed text-center">
        <Users className="w-10 h-10 text-stone-300 mx-auto mb-2" />
        <p className="text-xs font-bold text-stone-400">邀请更多小伙伴一起来探险吧！</p>
        <button className="mt-4 px-6 py-2 bg-primary text-white rounded-full font-bold text-sm shadow-md">
          邀请好友
        </button>
      </div>
    </div>
  );
}
