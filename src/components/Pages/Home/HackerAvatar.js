import React from 'react';

export default function HackerAvatar() {
  return (
    <div className="hacker-avatar-container">
      <div className="hud-ring-wrapper">
        <svg
          viewBox="0 0 340 340"
          className="hacker-avatar-svg"
          role="img"
          aria-label="Cybersecurity Hacker Avatar Emblem"
        >
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00ff41" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#051c0c" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#030905" stopOpacity="1" />
            </radialGradient>
            <linearGradient id="visorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00ff41" />
              <stop offset="50%" stopColor="#bbf7d0" />
              <stop offset="100%" stopColor="#00ff41" />
            </linearGradient>
            <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <clipPath id="circleClip">
              <circle cx="170" cy="170" r="128" />
            </clipPath>
          </defs>

          {/* Outer Rotating HUD Rings */}
          <g className="hud-spin-slow">
            <circle
              cx="170"
              cy="170"
              r="156"
              fill="none"
              stroke="#00ff41"
              strokeWidth="2"
              strokeDasharray="24 14 6 14"
              opacity="0.65"
            />
            <circle
              cx="170"
              cy="170"
              r="146"
              fill="none"
              stroke="#00ff41"
              strokeWidth="5"
              strokeDasharray="52 38 14 26"
              opacity="0.85"
              filter="url(#neonGlow)"
            />
          </g>

          <g className="hud-spin-reverse">
            <circle
              cx="170"
              cy="170"
              r="136"
              fill="none"
              stroke="#22c55e"
              strokeWidth="1.5"
              strokeDasharray="4 8"
              opacity="0.7"
            />
          </g>

          {/* Inner Circle Base */}
          <circle cx="170" cy="170" r="128" fill="url(#coreGlow)" stroke="#00ff41" strokeWidth="2.5" />

          {/* Subtle Binary & Grid inside Circle */}
          <g clipPath="url(#circleClip)" opacity="0.22" fill="#00ff41" fontFamily="JetBrains Mono, monospace" fontSize="11">
            <text x="64" y="80">01101010 01100101 01110010</text>
            <text x="52" y="102">10010110 00110101 11010010</text>
            <text x="68" y="124">01001010 10110100 01101101</text>
            <text x="56" y="146">11001011 01011010 10010111</text>
            <text x="60" y="168">00110110 10100101 01101001</text>
          </g>

          {/* Hacker Character Silhouette inside Circle */}
          <g clipPath="url(#circleClip)">
            {/* Shoulders & Tactical Jacket */}
            <path
              d="M66 310 C70 245, 108 218, 170 218 C232 218, 270 245, 274 310 Z"
              fill="#0b1510"
              stroke="#1f4029"
              strokeWidth="2.5"
            />
            {/* Jacket Straps / Tech Lines */}
            <path d="M126 226 L138 308 M214 226 L202 308" stroke="#00ff41" strokeWidth="1.8" opacity="0.55" />
            <path d="M154 222 L170 264 L186 222" fill="none" stroke="#00ff41" strokeWidth="2" opacity="0.7" />
            <line x1="170" y1="264" x2="170" y2="308" stroke="#00ff41" strokeWidth="1.5" opacity="0.5" />

            {/* Outer Hood */}
            <path
              d="M170 84 C118 84, 96 132, 104 196 C108 218, 128 232, 170 232 C212 232, 232 218, 236 196 C244 132, 222 84, 170 84 Z"
              fill="#0d1a12"
              stroke="#00ff41"
              strokeWidth="2.2"
            />

            {/* Inner Hood Shadow */}
            <path
              d="M170 100 C130 100, 114 138, 120 192 C126 212, 144 222, 170 222 C196 222, 214 212, 220 192 C226 138, 210 100, 170 100 Z"
              fill="#030805"
            />

            {/* Tactical Lower Face Mask */}
            <path
              d="M132 168 L170 180 L208 168 L202 206 C194 216, 182 222, 170 222 C158 222, 146 216, 138 206 Z"
              fill="#112217"
              stroke="#22c55e"
              strokeWidth="1.6"
            />
            {/* Mask Vent Lines */}
            <line x1="152" y1="194" x2="188" y2="194" stroke="#00ff41" strokeWidth="1.4" opacity="0.65" />
            <line x1="158" y1="202" x2="182" y2="202" stroke="#00ff41" strokeWidth="1.4" opacity="0.5" />

            {/* Cyber Visor Frame */}
            <path
              d="M124 146 L170 154 L216 146 L210 170 L170 176 L130 170 Z"
              fill="#05140a"
              stroke="#00ff41"
              strokeWidth="2"
            />

            {/* Glowing Neon Visor Slit */}
            <path
              d="M131 153 L170 160 L209 153 L205 163 L170 169 L135 163 Z"
              fill="url(#visorGrad)"
              filter="url(#neonGlow)"
            />
          </g>

          {/* HUD Crosshair Ticks */}
          <line x1="170" y1="6" x2="170" y2="22" stroke="#00ff41" strokeWidth="2.5" />
          <line x1="170" y1="318" x2="170" y2="334" stroke="#00ff41" strokeWidth="2.5" />
          <line x1="6" y1="170" x2="22" y2="170" stroke="#00ff41" strokeWidth="2.5" />
          <line x1="318" y1="170" x2="334" y2="170" stroke="#00ff41" strokeWidth="2.5" />
        </svg>
      </div>

      <div className="hud-node-tag">NODE: JEREMIA_SIBARANI // AGENT</div>
    </div>
  );
}
