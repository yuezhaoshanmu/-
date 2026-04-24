import { useState } from "react";
import { Home, Bug, Lock, Star, X, Search, Key, ShieldCheck, Trophy, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChildSandbox() {
  const [selectedLevel, setSelectedLevel] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inventory, setInventory] = useState<string[]>([]);
  const [selectedClue, setSelectedClue] = useState<any>(null);
  const [puzzleInput, setPuzzleInput] = useState("");
  const [showReward, setShowReward] = useState(false);
  const [errorShake, setErrorShake] = useState(false);

  // 模拟从后端获取由 AI 根据老人口述回忆自动生成的“记忆碎块解谜关卡”
  const levels = [
    {
      id: 1,
      title: "爷爷的‘鲁班锁’",
      desc: "这是基于爷爷上传的《自制小板凳》回忆自动生成的情报关卡。",
      puzzle: {
        intro: "爷爷曾提到他做板凳时用过‘三种特殊的木头’，它们分别代表了三个数字。只有拼凑出这三个情报，才能解开木屋的鲁班锁。",
        clues: [
          { 
            id: 1, 
            name: "槐木情报", 
            text: "爷爷说：‘槐木最硬，要劈七七四十九下’", 
            detail: "情报分析：口诀中‘七七四十九’的第一个数字是多少？",
            item: "情报1"
          },
          { 
            id: 2, 
            name: "柳木情报", 
            text: "爷爷说：‘柳木最韧，像两只天鹅在戏水’", 
            detail: "情报分析：外形像‘天鹅’的数字组合在一起是多少？",
            item: "22"
          },
          { 
            id: 3, 
            name: "松木情报", 
            text: "爷爷说：‘松木最香，那是他6岁的味道’", 
            detail: "情报分析：爷爷提到他几岁时闻到了松香？",
            item: "6"
          }
        ],
        hint: "按口诀中提到物体的顺序(槐、柳、松)输入组合密码。",
        correctAnswer: "4226",
        reward: "见习情报员"
      },
      icon: Home,
      color: "bg-orange-400",
      unlocked: true,
      pos: "bottom-[10%] right-[10%]"
    }
  ];

  const handleCollectItem = (item: string) => {
    if (!inventory.includes(item)) {
      setInventory([...inventory, item]);
      setSelectedClue(null);
    }
  };

  const handleVerify = () => {
    if (puzzleInput === selectedLevel.puzzle.correctAnswer) {
      setShowReward(true);
    } else {
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 500);
      alert("密码错误，再仔细推理一下线索！");
    }
  };

  return (
    <div className="h-[calc(100vh-184px)] overflow-y-auto relative bg-[#82c9ff] overflow-x-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-32 h-16 bg-white rounded-full blur-xl"
        />
        <motion.div 
          animate={{ x: [0, -150, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-60 right-10 w-40 h-20 bg-white rounded-full blur-xl"
        />
        <motion.div 
          animate={{ x: [0, 120, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-40 left-20 w-48 h-24 bg-white rounded-full blur-xl"
        />
      </div>

      {/* 关卡地图选择 (保持不变) */}
      {!isPlaying && (
        <div className="w-full h-[1500px] relative max-w-lg mx-auto p-12">
          {levels.map((level) => (
            <motion.div
              key={level.id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => level.unlocked && setSelectedLevel(level)}
              className={`absolute ${level.pos} flex flex-col items-center group cursor-pointer z-10`}
            >
              <div className={`w-32 h-32 rounded-[3.5rem] flex items-center justify-center shadow-[0_12px_24px_rgba(0,0,0,0.2)] border-8 border-white ${level.color} ${!level.unlocked && "opacity-80 grayscale"}`}>
                <level.icon className={`w-16 h-16 ${level.unlocked ? "text-white" : "text-stone-400"}`} />
              </div>
              <div className={`mt-4 px-8 py-3 rounded-full text-center backdrop-blur-md border-4 border-white ${level.unlocked ? "bg-white/90 shadow-xl" : "bg-stone-200/50"}`}>
                <h3 className={`font-child-ui-game text-lg ${level.unlocked ? "text-blue-600" : "text-stone-500"}`}>
                  {level.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* 关卡详情模态窗 */}
      <AnimatePresence>
        {selectedLevel && !isPlaying && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
          >
            <motion.div 
              layoutId={`level-${selectedLevel.id}`} 
              className="w-full max-w-md bg-white rounded-[48px] p-10 shadow-2xl relative border-8 border-orange-100"
            >
              <button 
                onClick={() => setSelectedLevel(null)}
                className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-orange-100 text-stone-400 hover:text-orange-500 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-32 bg-white rounded-full border-8 border-orange-100 flex items-center justify-center shadow-xl">
                <selectedLevel.icon className="w-16 h-16 text-orange-400" />
              </div>

              <div className="pt-12 text-center">
                <h2 className="font-child-headline text-3xl mb-4 text-orange-600">{selectedLevel.title}</h2>
                <div className="bg-orange-50 p-6 rounded-3xl mb-8">
                  <p className="font-child-body text-stone-600 text-base leading-relaxed">{selectedLevel.desc}</p>
                </div>
                
                <button 
                  onClick={() => setIsPlaying(true)}
                  className="w-full h-20 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-child-ui-game text-xl flex items-center justify-center gap-3 shadow-[0_8px_0_rgb(194,65,12)] active:translate-y-1 active:shadow-none transition-all"
                >
                  <Search className="w-8 h-8" /> 进入密室挑战
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 逻辑挑战界面 */}
      <AnimatePresence>
        {isPlaying && selectedLevel?.puzzle && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-[70] bg-[#fdfaf5] p-6 flex flex-col"
          >
            <header className="flex justify-between items-center mb-6">
              <button onClick={() => { setIsPlaying(false); setInventory([]); }} className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                <X className="text-stone-400" />
              </button>
              <div className="flex gap-2">
                {inventory.map((item, i) => (
                  <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-10 h-10 bg-orange-400 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-md">
                    {item}
                  </motion.div>
                ))}
              </div>
            </header>

            <main className="flex-1 flex flex-col gap-6">
              <div className="bg-white rounded-3xl p-6 shadow-md border-b-8 border-orange-100 italic font-medium text-stone-700">
                "{selectedLevel.puzzle.intro}"
              </div>

              <div className="grid grid-cols-3 gap-4">
                {selectedLevel.puzzle.clues.map((clue: any) => (
                  <button
                    key={clue.id}
                    onClick={() => setSelectedClue(clue)}
                    disabled={inventory.includes(clue.item)}
                    className={`aspect-square rounded-3xl flex items-center justify-center border-4 transition-all ${
                      inventory.includes(clue.item) 
                        ? "bg-stone-100 border-transparent opacity-50" 
                        : "bg-white border-orange-50 shadow-sm active:scale-95"
                    }`}
                  >
                    <Search className="w-8 h-8 text-orange-300" />
                  </button>
                ))}
              </div>

              {/* 线索解密区 */}
              <AnimatePresence mode="wait">
                {selectedClue ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-white p-6 rounded-[32px] shadow-lg border-2 border-orange-200"
                  >
                    <h4 className="font-bold text-orange-600 mb-2 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" /> 发现线索: {selectedClue.name}
                    </h4>
                    <p className="text-stone-600 text-sm leading-relaxed mb-6">{selectedClue.detail}</p>
                    <button 
                      onClick={() => handleCollectItem(selectedClue.item)}
                      className="w-full h-12 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 transition-colors"
                    >
                      根据线索获取核心信息
                    </button>
                  </motion.div>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-stone-300 text-sm italic">
                    点击上方的放大镜图标来搜集线索吧...
                  </div>
                )}
              </AnimatePresence>
            </main>

            <footer className="mt-6 pt-6 border-t border-stone-100">
              <div className="flex gap-4">
                <input 
                  type="text"
                  placeholder="在此输入最终密码..."
                  value={puzzleInput}
                  onChange={(e) => setPuzzleInput(e.target.value)}
                  className={`flex-1 h-16 bg-white border-4 rounded-3xl px-6 font-mono text-2xl tracking-widest outline-none transition-all ${
                    errorShake ? "border-red-400 animate-shake" : "border-orange-100 focus:border-orange-400"
                  }`}
                />
                <button 
                  onClick={handleVerify}
                  className="h-16 px-8 bg-blue-600 text-white rounded-3xl font-child-ui-game shadow-[0_8px_0_rgb(30,58,138)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center"
                >
                  解密!
                </button>
              </div>
              <p className="text-center text-[10px] text-stone-400 mt-4">
                线索提示: {selectedLevel.puzzle.hint}
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 奖励勋章弹窗 */}
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-8"
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              className="bg-white rounded-[40px] p-8 w-full max-w-sm text-center relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-yellow-100 to-transparent -z-10" />
              <Sparkles className="w-12 h-12 text-yellow-400 mx-auto mb-4 animate-bounce" />
              <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-2xl border-8 border-yellow-200">
                <Trophy className="w-16 h-16 text-white" />
              </div>
              <h2 className="font-child-headline text-3xl mb-2">太棒了！</h2>
              <p className="text-stone-500 mb-8 font-child-body">
                你成功解开了“{selectedLevel.title}”的真相！
                获得智慧勋章：<span className="font-bold text-orange-600">{selectedLevel.puzzle.reward}</span>
              </p>
              <button 
                onClick={() => { setShowReward(false); setIsPlaying(false); setSelectedLevel(null); setInventory([]); }}
                className="w-full h-16 bg-blue-600 text-white rounded-full font-child-ui-game shadow-[0_8px_0_rgb(30,58,138)] active:translate-y-1 active:shadow-none transition-all"
              >
                收入囊中
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
