import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import profileImg from "@/assets/profile.png";



const INTRODUCTION =
  "Hey there! I'm Harshitha Makina, a final-year Artificial Intelligence and Machine Learning student. I'm passionate about building with Python, exploring Machine Learning and Generative AI, and developing practical applications. Welcome to my portfolio! Feel free to explore my projects, learn about my journey, or chat with my AI assistant to know more about me.";
const SPOKEN_INTRODUCTION = INTRODUCTION.replace(
  "Harshitha Makina",
  "Harshithuh Muhkeena",
);

type PlaybackStatus = "ready" | "speaking" | "paused" | "finished" | "unsupported" | "error";

function getPreferredVoice(voices: SpeechSynthesisVoice[]) {
  const englishVoices = voices.filter((voice) => /^en(-|$)/i.test(voice.lang));
  const femaleVoice = englishVoices.find((voice) =>
    /\b(female|samantha|victoria|karen|susan|zira|jenny|aria|ava|emma|michelle|allison|joanna|kendra|salli|ivy|tessa|moira|fiona|veena|heera|priya)\b/i.test(
      voice.name,
    ),
  );

  return (
    femaleVoice ??
    englishVoices.find((voice) => /^en-US$/i.test(voice.lang)) ??
    englishVoices[0]
  );
}

export function AiWelcome() {
  const [showOverlay, setShowOverlay] = useState(true);
  
  const [playbackStatus, setPlaybackStatus] = useState<PlaybackStatus>("ready");
  const [level, setLevel] = useState(0);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      typeof SpeechSynthesisUtterance === "undefined"
    ) {
      setPlaybackStatus("unsupported");
      return;
    }
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (playbackStatus !== "speaking") {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      setLevel(0);
      return;
    }

    const animate = (time: number) => {
      setLevel(0.35 + Math.abs(Math.sin(time / 180)) * 0.65);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [playbackStatus]);

  const cancelSpeech = useCallback(() => {
    if (utteranceRef.current) {
      utteranceRef.current.onstart = null;
      utteranceRef.current.onend = null;
      utteranceRef.current.onerror = null;
      utteranceRef.current = null;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const playIntroduction = () => {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      setPlaybackStatus("unsupported");
      return;
    }

    cancelSpeech();
    const utterance = new SpeechSynthesisUtterance(SPOKEN_INTRODUCTION);
    const voice = getPreferredVoice(window.speechSynthesis.getVoices());
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = "en-US";
    }
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onstart = () => setPlaybackStatus("speaking");
    utterance.onend = () => {
      utteranceRef.current = null;
      setPlaybackStatus("finished");
    };
    utterance.onerror = (event) => {
      utteranceRef.current = null;
      setPlaybackStatus(event.error === "canceled" ? "ready" : "error");
    };

    utteranceRef.current = utterance;
    setPlaybackStatus("speaking");
    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      utteranceRef.current = null;
      setPlaybackStatus("error");
    }
  };

  const pauseIntroduction = () => {
    window.speechSynthesis.pause();
    setPlaybackStatus("paused");
  };

  const resumeIntroduction = () => {
    window.speechSynthesis.resume();
    setPlaybackStatus("speaking");
  };

  const dismiss = () => {
  cancelSpeech();
  setPlaybackStatus("ready");
  setShowOverlay(false);
};

  const speaking = playbackStatus === "speaking";
  const glow = 1 + level * 0.06;
  const statusMessage = {
    ready: "Ready to play",
    speaking: "Playing voice introduction",
    paused: "Voice introduction paused",
    finished: "Voice introduction finished",
    unsupported: "Speech synthesis is not supported in this browser.",
    error: "Could not play the voice introduction. Please try again.",
  }[playbackStatus];

  return (
    <>
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-[#050505]/92 px-6 py-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label="AI welcome greeting"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass my-auto w-full max-w-xl rounded-3xl p-7 text-center md:p-10"
            >
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div
                    className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[var(--cyan)]/40 to-[var(--purple)]/40 blur-2xl transition-opacity duration-100"
                    style={{ opacity: 0.45 + level * 0.55 }}
                  />
                  <div
                    className="relative aspect-[895/1120] w-32 overflow-hidden rounded-2xl border border-white/10 p-1 transition-transform duration-75 md:w-40"
                    style={{ transform: `scale(${glow})` }}
                  >
                    <div
                      className="absolute inset-0 animate-spin rounded-full bg-[conic-gradient(from_0deg,transparent,var(--cyan),transparent,var(--purple),transparent)]"
                      style={{ animationDuration: speaking ? "3s" : "8s" }}
                    />
                    <img
                      src={profileImg}
                      alt="Harshitha Makina AI avatar"
                      width={895}
                      height={1120}
                      className="relative h-full w-full rounded-xl object-contain"
                    />
                    {/* blink pass */}
                    <motion.div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-2xl bg-black"
                      animate={{ opacity: [0, 0, 0.55, 0] }}
                      transition={{ duration: 0.28, repeat: Infinity, repeatDelay: 4.2 }}
                    />
                  </div>
                  <div className="mt-4 flex h-6 items-end justify-center gap-1">
                    {[0.5, 0.9, 1.3, 0.9, 0.5].map((m, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-gradient-to-t from-[var(--cyan)] to-[var(--purple)] transition-[height] duration-75"
                        style={{
                          height: `${speaking ? Math.max(4, level * 22 * m) : 4}px`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/5 px-3 py-1 font-mono text-[11px] text-[var(--cyan)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--cyan)]" />
                harshitha.ai · online
              </div>

              <h2 className="text-2xl font-bold md:text-3xl">
                Welcome to <span className="text-gradient">My AI World</span>
              </h2>
              <p className="mt-3 text-base font-semibold text-foreground md:text-lg">
                Hey, I&apos;m Harshitha Makina.
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                {INTRODUCTION}
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  onClick={dismiss}
                  className="glow-cyan inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--cyan)] to-[var(--purple)] px-6 py-3 text-sm font-semibold text-background transition hover:opacity-90 sm:w-auto"
                >
                  <ArrowDown className="h-4 w-4" /> Explore My Portfolio
                </button>
                
              </div>

              <div className="mt-5 flex items-center justify-center gap-4 font-mono text-[11px] text-muted-foreground">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                  <button
                    onClick={playIntroduction}
                    disabled={playbackStatus === "speaking" || playbackStatus === "paused" || playbackStatus === "unsupported"}
                    className="inline-flex items-center gap-1.5 text-[var(--cyan)] transition hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Play voice introduction"
                  >
                    <Play className="h-3.5 w-3.5" /> Play
                  </button>
                  <button
                    onClick={pauseIntroduction}
                    disabled={!speaking}
                    className="inline-flex items-center gap-1.5 text-[var(--cyan)] transition hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Pause voice introduction"
                  >
                    <Pause className="h-3.5 w-3.5" /> Pause
                  </button>
                  <button
                    onClick={resumeIntroduction}
                    disabled={playbackStatus !== "paused"}
                    className="inline-flex items-center gap-1.5 text-[var(--cyan)] transition hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Resume voice introduction"
                  >
                    <Play className="h-3.5 w-3.5" /> Resume
                  </button>
                  <button
                    onClick={playIntroduction}
                    disabled={playbackStatus === "unsupported"}
                    className="inline-flex items-center gap-1.5 text-[var(--cyan)] transition hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Replay voice introduction"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Replay
                  </button>
                </div>
              </div>
              <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
                {statusMessage}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      

      
      
    </>
  );
}
