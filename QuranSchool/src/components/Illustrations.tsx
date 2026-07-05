import React from "react";
import Svg, {
  Circle, Rect, Path, Line, Polygon, Ellipse, Text as SvgText, G as SvgG,
} from "react-native-svg";
import { G, G_DARK, G_LIGHT, GOLD, GOLD_DARK } from "../theme/colors";

// ─── Illustration 1: Teacher with students ───────────────────────────────────
export function TeacherIllustration() {
  return (
    <Svg viewBox="0 0 320 230" width="100%" height={230}>
      {/* Ground shadow */}
      <Ellipse cx="160" cy="200" rx="120" ry="20" fill={G_LIGHT} />

      {/* Arch backdrop */}
      <Path d="M75,195 Q160,55 245,195" fill={G_LIGHT} />
      <Path
        d="M75,195 Q160,65 245,195"
        fill="none"
        stroke={G}
        strokeWidth="1.5"
        strokeDasharray="5,4"
        opacity={0.5}
      />

      {/* Lectern base */}
      <Rect x="135" y="145" width="50" height="10" rx="4" fill={GOLD} />
      <Rect x="140" y="155" width="40" height="5" rx="2" fill={GOLD_DARK} />
      <Rect x="158" y="160" width="4" height="22" fill={GOLD_DARK} />
      <Rect x="148" y="178" width="24" height="5" rx="2" fill={GOLD_DARK} />

      {/* Open Quran on lectern */}
      <Rect x="120" y="130" width="28" height="18" rx="3" fill={G} />
      <Rect x="172" y="130" width="28" height="18" rx="3" fill="#1A9A4A" />
      <Rect x="146" y="128" width="8" height="22" rx="4" fill={G_DARK} />
      {[133, 137, 141, 145].map((y) => (
        <Line key={y} x1="124" y1={y} x2="144" y2={y} stroke={GOLD} strokeWidth="0.8" opacity={0.65} />
      ))}
      {[133, 137, 141, 145].map((y) => (
        <Line key={y + 200} x1="176" y1={y} x2="196" y2={y} stroke={GOLD} strokeWidth="0.8" opacity={0.65} />
      ))}

      {/* Teacher body */}
      <Circle cx="160" cy="100" r="20" fill="#FBBF24" />
      {/* Kuffi cap */}
      <Ellipse cx="160" cy="83" rx="16" ry="8" fill={G} />
      <Rect x="144" y="83" width="32" height="5" fill={G_DARK} />
      {/* Thobe */}
      <Rect x="144" y="120" width="32" height="44" rx="16" fill={G} />
      <Line x1="160" y1="120" x2="160" y2="164" stroke={GOLD} strokeWidth="1.5" />
      {/* Arms */}
      <Path d="M144,130 Q125,138 118,148" stroke={G} strokeWidth="10" strokeLinecap="round" />
      <Path d="M176,130 Q195,138 202,148" stroke={G} strokeWidth="10" strokeLinecap="round" />

      {/* Left student */}
      <Circle cx="90" cy="152" r="14" fill="#FDE68A" />
      <Ellipse cx="90" cy="140" rx="12" ry="6" fill="#7C3AED" opacity={0.75} />
      <Rect x="78" y="166" width="24" height="32" rx="12" fill="#7C3AED" opacity={0.75} />
      <Rect x="82" y="174" width="14" height="12" rx="2" fill="white" opacity={0.8} />

      {/* Right student */}
      <Circle cx="230" cy="152" r="14" fill="#FECACA" />
      <Ellipse cx="230" cy="140" rx="12" ry="6" fill="#2563EB" opacity={0.75} />
      <Rect x="218" y="166" width="24" height="32" rx="12" fill="#2563EB" opacity={0.75} />
      <Rect x="222" y="174" width="14" height="12" rx="2" fill="white" opacity={0.8} />

      {/* Decorative stars */}
      {([[50, 75], [265, 65], [28, 130], [285, 130]] as [number, number][]).map(([x, y], i) => (
        <Polygon
          key={i}
          points={`${x},${y - 9} ${x + 3},${y - 2} ${x + 9},${y - 2} ${x + 4},${y + 3} ${x + 6},${y + 9} ${x},${y + 5} ${x - 6},${y + 9} ${x - 4},${y + 3} ${x - 9},${y - 2} ${x - 3},${y - 2}`}
          fill={GOLD}
          opacity={0.35}
        />
      ))}

      {/* Ground line */}
      <Line x1="40" y1="200" x2="280" y2="200" stroke="#E2EDE5" strokeWidth="1.5" />
    </Svg>
  );
}

