import { useCallback, useEffect, useRef } from "react";

type Tone = {
  frequency: number;
  start: number;
  duration: number;
  volume: number;
  type?: OscillatorType;
};

/** Lightweight synthesized sounds with no network requests or audio assets. */
export function useSound() {
  const audioContextRef = useRef<AudioContext | null>(null);

  const getContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }

    const context = audioContextRef.current;
    if (context.state === "suspended") {
      void context.resume();
    }
    return context;
  }, []);

  const playTones = useCallback(
    (tones: Tone[]) => {
      const context = getContext();
      const now = context.currentTime;

      tones.forEach(({ frequency, start, duration, volume, type = "square" }) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const startAt = now + start;
        const endAt = startAt + duration;

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, startAt);
        gain.gain.setValueAtTime(0.001, startAt);
        gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.001, endAt);

        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(startAt);
        oscillator.stop(endAt + 0.01);
      });
    },
    [getContext],
  );

  const playButtonClick = useCallback(() => {
    playTones([{ frequency: 160, start: 0, duration: 0.045, volume: 0.055 }]);
  }, [playTones]);

  const playStart = useCallback(() => {
    playTones([
      { frequency: 523.25, start: 0, duration: 0.08, volume: 0.09 },
      { frequency: 783.99, start: 0.09, duration: 0.14, volume: 0.11, type: "sine" },
    ]);
  }, [playTones]);

  const playComplete = useCallback(() => {
    playTones([
      { frequency: 659.25, start: 0, duration: 0.16, volume: 0.1, type: "sine" },
      { frequency: 783.99, start: 0.17, duration: 0.16, volume: 0.11, type: "sine" },
      { frequency: 1046.5, start: 0.35, duration: 0.34, volume: 0.13, type: "sine" },
    ]);
  }, [playTones]);

  useEffect(
    () => () => {
      audioContextRef.current?.close().catch(() => undefined);
    },
    [],
  );

  return { playButtonClick, playStart, playComplete };
}
