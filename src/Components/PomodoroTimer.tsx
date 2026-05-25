import { useState, useEffect, useRef } from 'react';

const MODES = {
  work:       { label: '🍅 Çalışma',   seconds: 25 * 60 },
  shortBreak: { label: '☕ Kısa Mola',  seconds:  5 * 60 },
  longBreak:  { label: '🌙 Uzun Mola', seconds: 15 * 60 },
} as const;

type Mode = keyof typeof MODES;

export default function PomodoroTimer() {
  const [mode, setMode]         = useState<Mode>('work');
  const [timeLeft, setTimeLeft] = useState(MODES.work.seconds);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setTimeLeft(MODES[mode].seconds);
    setIsRunning(false);
  }, [mode]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            if (mode === 'work') setSessions((s) => s + 1);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning, mode]);

  const total      = MODES[mode].seconds;
  const progress   = (total - timeLeft) / total;
  const minutes    = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds    = (timeLeft % 60).toString().padStart(2, '0');
  const r          = 44;
  const circ       = 2 * Math.PI * r;
  const dashOffset = circ * (1 - progress);

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-green-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-green-800">⏱ Pomodoro</h2>
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
          🍅 × {sessions} seans
        </span>
      </div>

      <div className="flex gap-1 bg-green-50 rounded-lg p-1 mb-5">
        {(Object.keys(MODES) as Mode[]).map((key) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              mode === key ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500 hover:text-green-600'
            }`}
          >
            {MODES[key].label}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-5">
        <div className="relative">
          <svg width="120" height="120" className="-rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r={r} stroke="#dcfce7" strokeWidth="9" fill="none" />
            <circle
              cx="60" cy="60" r={r}
              stroke="#16a34a"
              strokeWidth="9"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 0.6s ease' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center rotate-0">
            <span className="text-2xl font-bold text-green-800 tabular-nums leading-none">
              {minutes}:{seconds}
            </span>
            <span className="text-xs text-green-500 mt-1">
              {isRunning ? 'odaklan 🌿' : 'hazır'}
            </span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setIsRunning((r) => !r)}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl text-sm transition-colors cursor-pointer"
          >
            {isRunning ? '⏸ Durdur' : '▶ Başlat'}
          </button>
          <button
            onClick={() => { setIsRunning(false); setTimeLeft(MODES[mode].seconds); }}
            className="px-4 py-2 border border-green-200 text-green-700 hover:bg-green-50 rounded-xl text-sm transition-colors cursor-pointer"
          >
            ↺ Sıfırla
          </button>
        </div>
      </div>
    </div>
  );
}
