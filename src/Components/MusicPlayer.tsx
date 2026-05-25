import { useState, useRef } from 'react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggle = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setError(false);
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setError(true);
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="bg-white/85 backdrop-blur-sm rounded-2xl shadow-md border border-green-200 px-4 py-3 flex items-center gap-3">
      {/* SomaFM Groove Salad — ücretsiz ambient/lofi radyo, embedding kısıtı yok */}
      <audio
        ref={audioRef}
        src="https://ice2.somafm.com/groovesalad-256-mp3"
        preload="none"
      />

      <div className="flex flex-col leading-tight">
        <span className="text-xs font-semibold text-green-700">🎵 Lofi Radio</span>
        <span className="text-xs text-gray-400">
          {error ? '⚠ bağlanamadı' : isPlaying ? 'Çalıyor...' : 'Groove Salad'}
        </span>
      </div>

      <button
        onClick={toggle}
        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer flex-shrink-0 ${
          isPlaying
            ? 'bg-green-600 text-white hover:bg-green-700'
            : 'bg-green-100 text-green-700 hover:bg-green-200'
        }`}
        title={isPlaying ? 'Durdur' : 'Başlat'}
      >
        {isPlaying ? (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
          </svg>
        ) : (
          <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
    </div>
  );
}
