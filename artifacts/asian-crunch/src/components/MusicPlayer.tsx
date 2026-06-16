import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.3;
    audio.loop = true;
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  }

  return (
    <div className="relative">
      <audio ref={audioRef} src="/ambient.mp3" preload="none" />
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-full right-0 mb-2 bg-background border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white whitespace-nowrap pointer-events-none"
          >
            {playing ? "Pausar música" : "Música ambiente"}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={toggle}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`relative flex items-center justify-center w-9 h-9 rounded-full border transition-all ${
          playing
            ? "bg-primary/20 border-primary text-primary"
            : "bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:border-white/30"
        }`}
        aria-label="Alternar música ambiente"
      >
        {playing ? (
          <>
            <Volume2 className="w-4 h-4" />
            <span className="absolute inset-0 rounded-full border-2 border-primary/40 animate-ping" />
          </>
        ) : (
          <VolumeX className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
