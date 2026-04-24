import { useState } from "react";
import { Map as MapIcon, List, Bike, Waves, MapPin, ArrowRight, Camera, X, Sparkles, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MEMORY_LOCATIONS = [
  {
    id: 1,
    title: "奶奶的小学操场",
    desc: "奶奶说，那时候的操场是泥土地，大家喜欢跳皮筋。",
    lat: "30%",
    lng: "25%",
    distance: "2.5 公里",
    color: "bg-pink-400",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1544070282-59ad1ec44414?auto=format&fit=crop&q=80&w=400",
    fragment: "跳皮筋的情报"
  },
  {
    id: 2,
    title: "爷爷抓鱼的小溪",
    desc: "溪里有亮晶晶的小鱼，爷爷总能空手抓到。",
    lat: "60%",
    lng: "55%",
    distance: "5.8 公里",
    color: "bg-blue-400",
    icon: Waves,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400",
    fragment: "捉鱼秘籍"
  },
  {
    id: 3,
    title: "旧时的邮局",
    desc: "爷爷那时候写信给奶奶，就是从这里寄出的。",
    lat: "45%",
    lng: "80%",
    distance: "1.2 公里",
    color: "bg-green-400",
    icon: Bike,
    image: "https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&fit=crop&q=80&w=400",
    fragment: "红色的单车"
  }
];

export default function ChildMap() {
  const [selectedLocation, setSelectedLocation] = useState(MEMORY_LOCATIONS[0]);
  const [view, setView] = useState("map");
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div className="h-[calc(100vh-184px)] relative w-full overflow-hidden bg-[#e0f2fe]">
      {/* View Toggle */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-40 bg-white/90 backdrop-blur-md rounded-full p-1 flex shadow-lg border-2 border-white">
        <button 
          onClick={() => setView("map")}
          className={`px-8 py-2 rounded-full font-child-ui-game text-sm transition-all flex items-center gap-2 ${
            view === "map" ? "bg-blue-500 text-white shadow-md scale-105" : "text-stone-500"
          }`}
        >
          <MapIcon className="w-4 h-4" /> 记忆大陆
        </button>
        <button 
          onClick={() => setView("list")}
          className={`px-8 py-2 rounded-full font-child-ui-game text-sm transition-all flex items-center gap-2 ${
            view === "list" ? "bg-blue-500 text-white shadow-md scale-105" : "text-stone-500"
          }`}
        >
          <List className="w-4 h-4" /> 记录单
        </button>
      </div>

      {view === "map" ? (
        <div className="w-full h-full relative" style={{ backgroundImage: 'radial-gradient(#bae6fd 3px, transparent 3px)', backgroundSize: '48px 48px' }}>
          {/* Animated Paths */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2 }}
              d="M 120 250 Q 250 450 350 400 T 200 650" 
              fill="none" 
              stroke="#93c5fd" 
              strokeDasharray="16 16" 
              strokeLinecap="round" 
              strokeWidth="8" 
            />
          </svg>

          {MEMORY_LOCATIONS.map((loc) => (
            <MapMarker 
              key={loc.id}
              x={loc.lng}
              y={loc.lat}
              icon={loc.icon}
              color={loc.color}
              active={selectedLocation.id === loc.id}
              onClick={() => setSelectedLocation(loc)}
            />
          ))}

          {/* User Marker */}
          <motion.div 
            className="absolute z-30"
            style={{ left: "50%", top: "50%" }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <div className="w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg ring-8 ring-blue-400/30" />
          </motion.div>
        </div>
      ) : (
        <div className="w-full h-full p-8 pt-24 overflow-y-auto space-y-4">
          {MEMORY_LOCATIONS.map((loc) => (
            <motion.div 
              key={loc.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => { setSelectedLocation(loc); setView("map"); }}
              className="bg-white p-4 rounded-3xl shadow-sm border-2 border-white flex gap-4"
            >
              <div className={`w-16 h-16 rounded-2xl ${loc.color} flex items-center justify-center text-white`}>
                <loc.icon className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="font-child-headline text-lg text-blue-800">{loc.title}</h3>
                <p className="text-xs text-stone-400 font-bold">{loc.distance}</p>
              </div>
              <button className="self-center p-3 bg-blue-50 text-blue-500 rounded-2xl">
                <ArrowRight className="w-6 h-6" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Floating Info Card */}
      {view === "map" && (
        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedLocation.id}
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 200, opacity: 0 }}
            className="absolute bottom-6 left-6 right-6 z-40"
          >
            <div className="bg-white/95 backdrop-blur-xl rounded-[40px] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.1)] border-4 border-white">
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-16 h-16 rounded-[24px] ${selectedLocation.color} flex items-center justify-center text-white border-4 border-white shadow-md`}>
                  <selectedLocation.icon className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h2 className="font-child-headline text-2xl text-blue-900 mb-1">{selectedLocation.title}</h2>
                  <div className="flex items-center gap-2 text-blue-500 text-sm font-bold">
                    <MapPin className="w-4 h-4" />
                    <span>距离你 {selectedLocation.distance}</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setShowDetail(true)}
                className="w-full h-16 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-child-ui-game text-lg rounded-full shadow-[0_6px_0_rgb(29,78,216)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
              >
                查看时空情报
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Memory Detail Modal */}
      <AnimatePresence>
        {showDetail && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-sm bg-white rounded-[48px] overflow-hidden shadow-2xl relative"
            >
              <button 
                onClick={() => setShowDetail(false)}
                className="absolute top-6 right-6 p-3 bg-stone-100 rounded-full text-stone-400 z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="h-48 overflow-hidden relative">
                <img src={selectedLocation.image} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                    时空情报
                  </span>
                  <h3 className="font-child-headline text-2xl mt-1">{selectedLocation.title}</h3>
                </div>
              </div>

              <div className="p-8">
                <div className="bg-blue-50 p-6 rounded-3xl mb-8 border-2 border-blue-100 italic font-medium text-stone-700">
                  <div className="flex items-center gap-2 text-blue-600 mb-2">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">长辈的回忆碎片</span>
                  </div>
                  "{selectedLocation.desc}"
                </div>

                <div className="bg-orange-50 p-6 rounded-[32px] border-4 border-orange-100 text-center">
                  <Sparkles className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                  <p className="text-xs font-bold text-stone-400 mb-1">获得搜集成果：</p>
                  <p className="font-child-headline text-xl text-orange-600">{selectedLocation.fragment}</p>
                </div>

                <button 
                  onClick={() => setShowDetail(false)}
                  className="w-full h-16 mt-8 bg-blue-600 text-white rounded-full font-child-ui-game text-xl shadow-[0_8px_0_rgb(30,58,138)] active:translate-y-1 active:shadow-none transition-all"
                >
                  我知道了
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MapMarker({ x, y, icon: Icon, active, color, onClick }: any) {
  return (
    <motion.div 
      initial={false}
      animate={{ left: x, top: y, scale: active ? 1.2 : 1 }}
      onClick={onClick}
      className={`absolute z-20 cursor-pointer -translate-x-1/2 -translate-y-1/2`}
    >
      <div className={`relative w-20 h-20 rounded-full flex items-center justify-center border-4 shadow-xl transition-colors ${
        active ? "border-blue-500 scale-110" : "border-white"
      } ${color}`}>
        <Icon className="w-10 h-10 text-white" />
        
        {/* Active Ring */}
        {active && (
          <motion.div 
            layoutId="active-ring"
            className="absolute -inset-4 border-4 border-blue-400/50 rounded-full"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        )}

        {/* Pin tail */}
        <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[14px] border-l-transparent border-r-transparent ${
          active ? "border-t-blue-500" : "border-t-white"
        }`} />
      </div>
    </motion.div>
  );
}
