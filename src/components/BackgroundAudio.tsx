import { useEffect, useRef, useState, useId } from "react";
import { Volume2, VolumeX, Play, Music, Disc } from "lucide-react";

interface YTPlayerTarget {
  unMute: () => void;
  mute: () => void;
  setVolume: (volume: number) => void;
  playVideo: () => Promise<void> | void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  destroy?: () => void;
}

interface YTPlayerEvent {
  target: YTPlayerTarget;
  data?: number;
}

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT?: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          height?: string | number;
          width?: string | number;
          videoId?: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: YTPlayerEvent) => void;
            onStateChange?: (event: YTPlayerEvent) => void;
            onError?: (event: unknown) => void;
          };
        }
      ) => YTPlayerTarget;
      PlayerState?: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
  }
}

interface BackgroundAudioProps {
  videoId?: string;
  startTime?: number; // start time in seconds (default: 82 -> 1:22)
  endTime?: number;   // end time in seconds (default: 136 -> 2:16)
}

export default function BackgroundAudio({
  videoId = "MwWrh2O-ktc",
  startTime = 82,
  endTime = 136,
}: BackgroundAudioProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  
  const playerRef = useRef<YTPlayerTarget | null>(null);
  const rawId = useId();
  const containerId = `yt-player-${rawId.replace(/:/g, "")}`;

  // Initialize YouTube IFrame Player
  useEffect(() => {
    let isMounted = true;

    const initPlayer = () => {
      if (!isMounted || !window.YT || !window.YT.Player) return;

      try {
        playerRef.current = new window.YT.Player(containerId, {
          height: "1",
          width: "1",
          videoId,
          playerVars: {
            autoplay: 1,
            loop: 1,
            playlist: videoId, // Required by YouTube for looping a single video
            start: startTime,
            end: endTime,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            enablejsapi: 1,
          },
          events: {
            onReady: (event: YTPlayerEvent) => {
              if (!isMounted) return;
              setIsPlayerReady(true);
              // Attempt unmuted play from startTime
              event.target.unMute();
              event.target.setVolume(80);
              if (typeof event.target.seekTo === "function") {
                event.target.seekTo(startTime, true);
              }
              const playPromise = event.target.playVideo();
              if (playPromise !== undefined && typeof playPromise.then === "function") {
                playPromise
                  .then(() => {
                    if (isMounted) setIsPlaying(true);
                  })
                  .catch(() => {
                    // Browser blocked unmuted autoplay
                    if (isMounted) setIsPlaying(false);
                  });
              }
            },
            onStateChange: (event: YTPlayerEvent) => {
              if (!isMounted) return;
              const playerState = window.YT?.PlayerState;
              if (playerState && typeof event.data === "number") {
                if (event.data === playerState.PLAYING) {
                  setIsPlaying(true);
                } else if (event.data === playerState.PAUSED) {
                  setIsPlaying(false);
                } else if (event.data === playerState.ENDED) {
                  // Seek back to startTime and re-trigger play for continuous loop
                  if (typeof event.target.seekTo === "function") {
                    event.target.seekTo(startTime, true);
                  }
                  event.target.playVideo();
                  setIsPlaying(true);
                }
              }
            },
            onError: () => {
              // Ignore iframe errors
            },
          },
        });
      } catch (err) {
        console.warn("YouTube player init error", err);
      }
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };

      if (!document.getElementById("youtube-iframe-api")) {
        const tag = document.createElement("script");
        tag.id = "youtube-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
      }
    }

    return () => {
      isMounted = false;
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        try {
          playerRef.current.destroy();
        } catch {
          // cleanup fallback
        }
      }
    };
  }, [videoId, containerId, startTime, endTime]);

  // Interval timer to enforce precise looping range (startTime to endTime)
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
        try {
          const currentTime = playerRef.current.getCurrentTime();
          if (currentTime >= endTime) {
            playerRef.current.seekTo(startTime, true);
            playerRef.current.playVideo();
          }
        } catch {
          // ignore
        }
      }
    }, 250);

    return () => clearInterval(interval);
  }, [isPlaying, startTime, endTime]);

  // Handle first user interaction to unlock autoplay if browser originally restricted audio
  useEffect(() => {
    const handleFirstInteraction = () => {
      setHasInteracted(true);
      if (playerRef.current && typeof playerRef.current.playVideo === "function") {
        try {
          playerRef.current.unMute();
          if (typeof playerRef.current.getCurrentTime === "function") {
            const cur = playerRef.current.getCurrentTime();
            if (cur < startTime || cur >= endTime) {
              playerRef.current.seekTo(startTime, true);
            }
          }
          playerRef.current.playVideo();
          setIsPlaying(true);
          setIsMuted(false);
        } catch {
          // ignore
        }
      }
    };

    if (!hasInteracted) {
      window.addEventListener("pointerdown", handleFirstInteraction, { once: true });
      window.addEventListener("keydown", handleFirstInteraction, { once: true });
      window.addEventListener("scroll", handleFirstInteraction, { once: true });
    }

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
    };
  }, [hasInteracted, startTime, endTime]);

  const togglePlay = () => {
    if (!playerRef.current) return;
    try {
      if (isPlaying) {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        playerRef.current.unMute();
        if (typeof playerRef.current.getCurrentTime === "function") {
          const cur = playerRef.current.getCurrentTime();
          if (cur < startTime || cur >= endTime) {
            playerRef.current.seekTo(startTime, true);
          }
        }
        playerRef.current.playVideo();
        setIsPlaying(true);
        setIsMuted(false);
      }
    } catch {
      // fallback
    }
  };

  const toggleMute = () => {
    if (!playerRef.current) return;
    try {
      if (isMuted) {
        playerRef.current.unMute();
        setIsMuted(false);
      } else {
        playerRef.current.mute();
        setIsMuted(true);
      }
    } catch {
      // fallback
    }
  };

  return (
    <>
      {/* Hidden YouTube Player Iframe Container */}
      <div className="fixed -top-[9999px] -left-[9999px] opacity-0 pointer-events-none aria-hidden">
        <div id={containerId} />
      </div>

      {/* Floating Audio Control Widget */}
      <div
        className="fixed bottom-5 left-5 z-40 flex items-center gap-2 group transition-all duration-300 select-none"
        data-webild-section="BackgroundAudio"
      >
        <div className="flex items-center gap-2 bg-[#1b1b1b] text-white p-2.5 rounded-full shadow-2xl border border-white/20 backdrop-blur-md hover:border-slate-300 transition-all">
          {/* Main Play/Pause Button */}
          <button
            onClick={togglePlay}
            type="button"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-[#e2e8f0] text-slate-950 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            aria-label={isPlaying ? "Pause background music" : "Play background music"}
            title={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? (
              <Disc className="w-5 h-5 animate-spin text-slate-950" style={{ animationDuration: "3s" }} />
            ) : (
              <Play className="w-4 h-4 translate-x-0.5 text-slate-950" />
            )}
          </button>

          {/* Equalizer Visualizer & Track Label */}
          <div className="flex items-center gap-2.5 px-2 py-0.5 text-left text-xs font-mono tracking-tight text-white/90">
            {/* Sound Bars Animation */}
            <div className="flex items-end gap-0.5 h-4 w-4">
              <span
                className={`w-1 bg-[#e2e8f0] rounded-full transition-all duration-300 ${
                  isPlaying && !isMuted ? "h-4 animate-pulse" : "h-1.5 opacity-40"
                }`}
              />
              <span
                className={`w-1 bg-[#e2e8f0] rounded-full transition-all duration-300 ${
                  isPlaying && !isMuted ? "h-3 animate-pulse delay-75" : "h-2 opacity-40"
                }`}
              />
              <span
                className={`w-1 bg-[#e2e8f0] rounded-full transition-all duration-300 ${
                  isPlaying && !isMuted ? "h-4 animate-pulse delay-150" : "h-1 opacity-40"
                }`}
              />
            </div>

            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-[11px] leading-tight flex items-center gap-1">
                <Music className="w-3 h-3 text-[#e2e8f0]" />
                H-Town Vibe
              </span>
              <span className="text-[9px] text-white/60 leading-tight">
                {isPlaying ? "Looping Background Audio (1:22 - 2:16)" : "Tap Play to Listen"}
              </span>
            </div>
          </div>

          {/* Mute Button */}
          <button
            onClick={toggleMute}
            type="button"
            className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label={isMuted ? "Unmute sound" : "Mute sound"}
            title={isMuted ? "Unmute sound" : "Mute sound"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Play Prompt Hint if Not Playing Yet */}
        {!isPlaying && isPlayerReady && (
          <span className="hidden md:inline-flex items-center gap-1.5 bg-[#1b1b1b]/90 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-full border border-white/10 shadow-lg animate-bounce">
            🎵 Click anywhere to start background music
          </span>
        )}
      </div>
    </>
  );
}