// ─── Illustration 2: Student reading Quran with progress ─────────────────────
export function QuranProgressIllustration() {
  return (
    <Svg viewBox="0 0 300 245" width="100%" height={245}>
      {/* Background glow circles */}
      <Circle cx="150" cy="118" r="100" fill={G_LIGHT} opacity={0.65} />
      <Circle cx="150" cy="118" r="72" fill={G_LIGHT} opacity={0.5} />

      {/* Decorative arc */}
      <Path
        d="M62,118 Q62,25 150,25 Q238,25 238,118"
        stroke={G}
        strokeWidth="1.2"
        strokeDasharray="6,5"
        fill="none"
        opacity={0.22}
      />

      {/* Arms (behind Quran) */}
      <Path d="M122,114 Q104,124 92,140" stroke={G} strokeWidth="12" strokeLinecap="round" />
      <Path d="M178,114 Q196,124 208,140" stroke={G} strokeWidth="12" strokeLinecap="round" />

      {/* Student body / thobe */}
      <Path
        d="M122,108 Q115,128 113,152 L187,152 Q185,128 178,108 Q164,101 150,101 Q136,101 122,108 Z"
        fill={G}
      />
      <Line x1="150" y1="101" x2="150" y2="152" stroke={GOLD} strokeWidth="1.5" />

      {/* Head */}
      <Circle cx="150" cy="80" r="21" fill="#FBBF24" />
      {/* Kuffi */}
      <Ellipse cx="150" cy="63" rx="18" ry="9" fill={G} />
      <Rect x="132" y="63" width="36" height="5" fill={G_DARK} />

      {/* Open Quran (on top of arms) */}
      <Rect x="88" y="126" width="58" height="66" rx="5" fill={G} />
      <Rect x="154" y="126" width="58" height="66" rx="5" fill="#1A9A4A" />
      <Rect x="147" y="123" width="6" height="72" rx="3" fill={G_DARK} />
      {[136, 143, 150, 157, 164, 171, 178].map((y) => (
        <Line key={y} x1="94" y1={y} x2="138" y2={y} stroke={GOLD} strokeWidth="0.9" opacity={0.55} />
      ))}
      {[136, 143, 150, 157, 164, 171, 178].map((y) => (
        <Line key={y + 300} x1="160" y1={y} x2="204" y2={y} stroke={GOLD} strokeWidth="0.9" opacity={0.55} />
      ))}

      {/* Progress bar track */}
      <Rect x="55" y="208" width="190" height="9" rx="4.5" fill="#E2EDE5" />
      {/* Progress fill */}
      <Rect x="55" y="208" width="143" height="9" rx="4.5" fill={G} />
      {/* Slider thumb */}
      <Circle cx="198" cy="212" r="7" fill="white" stroke={G} strokeWidth="2" />

      {/* Labels */}
      <SvgText x="55" y="230" fontSize="10" fontWeight="700" fill={G}>75%</SvgText>
      <SvgText x="245" y="230" fontSize="9.5" fill="#9CA3AF" textAnchor="end">محفوظ</SvgText>

      {/* Left stat chip: Surahs */}
      <Rect x="8" y="95" width="58" height="44" rx="14" fill="white" stroke="#E2EDE5" strokeWidth="1.2" />
      <SvgText x="37" y="116" fontSize="15" fontWeight="700" fill={G} textAnchor="middle">18</SvgText>
      <SvgText x="37" y="129" fontSize="7" fill="#9CA3AF" textAnchor="middle">سورة</SvgText>

      {/* Right stat chip: Streak */}
      <Rect x="234" y="95" width="58" height="44" rx="14" fill="white" stroke="#E2EDE5" strokeWidth="1.2" />
      <SvgText x="263" y="116" fontSize="15" fontWeight="700" fill={GOLD} textAnchor="middle">14</SvgText>
      <SvgText x="263" y="129" fontSize="7" fill="#9CA3AF" textAnchor="middle">يوم</SvgText>

      {/* Decorative stars */}
      {([[30, 52], [262, 50], [18, 170], [274, 168]] as [number, number][]).map(([x, y], i) => (
        <Polygon
          key={i}
          points={`${x},${y - 8} ${x + 3},${y - 2} ${x + 8},${y - 2} ${x + 4},${y + 2} ${x + 5},${y + 7} ${x},${y + 4} ${x - 5},${y + 7} ${x - 4},${y + 2} ${x - 8},${y - 2} ${x - 3},${y - 2}`}
          fill={GOLD}
          opacity={0.32}
        />
      ))}
    </Svg>
  );
}

