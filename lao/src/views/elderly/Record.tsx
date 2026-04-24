import { useState } from "react";
import { Mic, Camera, Send, Smile, Meh, Frown, Sparkles, Brain, ArrowLeft, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { extractMemory } from "../../services/gemini";

export default function ElderlyRecord() {
  const [mood, setMood] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [saved, setSaved] = useState(false);

  const moodOptions = [
    { id: 'happy', icon: Smile, label: '开心', color: 'text-green-500', bg: 'bg-green-50' },
    { id: 'calm', icon: Meh, label: '平静', color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'sad', icon: Frown, label: '怀旧', color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  const handleStartRecording = () => {
    setIsRecording(true);
    setTranscription("");
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setTranscription("那天阳光很好，我带着孩子们去大院后面的那条小溪，水凉滋滋的，我们抓了三条红色的小金鱼...");
  };

  const handlePhotoUpload = () => {
    setPhotoUploaded(true);
    setTimeout(() => {
      // Simulate photo processing
    }, 1000);
  };

  const handleProcessMemory = async () => {
    if (!transcription) return;
    setIsProcessing(true);
    try {
      const data = await extractMemory(transcription);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setResult(null);
      setTranscription("");
      setMood(null);
      setPhotoUploaded(false);
    }, 3000);
  };

  if (saved) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center p-10 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 10 }}
        >
          <CheckCircle2 className="w-40 h-40 text-green-500 mb-10" />
        </motion.div>
        <h2 className="font-elderly-heading !text-4xl text-on-surface mb-4">珍藏成功！</h2>
        <p className="font-elderly-body text-2xl text-stone-500">
          您的这段宝贵回忆已存入“时光宝盒”，<br />
          小孙子很快就能在探险中发现它啦！
        </p>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-center px-6 pt-10 gap-10 pb-32 max-w-2xl mx-auto min-h-screen bg-stone-50">
      {/* Header with Back Button */}
      <div className="w-full flex justify-between items-start">
        <button 
          onClick={() => window.history.back()}
          className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md active:scale-90"
        >
          <ArrowLeft className="w-8 h-8 text-primary" />
        </button>
        <div className="text-center flex-1 pr-14">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-2 rounded-full font-bold mb-4">
            <Brain className="w-5 h-5" />
            <span>怀旧认知激活训练</span>
          </div>
          <h1 className="font-elderly-heading text-4xl text-on-surface">今天想聊聊哪段往事？</h1>
        </div>
      </div>

      {/* Mood Check-in */}
      <div className="w-full bg-white rounded-[40px] p-8 shadow-md border-2 border-stone-100">
        <p className="text-xl text-stone-500 text-center mb-6 font-medium">此刻的心情是：</p>
        <div className="flex justify-around gap-4">
          {moodOptions.map((opt) => (
            <button 
              key={opt.id}
              onClick={() => setMood(opt.id)}
              className={`flex flex-col items-center gap-3 p-6 rounded-[32px] transition-all border-4 ${
                mood === opt.id ? `border-primary ${opt.bg}` : "border-stone-50 hover:bg-stone-50"
              }`}
            >
              <opt.icon className={`w-16 h-16 ${opt.color} ${mood === opt.id ? "scale-110" : ""}`} />
              <span className={`font-elderly-heading !text-xl ${mood === opt.id ? "text-primary" : "text-stone-400"}`}>
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {mood && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full space-y-10 flex flex-col items-center"
          >
            {/* Recording Interface */}
            <div className="flex flex-col items-center justify-center">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onTouchStart={handleStartRecording}
                onTouchEnd={handleStopRecording}
                onMouseDown={handleStartRecording}
                onMouseUp={handleStopRecording}
                className={`w-[200px] h-[200px] rounded-full shadow-2xl flex items-center justify-center transition-all relative border-8 border-white ${
                  isRecording ? "bg-red-500" : "bg-primary"
                }`}
              >
                <Mic className={`w-24 h-24 text-white ${isRecording ? "animate-pulse" : ""}`} />
                {isRecording && (
                  <motion.div
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: 1.8, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="absolute inset-0 bg-red-400 rounded-full -z-10"
                  />
                )}
              </motion.button>
              <p className="mt-6 font-elderly-heading !text-2xl text-primary animate-bounce">
                {isRecording ? "正在听您说..." : "长按说话"}
              </p>
            </div>

            {/* Transcription Display */}
            <div className="w-full bg-white rounded-[40px] shadow-lg border-2 border-stone-100 p-8 min-h-[220px] relative">
              <div className="absolute -top-4 left-10 bg-primary text-white px-6 py-2 rounded-full font-bold shadow-md">
                口述纪事
              </div>
              {transcription ? (
                <p className="font-elderly-body font-bold text-on-surface text-2xl leading-relaxed mt-4 italic">
                  "{transcription}"
                </p>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-stone-300 gap-4 mt-4 text-center px-4">
                  <Sparkles className="w-10 h-10 opacity-30" />
                  <p className="font-elderly-body text-xl">
                    您可以聊聊：当年的同学、工作时的趣事、或任何有纪念意义的小物件。
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="w-full grid grid-cols-1 gap-6">
              <button 
                onClick={handlePhotoUpload}
                className={`w-full min-h-[90px] border-4 rounded-[32px] shadow-sm flex items-center justify-center gap-4 px-8 active:scale-95 transition-all ${
                  photoUploaded 
                    ? "bg-green-50 border-green-500 text-green-600" 
                    : "bg-white border-primary text-primary"
                }`}
              >
                {photoUploaded ? <CheckCircle2 className="w-10 h-10" /> : <Camera className="w-10 h-10" />}
                <span className="font-elderly-heading !text-2xl">
                  {photoUploaded ? "照片已选好" : "拍摄/上传老物件照片"}
                </span>
              </button>

              {transcription && (
                <button 
                  onClick={handleProcessMemory}
                  disabled={isProcessing}
                  className="w-full min-h-[100px] bg-green-600 text-white rounded-[32px] shadow-xl flex items-center justify-center gap-6 px-8 active:scale-95 transition-all disabled:opacity-50"
                >
                  <Send className="w-12 h-12" />
                  <span className="font-elderly-heading !text-3xl">{isProcessing ? "正在整理回忆..." : "完善回忆线索"}</span>
                </button>
              )}
            </div>

            {/* AI Result Card */}
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full bg-gradient-to-br from-blue-500 to-blue-700 rounded-[40px] p-8 shadow-2xl text-white relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-10 -mt-10 blur-3xl" />
                <div className="relative z-10">
                  <h3 className="font-elderly-heading !text-2xl mb-8 flex items-center gap-3">
                    <Sparkles className="w-8 h-8 text-yellow-300" />
                    建议的情报线索
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                      <p className="text-white/60 text-sm font-bold mb-1">情感解析</p>
                      <p className="font-elderly-heading !text-xl">{result.emotion || "温馨"}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                      <p className="text-white/60 text-sm font-bold mb-1">核心物件</p>
                      <p className="font-elderly-heading !text-xl truncate">{result.core_objects}</p>
                    </div>
                  </div>

                  <div className="bg-white/10 p-6 rounded-3xl border border-white/30 italic mb-8">
                    <p className="text-white/70 text-sm font-bold mb-2">生成的内容简介：</p>
                    <p className="font-elderly-body text-xl !leading-relaxed">{result.summary}</p>
                  </div>

                  <button 
                    onClick={handleSave}
                    className="w-full h-24 bg-white text-blue-700 rounded-3xl font-elderly-heading !text-3xl shadow-xl active:scale-95 transition-transform"
                  >
                    确认珍藏这段记忆
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
