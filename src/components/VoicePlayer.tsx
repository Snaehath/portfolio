import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "@/lib/i18n";
import voice from "@/lib/voice.json";

// One rounded bar per loudness sample of the real recording, in a 0–100 tall box.
const BARS = voice.peaks.map((peak, i) => `M${i + 0.5} ${50 - peak * 48}V${50 + peak * 48}`).join("");

const Waveform: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
  <svg viewBox={`0 0 ${voice.peaks.length} 100`} preserveAspectRatio="none" aria-hidden className={`absolute inset-0 w-full h-full ${className}`} style={style}>
    <path d={BARS} stroke="currentColor" strokeWidth="0.55" />
  </svg>
);

/** The hero voice: a TinyTTS recording whose waveform and words light up as it plays. */
export const VoicePlayer: React.FC = () => {
  const { t } = useTranslations();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      setTime(audioRef.current?.currentTime ?? 0);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  };

  const seek = (seconds: number) => {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setTime(seconds);
  };

  return (
    <div>
      <audio
        ref={audioRef}
        src="audio/voice.mp3"
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setTime(0)}
      />
      <div className="flex items-center gap-4 sm:gap-6">
        <button onClick={toggle} aria-label={t(playing ? "Pause the voice" : "Play the voice")} className="play-button">
          {playing ? <Pause size={26} fill="currentColor" aria-hidden /> : <Play size={26} fill="currentColor" className="ml-1" aria-hidden />}
        </button>
        <div className="waveform relative flex-1 h-20 sm:h-28">
          <Waveform className="text-white/45" />
          <Waveform className="text-spark" style={{ clipPath: `inset(0 ${100 - (time / voice.duration) * 100}% 0 0)` }} />
          <input
            type="range"
            min={0}
            max={voice.duration}
            step={0.1}
            value={time}
            onChange={event => seek(Number(event.target.value))}
            aria-label={t("Position in the audio")}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
      </div>
      <p lang="en" className="mt-4 text-lg sm:text-xl font-medium leading-snug text-balance text-white/75">
        {voice.words.map(([word, start], i) => (
          <span key={i} className={time > 0 && time >= Number(start) ? "text-spark" : undefined}>{word} </span>
        ))}
      </p>
      <p className="mt-1 text-sm text-white/75">{t("Spoken by TinyTTS, which I trained on an RTX 3050 laptop with 4 GB of VRAM and 16 GB of RAM.")}</p>
    </div>
  );
};
