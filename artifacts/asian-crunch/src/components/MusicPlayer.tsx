import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

declare global {
  interface Window {
    YT: {
      Player: new (
        el: HTMLElement,
        opts: {
          videoId: string;
          playerVars: Record<string, number | string>;
          events: {
            onReady?: (e: { target: { playVideo(): void; pauseVideo(): void } }) => void;
            onStateChange?: (e: { data: number }) => void;
          };
        }
      ) => { playVideo(): void; pauseVideo(): void; setVolume(v: number): void };
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

const VIDEO_ID = "QDwclMI962Q";

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<ReturnType<typeof window.YT.Player> | null>(null);

  useEffect(() => {
    // Load YouTube IFrame API script once
    if (!document.getElementById("yt-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "yt-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }

    function initPlayer() {
      if (!containerRef.current) return;
      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          loop: 1,
          modestbranding: 1,
          playlist: VIDEO_ID,
          rel: 0,
          showinfo: 0,
        },
        events: {
          onReady: (e) => {
            e.target.setVolume(30);
            setReady(true);
          },
        },
      });
    }

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prev) prev();
        initPlayer();
      };
    }
  }, []);

  function toggle() {
    if (!ready || !playerRef.current) return;
    if (playing) {
      playerRef.current.pauseVideo();
      setPlaying(false);
    } else {
      playerRef.current.playVideo();
      setPlaying(true);
    }
  }

  return (
    <div className="relative">
      {/* Hidden YouTube iframe container */}
      <div
        style={{
          position: "fixed",
          bottom: "-200px",
          left: "-200px",
          width: "1px",
          height: "1px",
          pointerEvents: "none",
          opacity: 0,
        }}
        ref={containerRef}
      />

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-full right-0 mb-2 bg-background border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white whitespace-nowrap pointer-events-none shadow-xl"
          >
            {playing ? "Pausar música" : ready ? "Reproducir música asiática" : "Cargando música..."}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={toggle}
        disabled={!ready}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`relative flex items-center justify-center w-9 h-9 rounded-full border transition-all disabled:opacity-50 ${
          playing
            ? "bg-primary/20 border-primary text-primary"
            : "bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:border-white/30"
        }`}
        aria-label="Alternar música"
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
