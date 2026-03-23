import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Loader2, Info, Languages, Briefcase, GraduationCap } from 'lucide-react';
import { useGeminiLive } from './useGeminiLive';
import { CLAIRE_CV_TEXT } from './constants';

export default function App() {
  const { isConnected, isConnecting, connect, disconnect, error } = useGeminiLive();
  const [showCV, setShowCV] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-emerald-500/30">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center min-h-screen">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
            Lila
          </h1>
          <p className="text-white/60 text-lg md:text-xl font-light max-w-md mx-auto italic">
            "Hello I am Lila what would you like to know about her ?"
          </p>
        </motion.div>

        {/* Lila Visualizer / Interaction Area */}
        <div className="flex-1 flex flex-col items-center justify-center w-full">
          <div className="relative group">
            {/* Pulsing rings when connected */}
            <AnimatePresence>
              {isConnected && (
                <>
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.5, opacity: 0.2 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 bg-emerald-500 rounded-full blur-xl"
                  />
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 2, opacity: 0.1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeOut", delay: 0.5 }}
                    className="absolute inset-0 bg-emerald-500 rounded-full blur-2xl"
                  />
                </>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={isConnected ? disconnect : connect}
              disabled={isConnecting}
              className={`relative z-20 w-32 h-32 md:w-48 md:h-48 rounded-full flex items-center justify-center transition-all duration-500 ${
                isConnected 
                  ? 'bg-emerald-500 text-black shadow-[0_0_50px_rgba(16,185,129,0.4)]' 
                  : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white'
              }`}
            >
              {isConnecting ? (
                <Loader2 className="w-12 h-12 animate-spin" />
              ) : isConnected ? (
                <Mic className="w-12 h-12 md:w-16 md:h-16" />
              ) : (
                <MicOff className="w-12 h-12 md:w-16 md:h-16 opacity-50" />
              )}
            </motion.button>
          </div>

          <motion.p 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-12 text-sm uppercase tracking-[0.3em] font-medium text-white/40"
          >
            {isConnecting ? 'Establishing connection...' : isConnected ? 'Lila is listening' : 'Tap to start conversation'}
          </motion.p>

          {error && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-red-400 text-sm bg-red-400/10 px-4 py-2 rounded-full border border-red-400/20"
            >
              {error}
            </motion.p>
          )}
        </div>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-20">
          <InfoCard 
            icon={<Briefcase className="w-4 h-4" />}
            title="Experience"
            desc="Victoria Beckham, Printemps, Patou"
          />
          <InfoCard 
            icon={<GraduationCap className="w-4 h-4" />}
            title="Education"
            desc="ESMOD Fashion Business Paris"
          />
          <InfoCard 
            icon={<Languages className="w-4 h-4" />}
            title="Languages"
            desc="French, English (C1), Spanish"
          />
        </div>

        {/* CV Toggle */}
        <div className="mt-12">
          <button 
            onClick={() => setShowCV(!showCV)}
            className="text-xs uppercase tracking-widest text-white/30 hover:text-white/60 transition-colors flex items-center gap-2"
          >
            <Info className="w-3 h-3" />
            {showCV ? 'Hide CV Details' : 'View CV Details'}
          </button>
        </div>

        <AnimatePresence>
          {showCV && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full mt-8 p-6 rounded-2xl bg-white/5 border border-white/10 overflow-hidden"
            >
              <pre className="text-xs text-white/50 whitespace-pre-wrap font-mono leading-relaxed">
                {CLAIRE_CV_TEXT}
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-8 flex justify-between items-center z-20 pointer-events-none">
        <div className="text-[10px] uppercase tracking-widest text-white/20">
          Assistant for Claire Fravel
        </div>
        <div className="text-[10px] uppercase tracking-widest text-white/20">
          Powered by Gemini 2.5 Live
        </div>
      </footer>
    </div>
  );
}

function InfoCard({ icon, title, desc }: { icon: ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3"
    >
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/60">
        {icon}
      </div>
      <div>
        <h3 className="text-xs uppercase tracking-widest text-white/40 mb-1">{title}</h3>
        <p className="text-sm text-white/80 font-light">{desc}</p>
      </div>
    </motion.div>
  );
}
