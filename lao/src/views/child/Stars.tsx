import { Star, Award, Trophy, Medal } from "lucide-react";
import { motion } from "framer-motion";

export default function ChildStars() {
  const achievements = [
    {
      title: "小小历史家",
      desc: "听完了10个关于过去的故事",
      icon: Award,
      color: "from-yellow-300 to-orange-500",
      unlocked: true,
      badge: "https://api.dicebear.com/7.x/identicon/svg?seed=history"
    },
    {
      title: "爱心小天使",
      desc: "给爷爷奶奶发送了5次问候",
      icon: Heart,
      color: "from-pink-300 to-red-500",
      unlocked: true,
      badge: "https://api.dicebear.com/7.x/identicon/svg?seed=love"
    },
    {
      title: "勇敢探险家",
      desc: "探索了地图上所有的神秘点",
      icon: Trophy,
      color: "from-blue-300 to-indigo-500",
      unlocked: false
    },
    {
      title: "环保小卫士",
      desc: "了解了3个关于节约的老故事",
      icon: Medal,
      color: "from-green-300 to-teal-500",
      unlocked: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b1021] text-white p-6 pb-32">
      <div className="star-bg fixed inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full animate-pulse shadow-[0_0_10px_white]" />
        <div className="absolute top-40 right-20 w-3 h-3 bg-blue-200 rounded-full animate-pulse shadow-[0_0_15px_blue]" />
        <div className="absolute bottom-60 left-1/4 w-1 h-1 bg-yellow-200 rounded-full animate-pulse" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="font-child-headline text-white mb-2">我的星空</h1>
          <p className="text-blue-200 opacity-80">收集点滴智慧，点亮璀璨星空</p>
        </header>

        <div className="grid grid-cols-2 gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col items-center p-6 rounded-[32px] border-b-8 shadow-xl ${
                a.unlocked 
                  ? "bg-white/10 border-white/20" 
                  : "bg-black/20 border-black/40 grayscale opacity-60"
              }`}
            >
              <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${a.color} p-1 mb-4 shadow-lg group`}>
                <div className="w-full h-full rounded-full bg-stone-900 flex items-center justify-center border-4 border-white/30 overflow-hidden">
                  {a.unlocked ? (
                    <img src={a.badge} alt="badge" className="w-16 h-16" />
                  ) : (
                    <a.icon className="w-10 h-10 text-white/40" />
                  )}
                </div>
              </div>
              
              <h3 className="font-child-ui-game text-sm text-center mb-1">{a.title}</h3>
              <p className="text-[10px] text-center text-blue-200 opacity-60 leading-tight">{a.desc}</p>
              
              {!a.unlocked && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 border border-white/20">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-[10px] font-bold">待解锁</span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Heart(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
