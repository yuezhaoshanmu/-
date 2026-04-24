import { Play, MessageSquareHeart, History, BookOpen, Star, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ElderlyTimeline() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [playingMemory, setPlayingMemory] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: '全部回忆' },
    { id: 'childhood', label: '童年时光' },
    { id: 'youth', label: '青春岁月' },
    { id: 'career', label: '奋斗事业' },
    { id: 'family', label: '家庭温情' },
  ];

  const memories = [
    {
      id: 1,
      period: "黄金时代",
      year: "1970年",
      title: "自制小板凳",
      desc: "那时候虽然日子清苦，但亲手做出全村最牢固的凳子真的很有成就感。",
      image: "https://images.unsplash.com/photo-1544070282-59ad1ec44414?auto=format&fit=crop&q=80&w=800",
      duration: "0:45",
      type: "memory",
      category: "youth",
      clueCount: 3,
      tags: ["工匠精神", "木工", "老家"]
    },
    {
      id: 2,
      period: "最近动态",
      title: "收到小明的语音回信",
      desc: "小明说他非常喜欢那个鲁班锁的故事，想听更多关于森林的冒险。",
      type: "message",
      category: "family",
      unread: true,
      sender: "孙子小明",
      content: "爷爷，我在学校和同学分享了你做木工的故事，大家都很佩服你！明天周末我能来看你吗？"
    },
    {
      id: 3,
      period: "青春记忆",
      year: "1982年",
      title: "第一次骑凤凰牌单车",
      desc: "在大院里绕了三圈，那是那时候最拉风的事情了。",
      image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800",
      duration: "1:12",
      type: "memory",
      category: "youth",
      clueCount: 2,
      tags: ["老物件", "大院生活"]
    }
  ];

  const filteredMemories = activeCategory === "all" 
    ? memories 
    : memories.filter(m => m.category === activeCategory);

  return (
    <div className="px-6 py-10 pb-32 flex flex-col gap-8 max-w-4xl mx-auto bg-stone-50 min-h-screen">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-2">
          <BookOpen className="w-10 h-10 text-primary" />
        </div>
        <h2 className="font-elderly-heading text-4xl text-on-surface">我的怀旧人生回顾</h2>
        <p className="font-elderly-body text-stone-500 max-w-md mx-auto">
          您的每一段口述，都化作了孩子们探险大陆上的情报碎片。
        </p>
      </header>

      {/* Categories Horizontal Scroll */}
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 no-scrollbar">
        {categories.map((cat) => (
          <button 
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`whitespace-nowrap px-8 py-3 rounded-full font-elderly-label text-xl transition-all border-2 ${
              activeCategory === cat.id ? "bg-primary text-white border-primary shadow-lg scale-105" : "bg-white text-stone-600 border-stone-200"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
      
      <div className="relative border-l-8 border-primary/20 ml-6 pl-10 flex flex-col gap-12 pt-4">
        {filteredMemories.map((m, idx) => (
          <motion.article 
            key={m.id} 
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="relative"
          >
            {/* Timeline Marker */}
            <div className={`absolute -left-[58px] top-4 w-12 h-12 rounded-full flex items-center justify-center shadow-xl z-10 border-4 border-white ${
              m.type === "memory" ? "bg-primary" : "bg-orange-500"
            }`}>
              {m.type === "memory" ? <History className="text-white w-6 h-6" /> : <MessageSquareHeart className="text-white w-6 h-6" />}
            </div>

            <div className="bg-white border-2 border-stone-100 rounded-[32px] p-8 shadow-md hover:shadow-xl transition-shadow group transform-gpu">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-primary font-bold text-lg mb-1 block uppercase tracking-widest">{m.period}</span>
                  <h3 className="font-elderly-heading !text-3xl text-on-surface flex items-center gap-3">
                    {m.year && <span>{m.year}</span>}
                    {m.title}
                  </h3>
                </div>
                {m.type === "memory" && (
                  <div className="bg-orange-50 px-4 py-2 rounded-full flex items-center gap-2 border border-orange-100">
                    <Sparkles className="w-5 h-5 text-orange-500" />
                    <span className="text-orange-700 font-bold text-lg">{m.clueCount} 个情报碎片</span>
                  </div>
                )}
              </div>

              <p className="font-elderly-body text-stone-600 mb-6 text-xl leading-relaxed">
                {m.desc}
              </p>

              {m.type === "memory" ? (
                <div className="space-y-6">
                  <div className="rounded-2xl overflow-hidden shadow-inner h-72 relative cursor-pointer">
                    <img src={m.image} alt={m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                  </div>
                  
                  <div className="flex flex-wrap gap-3 mb-4">
                    {m.tags?.map(tag => (
                      <span key={tag} className="px-4 py-1.5 bg-stone-100 text-stone-500 text-base rounded-full font-medium">#{tag}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 bg-stone-50 p-4 rounded-2xl">
                    <button 
                      onClick={() => setPlayingMemory(playingMemory === m.id ? null : m.id)}
                      className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-[0_8px_0_rgb(29,78,216)] active:translate-y-1 active:shadow-none transition-all"
                    >
                      <Play className={`text-white w-10 h-10 fill-current ${playingMemory === m.id ? "animate-pulse" : ""}`} />
                    </button>
                    <div className="flex-grow">
                      <div className="h-4 bg-stone-200 rounded-full overflow-hidden mb-2">
                        <motion.div 
                          initial={{ width: "33%" }}
                          animate={{ width: playingMemory === m.id ? "100%" : "33%" }}
                          transition={playingMemory === m.id ? { duration: 10, ease: "linear" } : { duration: 0.5 }}
                          className="h-full bg-primary" 
                        />
                      </div>
                      <div className="flex justify-between text-lg text-stone-500 font-medium">
                        <span>{playingMemory === m.id ? "正在重温中..." : "点击重新播放回顾"}</span>
                        <span>{m.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-orange-50 rounded-2xl p-10 flex flex-col items-center justify-center border-4 border-dashed border-orange-200 text-orange-600">
                    <Star className="w-16 h-16 mb-4 fill-current" />
                    <p className="font-elderly-heading !text-2xl">来自{m.sender}的回应</p>
                  </div>
                  <button 
                    onClick={() => setSelectedMessage(m)}
                    className="w-full h-20 bg-orange-500 text-white rounded-[24px] font-elderly-heading !text-2xl shadow-[0_8px_0_rgb(194,65,12)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-4"
                  >
                    <MessageSquareHeart className="w-8 h-8" />
                    立即查看回信
                  </button>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Message Modal */}
      <AnimatePresence>
        {selectedMessage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-lg bg-white rounded-[48px] p-10 shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedMessage(null)}
                className="absolute top-6 right-6 p-4 bg-stone-100 rounded-full text-stone-400"
              >
                <X className="w-8 h-8" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                  <Star className="w-12 h-12 text-orange-500 fill-current" />
                </div>
                <h2 className="font-elderly-heading !text-4xl text-on-surface mb-2">{selectedMessage.sender} 的回信</h2>
                <p className="text-stone-400 font-bold mb-8 italic">收到于 {selectedMessage.period}</p>
                
                <div className="bg-orange-50 p-8 rounded-[40px] border-2 border-orange-100 mb-10 w-full text-left">
                  <p className="font-elderly-body !text-2xl text-stone-700 leading-relaxed">
                    {selectedMessage.content}
                  </p>
                </div>

                <button 
                  onClick={() => setSelectedMessage(null)}
                  className="w-full h-20 bg-primary text-white rounded-[24px] font-elderly-heading !text-2xl shadow-[0_8px_0_rgb(29,78,216)] active:translate-y-1 active:shadow-none transition-all"
                >
                  收到啦，真开心
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
