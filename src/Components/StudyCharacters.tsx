function TypingCat() {
  return (
    <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Laptop screen */}
      <rect x="18" y="72" width="84" height="52" rx="4" fill="#1f2937"/>
      <rect x="21" y="75" width="78" height="46" rx="2" fill="#0f172a"/>
      {/* Code lines on screen */}
      <line x1="28" y1="84" x2="62" y2="84" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" opacity="0.85"/>
      <line x1="28" y1="91" x2="74" y2="91" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" opacity="0.85"/>
      <line x1="28" y1="98" x2="56" y2="98" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" opacity="0.85"/>
      <line x1="28" y1="105" x2="68" y2="105" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" opacity="0.85"/>
      <line x1="28" y1="112" x2="52" y2="112" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" opacity="0.85"/>
      {/* Blinking cursor */}
      <rect x="53" y="108" width="3" height="8" rx="1" fill="#4ade80"
        style={{ animation: 'cursor-blink 1s step-end infinite' }}/>
      {/* Laptop keyboard */}
      <rect x="14" y="122" width="92" height="13" rx="4" fill="#374151"/>
      <rect x="18" y="119" width="84" height="5" rx="2" fill="#374151"/>
      {/* Keyboard keys detail */}
      <rect x="20" y="125" width="8" height="6" rx="1" fill="#4b5563"/>
      <rect x="31" y="125" width="8" height="6" rx="1" fill="#4b5563"/>
      <rect x="42" y="125" width="8" height="6" rx="1" fill="#4b5563"/>
      <rect x="53" y="125" width="8" height="6" rx="1" fill="#4b5563"/>
      <rect x="64" y="125" width="8" height="6" rx="1" fill="#4b5563"/>
      <rect x="75" y="125" width="8" height="6" rx="1" fill="#4b5563"/>
      <rect x="86" y="125" width="8" height="6" rx="1" fill="#4b5563"/>
      {/* Cat body (hunched forward over laptop) */}
      <ellipse cx="60" cy="116" rx="26" ry="14" fill="#f5e6c8"/>
      {/* Left paw on keyboard */}
      <ellipse cx="32" cy="126" rx="14" ry="7" fill="#f5e6c8" transform="rotate(-6,32,126)"/>
      {/* Right paw on keyboard */}
      <ellipse cx="88" cy="126" rx="14" ry="7" fill="#f5e6c8" transform="rotate(6,88,126)"/>
      {/* Cat head */}
      <circle cx="60" cy="46" r="28" fill="#f5e6c8"/>
      {/* Ear outer L */}
      <polygon points="34,32 24,8 46,26" fill="#f5e6c8"/>
      {/* Ear outer R */}
      <polygon points="86,32 96,8 74,26" fill="#f5e6c8"/>
      {/* Ear inner L */}
      <polygon points="35,30 27,11 44,25" fill="#fbb6ce"/>
      {/* Ear inner R */}
      <polygon points="85,30 93,11 76,25" fill="#fbb6ce"/>
      {/* Headphone band */}
      <path d="M28,44 C28,18 60,14 60,14 C60,14 92,18 92,44"
        stroke="#374151" strokeWidth="5" strokeLinecap="round" fill="none"/>
      {/* Left cup */}
      <rect x="16" y="40" width="15" height="18" rx="6" fill="#1f2937"/>
      {/* Right cup */}
      <rect x="89" y="40" width="15" height="18" rx="6" fill="#1f2937"/>
      {/* Sleepy eyes */}
      <path d="M44,45 C47,40 52,40 55,45"
        stroke="#2d1b0e" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M65,45 C68,40 73,40 76,45"
        stroke="#2d1b0e" strokeWidth="3" strokeLinecap="round" fill="none"/>
      {/* Nose */}
      <ellipse cx="60" cy="53" rx="3.5" ry="2.5" fill="#fbb6ce"/>
      {/* Mouth */}
      <path d="M55,58 Q60,63 65,58" stroke="#e07070" strokeWidth="2" strokeLinecap="round" fill="none"/>
      {/* Blush */}
      <ellipse cx="42" cy="58" rx="8" ry="5" fill="#fca5a5" opacity="0.4"/>
      <ellipse cx="78" cy="58" rx="8" ry="5" fill="#fca5a5" opacity="0.4"/>
      {/* Whiskers L */}
      <line x1="20" y1="50" x2="46" y2="55" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="20" y1="57" x2="46" y2="57" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round"/>
      {/* Whiskers R */}
      <line x1="74" y1="55" x2="100" y2="50" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="74" y1="57" x2="100" y2="57" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round"/>
      {/* Screen glow on cat face */}
      <ellipse cx="60" cy="70" rx="30" ry="10" fill="#4ade80" opacity="0.06"/>
    </svg>
  );
}

