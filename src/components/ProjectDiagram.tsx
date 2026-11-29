import {ProjectDiagramKey} from '../data/projects';

interface ProjectDiagramProps {
  kind: ProjectDiagramKey;
  className?: string;
}

export function ProjectDiagram({kind, className = ''}: ProjectDiagramProps) {
  switch (kind) {
    case 'pty-ring':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="pty-ring PTY ring buffer and Unix socket schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          {/* Left: PTY shell */}
          <rect x="26" y="48" width="106" height="104" rx="4" stroke="#464349" strokeOpacity="0.8" />
          <text x="38" y="68" fill="#8c8b94" fontSize="9" fontFamily="JetBrains Mono, monospace">
            zsh · pty
          </text>
          <line x1="26" y1="78" x2="132" y2="78" stroke="#464349" strokeOpacity="0.5" />
          <rect x="38" y="92" width="66" height="5" rx="1.5" fill="#707587" />
          <rect x="38" y="106" width="82" height="5" rx="1.5" fill="#5a5c6b" fillOpacity="0.65" />
          <rect x="38" y="120" width="54" height="5" rx="1.5" fill="#5a5c6b" fillOpacity="0.5" />
          <text x="38" y="142" fill="#707587" fontSize="8" fontFamily="JetBrains Mono, monospace">
            OSC 133
          </text>

          {/* Center: Ring buffer */}
          <line x1="132" y1="100" x2="162" y2="100" stroke="#707587" strokeDasharray="3 3" />
          <circle cx="210" cy="100" r="44" stroke="#464349" strokeWidth="8" />
          <circle
            cx="210"
            cy="100"
            r="44"
            stroke="#707587"
            strokeWidth="8"
            strokeDasharray="165 112"
            strokeDashoffset="24"
          />
          <circle cx="210" cy="100" r="24" fill="#1b1a20" stroke="#5a5c6b" strokeOpacity="0.55" />
          <text x="195" y="103" fill="#d5d6db" fontSize="10" fontFamily="JetBrains Mono, monospace">
            n=20
          </text>

          {/* Right: Unix socket output */}
          <line x1="258" y1="100" x2="288" y2="100" stroke="#707587" strokeDasharray="3 3" />
          <rect x="288" y="48" width="106" height="104" rx="4" fill="#1b1a20" stroke="#707587" strokeOpacity="0.7" />
          <text x="300" y="68" fill="#d5d6db" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            $PTY_RING_SOCK
          </text>
          <line x1="288" y1="78" x2="394" y2="78" stroke="#464349" strokeOpacity="0.6" />
          <rect x="300" y="92" width="76" height="5" rx="1.5" fill="#d5d6db" fillOpacity="0.75" />
          <rect x="300" y="106" width="60" height="5" rx="1.5" fill="#8c8b94" fillOpacity="0.6" />
          <rect x="300" y="120" width="72" height="5" rx="1.5" fill="#5a5c6b" fillOpacity="0.6" />
          <text x="300" y="142" fill="#8c8b94" fontSize="8" fontFamily="JetBrains Mono, monospace">
            exit · cwd · ms
          </text>
        </svg>
      );

    case 'omnispex':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="omnispex probability distribution and Rust FFI schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          {/* Distribution histogram */}
          <line x1="32" y1="154" x2="242" y2="154" stroke="#464349" />
          {[18, 34, 62, 92, 108, 96, 68, 42, 24, 12].map((h, idx) => (
            <rect
              key={idx}
              x={40 + idx * 20}
              y={154 - h}
              width="13"
              height={h}
              rx="1.5"
              fill={idx === 4 ? '#d5d6db' : idx >= 3 && idx <= 6 ? '#707587' : '#464349'}
              fillOpacity={idx === 4 ? 0.85 : 0.75}
            />
          ))}
          <text x="32" y="34" fill="#8c8b94" fontSize="9" fontFamily="JetBrains Mono, monospace">
            omnispex_core · P(wounds)
          </text>

          {/* Right: Rust FFI / Wasm bridge stack */}
          <rect x="268" y="36" width="122" height="32" rx="3" fill="#1b1a20" stroke="#707587" />
          <text x="282" y="55" fill="#d5d6db" fontSize="9" fontFamily="JetBrains Mono, monospace">
            flutter_ui
          </text>

          <line x1="329" y1="68" x2="329" y2="86" stroke="#707587" />
          <rect x="268" y="86" width="122" height="28" rx="3" fill="#1b1a20" stroke="#5a5c6b" />
          <text x="282" y="103" fill="#8c8b94" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            c-abi / wasm
          </text>

          <line x1="329" y1="114" x2="329" y2="132" stroke="#707587" />
          <rect x="268" y="132" width="122" height="32" rx="3" fill="#222128" stroke="#464349" />
          <text x="282" y="151" fill="#d5d6db" fontSize="9" fontFamily="JetBrains Mono, monospace">
            rust engine
          </text>
        </svg>
      );

    case 'work-hours-tracker':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="work-hours-tracker shift timeline and Cloudflare D1 R2 schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          {/* Shift timeline bars */}
          <text x="28" y="34" fill="#8c8b94" fontSize="9" fontFamily="JetBrains Mono, monospace">
            shifts · d1 ledger
          </text>
          <line x1="28" y1="44" x2="246" y2="44" stroke="#464349" strokeOpacity="0.6" />
          {[
            {y: 58, x: 40, w: 120, active: false},
            {y: 80, x: 52, w: 146, active: false},
            {y: 102, x: 34, w: 162, active: true},
            {y: 124, x: 60, w: 118, active: false},
            {y: 146, x: 46, w: 136, active: false},
          ].map((row) => (
            <g key={row.y}>
              <rect x="28" y={row.y} width="218" height="12" rx="2" fill="#1f1e25" />
              <rect
                x={row.x}
                y={row.y}
                width={row.w}
                height="12"
                rx="2"
                fill={row.active ? '#d5d6db' : '#707587'}
                fillOpacity={row.active ? 0.85 : 0.6}
              />
            </g>
          ))}

          {/* Right: Widget + OpenXML export */}
          <rect x="272" y="34" width="120" height="58" rx="4" fill="#1b1a20" stroke="#707587" />
          <text x="284" y="54" fill="#d5d6db" fontSize="9" fontFamily="JetBrains Mono, monospace">
            android widget
          </text>
          <text x="284" y="74" fill="#8c8b94" fontSize="11" fontFamily="JetBrains Mono, monospace">
            07:42:18
          </text>

          <line x1="332" y1="92" x2="332" y2="114" stroke="#5a5c6b" strokeDasharray="3 3" />
          <rect x="272" y="114" width="120" height="52" rx="4" fill="#1b1a20" stroke="#464349" />
          <text x="284" y="135" fill="#8c8b94" fontSize="9" fontFamily="JetBrains Mono, monospace">
            r2 · openxml
          </text>
          <text x="284" y="152" fill="#707587" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            .xlsx · .docx
          </text>
        </svg>
      );

    case 'rig':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="rig workspace configuration and symlink tree schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          {/* Root config */}
          <rect x="28" y="76" width="116" height="48" rx="4" fill="#1b1a20" stroke="#707587" />
          <text x="40" y="97" fill="#d5d6db" fontSize="9" fontFamily="JetBrains Mono, monospace">
            rig.config.json
          </text>
          <text x="40" y="112" fill="#8c8b94" fontSize="8" fontFamily="JetBrains Mono, monospace">
            personal | wsl2
          </text>

          {/* Branches */}
          {[42, 80, 118, 156].map((y) => (
            <path
              key={y}
              d={`M144 100 C180 100 184 ${y} 226 ${y}`}
              stroke="#5a5c6b"
              strokeWidth="1.2"
            />
          ))}

          {[
            {y: 28, label: 'zsh + starship', active: true},
            {y: 66, label: 'git identity & hooks', active: false},
            {y: 104, label: 'yay / pacman apps', active: false},
            {y: 142, label: 'configs/bin + skills', active: false},
          ].map((node) => (
            <g key={node.label}>
              <rect
                x="226"
                y={node.y}
                width="164"
                height="28"
                rx="3"
                fill="#1b1a20"
                stroke={node.active ? '#707587' : '#464349'}
              />
              <text
                x="240"
                y={node.y + 17}
                fill={node.active ? '#d5d6db' : '#8c8b94'}
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'speedqueen-next':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="speedqueen-next Cloudflare Workers and Neon PostgreSQL queue schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          <rect x="28" y="42" width="104" height="116" rx="4" fill="#1b1a20" stroke="#464349" />
          <text x="40" y="64" fill="#d5d6db" fontSize="9" fontFamily="JetBrains Mono, monospace">
            edge worker
          </text>
          <text x="40" y="80" fill="#707587" fontSize="8" fontFamily="JetBrains Mono, monospace">
            next 16 · pl/en
          </text>
          <rect x="40" y="98" width="76" height="6" rx="1.5" fill="#5a5c6b" fillOpacity="0.7" />
          <rect x="40" y="112" width="62" height="6" rx="1.5" fill="#5a5c6b" fillOpacity="0.5" />
          <rect x="40" y="126" width="70" height="6" rx="1.5" fill="#707587" fillOpacity="0.75" />

          <line x1="132" y1="84" x2="176" y2="84" stroke="#707587" />
          <line x1="132" y1="126" x2="176" y2="126" stroke="#5a5c6b" strokeDasharray="3 3" />

          <rect x="176" y="42" width="216" height="58" rx="4" fill="#1b1a20" stroke="#707587" />
          <text x="190" y="63" fill="#d5d6db" fontSize="9" fontFamily="JetBrains Mono, monospace">
            neon postgres · skip locked
          </text>
          <text x="190" y="82" fill="#8c8b94" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            atomic promo claim + sha256 hash
          </text>

          <rect x="176" y="114" width="102" height="44" rx="4" fill="#1b1a20" stroke="#464349" />
          <text x="188" y="135" fill="#8c8b94" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            r2 qr stream
          </text>
          <text x="188" y="149" fill="#5a5c6b" fontSize="8" fontFamily="JetBrains Mono, monospace">
            immutable
          </text>

          <rect x="290" y="114" width="102" height="44" rx="4" fill="#1b1a20" stroke="#464349" />
          <text x="302" y="135" fill="#8c8b94" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            resend + mx
          </text>
          <text x="302" y="149" fill="#5a5c6b" fontSize="8" fontFamily="JetBrains Mono, monospace">
            rollback safe
          </text>
        </svg>
      );

    case 'alphanumeric-ocr':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="alphanumeric-ocr CNN robustness degradation curve schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          {/* Axes */}
          <line x1="48" y1="32" x2="48" y2="160" stroke="#464349" />
          <line x1="48" y1="160" x2="376" y2="160" stroke="#464349" />
          {[64, 96, 128].map((y) => (
            <line key={y} x1="48" y1={y} x2="376" y2={y} stroke="#464349" strokeOpacity="0.3" strokeDasharray="2 4" />
          ))}

          {/* Baseline curve (drops sharper) */}
          <path
            d="M54 48 C126 54 188 86 254 122 C296 142 336 150 370 154"
            stroke="#5a5c6b"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* Robust-trained CNN curve (holds higher) */}
          <path
            d="M54 46 C132 48 206 58 274 78 C316 90 346 104 370 116"
            stroke="#d5d6db"
            strokeWidth="2"
          />

          <text x="58" y="34" fill="#8c8b94" fontSize="9" fontFamily="JetBrains Mono, monospace">
            accuracy · emnist 62-class
          </text>
          <text x="278" y="68" fill="#d5d6db" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            robust cnn
          </text>
          <text x="278" y="142" fill="#707587" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            baseline
          </text>
          <text x="256" y="176" fill="#5a5c6b" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            degradation severity →
          </text>
        </svg>
      );

    case 'szanta':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="szanta split comparison slider and portfolio grid schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          {/* Split before/after comparison frame */}
          <rect x="34" y="28" width="230" height="144" rx="4" stroke="#464349" />
          <rect x="35" y="29" width="114" height="142" fill="#1f1e25" />
          <rect x="149" y="29" width="114" height="142" fill="#26252d" />
          <line x1="149" y1="28" x2="149" y2="172" stroke="#d5d6db" strokeWidth="1.5" />
          <circle cx="149" cy="100" r="10" fill="#18171c" stroke="#d5d6db" strokeWidth="1.2" />
          <text x="50" y="48" fill="#8c8b94" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            before
          </text>
          <text x="214" y="48" fill="#d5d6db" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            after
          </text>

          {/* Right stacked cards */}
          <rect x="280" y="28" width="106" height="66" rx="4" fill="#1b1a20" stroke="#707587" strokeOpacity="0.65" />
          <text x="292" y="50" fill="#d5d6db" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            avif / webp
          </text>
          <rect x="292" y="64" width="64" height="5" rx="1.5" fill="#5a5c6b" />
          <rect x="292" y="75" width="48" height="5" rx="1.5" fill="#5a5c6b" fillOpacity="0.6" />

          <rect x="280" y="106" width="106" height="66" rx="4" fill="#1b1a20" stroke="#464349" />
          <text x="292" y="128" fill="#8c8b94" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            sveltekit
          </text>
          <rect x="292" y="142" width="72" height="5" rx="1.5" fill="#707587" fillOpacity="0.65" />
          <rect x="292" y="153" width="52" height="5" rx="1.5" fill="#5a5c6b" fillOpacity="0.5" />
        </svg>
      );

    case 'jobhunt-tracker':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="jobhunt-tracker CLI funnel chart schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          <rect x="30" y="24" width="360" height="152" rx="4" fill="#1b1a20" stroke="#464349" />
          <text x="46" y="46" fill="#d5d6db" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            $ jht stats
          </text>
          <line x1="30" y1="56" x2="390" y2="56" stroke="#464349" strokeOpacity="0.5" />

          {[
            {label: 'APPLIED', w: 230, y: 74, fill: '#707587'},
            {label: 'SCREEN', w: 144, y: 100, fill: '#8c8b94'},
            {label: 'INTERVIEW', w: 88, y: 126, fill: '#d5d6db'},
            {label: 'OFFER', w: 36, y: 152, fill: '#d5d6db'},
          ].map((row) => (
            <g key={row.label}>
              <text x="46" y={row.y + 9} fill="#8c8b94" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                {row.label}
              </text>
              <rect x="122" y={row.y} width={row.w} height="11" rx="1.5" fill={row.fill} fillOpacity="0.8" />
            </g>
          ))}
        </svg>
      );

    case 'clipcmp':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="clipcmp SHA-256 and clipboard diff schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          <rect x="28" y="36" width="132" height="128" rx="4" stroke="#464349" strokeOpacity="0.75" />
          <text x="42" y="56" fill="#8c8b94" fontSize="9" fontFamily="JetBrains Mono, monospace">
            clip[0] · sha256
          </text>
          <line x1="28" y1="66" x2="160" y2="66" stroke="#464349" strokeOpacity="0.5" />
          <rect x="42" y="82" width="84" height="6" rx="1.5" fill="#5a5c6b" fillOpacity="0.65" />
          <rect x="42" y="100" width="96" height="6" rx="1.5" fill="#707587" />
          <rect x="42" y="118" width="72" height="6" rx="1.5" fill="#5a5c6b" fillOpacity="0.5" />
          <rect x="42" y="136" width="88" height="6" rx="1.5" fill="#5a5c6b" fillOpacity="0.4" />

          <line x1="160" y1="103" x2="260" y2="103" stroke="#707587" strokeDasharray="3 3" />
          <rect x="184" y="86" width="52" height="34" rx="4" fill="#1b1a20" stroke="#707587" />
          <text x="196" y="107" fill="#d5d6db" fontSize="10" fontFamily="JetBrains Mono, monospace">
            diff
          </text>

          <rect x="260" y="36" width="132" height="128" rx="4" stroke="#464349" strokeOpacity="0.75" />
          <text x="274" y="56" fill="#8c8b94" fontSize="9" fontFamily="JetBrains Mono, monospace">
            clip[1] · sha256
          </text>
          <line x1="260" y1="66" x2="392" y2="66" stroke="#464349" strokeOpacity="0.5" />
          <rect x="274" y="82" width="84" height="6" rx="1.5" fill="#5a5c6b" fillOpacity="0.65" />
          <rect x="274" y="100" width="102" height="6" rx="1.5" fill="#d5d6db" fillOpacity="0.85" />
          <rect x="274" y="118" width="72" height="6" rx="1.5" fill="#5a5c6b" fillOpacity="0.5" />
          <rect x="274" y="136" width="88" height="6" rx="1.5" fill="#5a5c6b" fillOpacity="0.4" />
        </svg>
      );

    case 'stock-volume-dynamics':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="stock-volume-dynamics time series forecasting schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          <line x1="36" y1="156" x2="384" y2="156" stroke="#464349" />
          {/* Volume bars */}
          {[32, 48, 28, 72, 94, 52, 40, 66, 84, 58, 38, 62, 76, 48, 68].map((h, i) => (
            <rect
              key={i}
              x={44 + i * 22}
              y={156 - h}
              width="12"
              height={h}
              rx="1"
              fill={i >= 11 ? '#707587' : '#464349'}
              fillOpacity={i >= 11 ? 0.8 : 0.65}
            />
          ))}
          {/* Forecast line */}
          <path
            d="M50 120 L94 102 L138 64 L182 108 L226 74 L270 98 L314 78 L364 68"
            stroke="#d5d6db"
            strokeWidth="1.6"
          />
          <line x1="286" y1="30" x2="286" y2="156" stroke="#707587" strokeDasharray="3 3" />
          <text x="36" y="34" fill="#8c8b94" fontSize="9" fontFamily="JetBrains Mono, monospace">
            volume · forecast horizon
          </text>
        </svg>
      );

    case 'workout-timer':
      return (
        <svg
          viewBox="0 0 420 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="workout-timer interval phases schematic"
          className={`w-full h-full ${className}`}
        >
          <rect width="420" height="200" fill="#18171c" />
          {/* Center countdown ring */}
          <circle cx="132" cy="100" r="52" stroke="#464349" strokeWidth="6" />
          <circle
            cx="132"
            cy="100"
            r="52"
            stroke="#d5d6db"
            strokeWidth="6"
            strokeDasharray="224 104"
            strokeDashoffset="40"
          />
          <text x="104" y="105" fill="#d5d6db" fontSize="16" fontFamily="JetBrains Mono, monospace">
            00:45
          </text>

          {/* Phase bars on right */}
          {[
            {label: 'WORK · 45s', y: 52, active: true},
            {label: 'REST · 15s', y: 88, active: false},
            {label: 'ROUND 4 / 8', y: 124, active: false},
          ].map((phase) => (
            <g key={phase.label}>
              <rect
                x="224"
                y={phase.y}
                width="156"
                height="26"
                rx="3"
                fill="#1b1a20"
                stroke={phase.active ? '#707587' : '#464349'}
              />
              <text
                x="238"
                y={phase.y + 16}
                fill={phase.active ? '#d5d6db' : '#8c8b94'}
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                {phase.label}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}