// ─── Illustration 3: Dashboard mockup ────────────────────────────────────────
export function DashboardIllustration() {
  const bars = [
    { h: 22, x: 80 }, { h: 30, x: 96 }, { h: 16, x: 112 },
    { h: 38, x: 128 }, { h: 26, x: 144 }, { h: 44, x: 160 }, { h: 18, x: 176 },
  ];
  const students = [
    { name: "Ahmad K. · Al-Mulk", pct: 80, c: G },
    { name: "Fatima S. · Ya-Sin", pct: 62, c: GOLD },
    { name: "Omar A. · Al-Kahf", pct: 45, c: "#C4B5FD" },
  ];
  const stats = [
    { x: 73, val: "124", label: "Students", c: G },
    { x: 118, val: "12", label: "Teachers", c: GOLD },
    { x: 163, val: "8", label: "Classes", c: "#7C3AED" },
    { x: 208, val: "94%", label: "Attend.", c: "#2563EB" },
  ];

  return (
    <Svg viewBox="0 0 300 230" width="100%" height={230}>
      {/* Phone shell */}
      <Rect x="60" y="10" width="180" height="210" rx="20" fill="white" stroke="#E2EDE5" strokeWidth="1.5" />
      {/* Header */}
      <Rect x="60" y="10" width="180" height="44" rx="20" fill={G} />
      <Rect x="60" y="32" width="180" height="22" fill={G} />
      <SvgText x="150" y="36" fontSize="9" fontWeight="700" fill="white" textAnchor="middle">
        Siraj Dashboard
      </SvgText>
      {/* Notch */}
      <Rect x="132" y="16" width="36" height="10" rx="5" fill={G_DARK} opacity={0.8} />

      {/* Stat cards */}
      {stats.map(({ x, val, label, c }) => (
        <SvgG key={label}>
          <Rect x={x - 14} y="60" width="38" height="42" rx="8" fill="white" stroke="#F0F0F0" strokeWidth="1" />
          <SvgText x={x + 5} y="80" fontSize="11" fontWeight="700" fill={c} textAnchor="middle">{val}</SvgText>
          <SvgText x={x + 5} y="93" fontSize="6.5" fill="#9CA3AF" textAnchor="middle">{label}</SvgText>
        </SvgG>
      ))}

      {/* Bar chart */}
      <Rect x="72" y="110" width="156" height="64" rx="8" fill="#F8FAF8" stroke="#F0F0F0" strokeWidth="1" />
      <SvgText x="80" y="122" fontSize="7" fill="#6B7280" fontWeight="600">Weekly Memorization</SvgText>
      {bars.map(({ h, x }, i) => (
        <Rect
          key={i}
          x={x} y={166 - h} width="11" height={h} rx="3"
          fill={i === 5 ? G : i === 3 ? GOLD : "#C7E8D4"}
          opacity={i === 5 ? 1 : 0.8}
        />
      ))}

      {/* Student progress list */}
      {students.map(({ name, pct, c }, i) => (
        <SvgG key={name}>
          <SvgText x="72" y={190 + i * 10} fontSize="6" fill="#374151">{name}</SvgText>
          <Rect x="72" y={192 + i * 10} width={pct * 1.56} height="5" rx="2.5" fill={c} opacity={0.45} />
          <SvgText x="225" y={196 + i * 10} fontSize="6" fill="#6B7280">{pct}%</SvgText>
        </SvgG>
      ))}
    </Svg>
  );
}