function StudyGirl() {
  return (
    <svg width="100" height="140" viewBox="0 0 100 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair buns */}
      <circle cx="18" cy="32" r="13" fill="#c084fc"/>
      <circle cx="82" cy="32" r="13" fill="#c084fc"/>
      <circle cx="18" cy="32" r="5" fill="#a855f7"/>
      <circle cx="82" cy="32" r="5" fill="#a855f7"/>
      {/* Hair back */}
      <ellipse cx="50" cy="46" rx="32" ry="35" fill="#c084fc"/>
      {/* Face */}
      <circle cx="50" cy="46" r="24" fill="#fde8d0"/>
      {/* Hair fringe */}
      <path d="M27,40 Q26,20 50,17 Q74,20 73,40 Q64,30 50,30 Q36,30 27,40" fill="#c084fc"/>
      {/* Left eye */}
      <ellipse cx="38" cy="46" rx="7" ry="8" fill="#1a0a00"/>
      <ellipse cx="38" cy="46" rx="6" ry="7" fill="#7c3aed"/>
      <ellipse cx="38" cy="46" rx="4.5" ry="5.5" fill="#4c1d95"/>
      <circle cx="36" cy="43" r="2.2" fill="white"/>
      <circle cx="40" cy="48" r="1.2" fill="white" opacity="0.5"/>
      {/* Right eye */}
      <ellipse cx="62" cy="46" rx="7" ry="8" fill="#1a0a00"/>
      <ellipse cx="62" cy="46" rx="6" ry="7" fill="#7c3aed"/>
      <ellipse cx="62" cy="46" rx="4.5" ry="5.5" fill="#4c1d95"/>
      <circle cx="60" cy="43" r="2.2" fill="white"/>
      <circle cx="64" cy="48" r="1.2" fill="white" opacity="0.5"/>
      {/* Eyebrows */}
      <path d="M31,36 Q38,33 44,35" stroke="#7e22ce" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
      <path d="M56,35 Q62,33 69,36" stroke="#7e22ce" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
      {/* Nose */}
      <ellipse cx="50" cy="54" rx="2" ry="1.5" fill="#d48067" opacity="0.6"/>
      {/* Smile */}
      <path d="M43,59 Q50,65 57,59" stroke="#e07070" strokeWidth="2" strokeLinecap="round" fill="none"/>
      {/* Blush */}
      <ellipse cx="32" cy="56" rx="7" ry="4" fill="#fca5a5" opacity="0.5"/>
      <ellipse cx="68" cy="56" rx="7" ry="4" fill="#fca5a5" opacity="0.5"/>
      {/* Neck */}
      <rect x="45" y="69" width="10" height="10" fill="#fde8d0"/>
      {/* Uniform body */}
      <path d="M14,140 Q17,84 50,80 Q83,84 86,140 Z" fill="#86efac"/>
      <path d="M39,80 L50,96 L61,80" fill="#4ade80"/>
      <ellipse cx="50" cy="91" rx="4.5" ry="4.5" fill="#f9a8d4"/>
      {/* Arms */}
      <path d="M20,92 Q10,96 13,116 Q15,124 22,120"
        stroke="#fde8d0" strokeWidth="10" strokeLinecap="round" fill="none"/>
      <path d="M80,92 Q90,96 87,116 Q85,124 78,120"
        stroke="#fde8d0" strokeWidth="10" strokeLinecap="round" fill="none"/>
      {/* Book */}
      <rect x="20" y="96" width="36" height="26" rx="3" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2"/>
      <line x1="38" y1="96" x2="38" y2="122" stroke="#ca8a04" strokeWidth="2"/>
      <line x1="23" y1="103" x2="36" y2="103" stroke="#ca8a04" strokeWidth="1" opacity="0.4"/>
      <line x1="23" y1="108" x2="36" y2="108" stroke="#ca8a04" strokeWidth="1" opacity="0.4"/>
      <line x1="23" y1="113" x2="36" y2="113" stroke="#ca8a04" strokeWidth="1" opacity="0.4"/>
      <line x1="40" y1="103" x2="53" y2="103" stroke="#ca8a04" strokeWidth="1" opacity="0.4"/>
      <line x1="40" y1="108" x2="53" y2="108" stroke="#ca8a04" strokeWidth="1" opacity="0.4"/>
      <line x1="40" y1="113" x2="53" y2="113" stroke="#ca8a04" strokeWidth="1" opacity="0.4"/>
      {/* Pencil behind ear */}
      <rect x="66" y="35" width="4" height="22" rx="2" fill="#fbbf24"
        transform="rotate(15,66,35)"/>
      <polygon points="66,57 70,57 68,63" fill="#fde68a"
        transform="rotate(15,68,57)"/>
    </svg>
  );
}

export default function StudyCharacters() {
  return (
    <>
      <div
        className="hidden lg:block fixed bottom-0 left-6 z-20 select-none"
        style={{ animation: 'bob 5s ease-in-out infinite', animationDelay: '0.2s' }}
      >
        <TypingCat />
      </div>
      <div
        className="hidden lg:block fixed bottom-0 right-6 z-20 select-none"
        style={{ animation: 'bob 6s ease-in-out infinite', animationDelay: '1.4s' }}
      >
        <StudyGirl />
      </div>
    </>
  );
}
