import { useEffect, useRef, useId } from "react";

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
              event.target.unMute();
              event.target.setVolume(80);
              if (typeof event.target.seekTo === "function") {
                event.target.seekTo(startTime, true);
              }
              const playPromise = event.target.playVideo();
              if (playPromise !== undefined && typeof playPromise.then === "function") {
                playPromise.catch(() => {
                  // Autoplay blocked by browser policy; user interaction listener will trigger playVideo
                });
              }
            },
            onStateChange: (event: YTPlayerEvent) => {
              if (!isMounted) return;
              const playerState = window.YT?.PlayerState;
              if (playerState && typeof event.data === "number") {
                if (event.data === playerState.ENDED) {
                  // Seek back to startTime and re-trigger play for continuous loop
                  if (typeof event.target.seekTo === "function") {
                    event.target.seekTo(startTime, true);
                  }
                  event.target.playVideo();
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

  // Interval timer to enforce precise looping range (startTime to endTime) continuously
  useEffect(() => {
    const interval = setInterval(() => {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
        try {
          const currentTime = playerRef.current.getCurrentTime();
          if (currentTime >= endTime || (currentTime > 0 && currentTime < startTime - 2)) {
            playerRef.current.seekTo(startTime, true);
            playerRef.current.playVideo();
          }
        } catch {
          // ignore
        }
      }
    }, 250);

    return () => clearInterval(interval);
  }, [startTime, endTime]);

  // Handle user interaction to start audio if initial unmuted autoplay was blocked
  useEffect(() => {
    let started = false;

    const handleInteraction = () => {
      if (started) return;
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
          started = true;
        } catch {
          // ignore
        }
      }
    };

    const events = ["pointerdown", "keydown", "scroll", "mousemove", "touchstart", "click"];
    events.forEach((ev) => window.addEventListener(ev, handleInteraction, { passive: true }));

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, handleInteraction));
    };
  }, [startTime, endTime]);

  return (
    <div className="fixed -top-[9999px] -left-[9999px] opacity-0 pointer-events-none aria-hidden" data-webild-section="BackgroundAudio">
      <div id={containerId} />
    </div>
  );
}
