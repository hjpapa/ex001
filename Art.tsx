function Face({ x = 60, y = 60 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#49393b">
      <path d="M-13 -3v2m26-2v2" strokeWidth="5" />
      <path d="M-5 2q5 7 10 0" fill="none" />
      <path d="M-21 4h3m36 0h3" stroke="#ff9c99" strokeWidth="5" />
    </g>
  );
}
const drawings = [
  <g stroke="#834942">
    <rect x="50" y="7" width="20" height="11" rx="4" fill="#ffbf63" />
    <path d="M60 18v6m29 9 6-6" strokeWidth="7" />
    <path d="M91 22l9 9" strokeWidth="6" />
    <circle cx="60" cy="59" r="38" fill="#ff837e" />
    <circle cx="60" cy="59" r="30" fill="#fff9eb" />
    <path d="M60 35v22l15-8" stroke="#f6685e" strokeWidth="5" fill="none" />
    <Face y={69} />
  </g>,
  <g stroke="#5a4879" transform="rotate(-12 60 55)">
    <path fill="#e1ceff" d="M25 30 53 16Q58 13 65 16L98 33 64 52Z" />
    <path fill="#a78aeb" d="M76 44 98 33V77Q98 81 94 83L72 95Z" />
    <rect x="19" y="30" width="58" height="64" rx="11" fill="#c7aafa" />
    <g fill="white" stroke="none">
      <circle cx="34" cy="45" r="5" />
      <circle cx="62" cy="45" r="5" />
      <ellipse cx="58" cy="23" rx="7" ry="3" />
      <ellipse cx="88" cy="53" rx="4" ry="6" />
      <ellipse cx="88" cy="73" rx="4" ry="6" />
    </g>
    <Face x={48} y={68} />
  </g>,
  <g transform="rotate(8 60 55)" stroke="#865727">
    <path fill="#ffe380" d="M24 19H92V75L74 94H24Z" />
    <path fill="#ffc257" d="M74 94V75H92Z" />
    <path d="M40 13H75V28H40Z" fill="#ffaaa1" stroke="#a9634e" />
    <path d="M36 74h24" stroke="#e6ad49" />
    <Face x={57} y={55} />
  </g>,
  <g stroke="#356456" transform="rotate(-9 60 55)">
    <rect x="26" y="16" width="67" height="80" rx="9" fill="#68c897" />
    <rect x="26" y="79" width="67" height="17" rx="8" fill="#fff9df" />
    <path d="M74 87v14l-7-5-7 5V87" fill="#ff9779" />
    <path d="M37 18v59" />
    <path
      d="M56 36c0-12 20-12 16 0-1 4-8 4-8 9m0 6v1"
      stroke="white"
      strokeWidth="5"
      fill="none"
    />
    <Face x={64} y={64} />
  </g>,
  <g stroke="#41577c">
    <path
      fill="#93c8ff"
      d="M60 32C25 18 21 40 13 78Q12 105 42 76H78Q108 105 107 78C99 40 95 18 60 32Z"
    />
    <path d="M36 42v16m-8-8h16" strokeWidth="7" />
    <circle cx="80" cy="51" r="5" fill="#ff9094" />
    <circle cx="92" cy="43" r="5" fill="#ffe885" />
    <Face y={64} />
  </g>,
  <g stroke="#85533e">
    <path
      fill="#ffcf97"
      d="M70 94C10 104 4 34 49 20 92 6 118 51 92 61 56 65 103 89 70 94Z"
    />
    {["#ff8584", "#ffe061", "#8bdd91", "#91cdff"].map((c, i) => (
      <circle
        key={c}
        cx={[32, 46, 66, 85][i]}
        cy={[50, 35, 30, 40][i]}
        r="7"
        fill={c}
        strokeWidth="2"
      />
    ))}
    <Face x={52} y={70} />
  </g>,
  <g stroke="#386061" transform="rotate(7 60 55)">
    <rect x="27" y="12" width="66" height="86" rx="10" fill="#86dfcf" />
    <rect x="35" y="22" width="50" height="27" rx="5" fill="#fffbe4" />
    <Face y={36} />
    {Array.from({ length: 6 }, (_, i) => (
      <rect
        key={i}
        x={36 + (i % 3) * 18}
        y={57 + Math.floor(i / 3) * 18}
        width="12"
        height="12"
        rx="3"
        fill={i === 5 ? "#ffad72" : "white"}
        strokeWidth="2"
      />
    ))}
  </g>,
  <g stroke="#77466b">
    <circle cx="60" cy="52" r="36" fill="#f3b7de" />
    <path d="M34 45q4-13 16-16" stroke="white" strokeWidth="6" fill="none" />
    <Face y={60} />
    <path d="M34 80H86L94 95H26Z" fill="#c499ee" />
    <path
      d="M81 9q3 16 15 17-12 3-15 18-3-15-15-18 12-1 15-17"
      fill="#ffdf6b"
    />
  </g>,
];
export function Art({ i }: { i: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 110"
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="3"
      className="art"
    >
      <ellipse
        cx="60"
        cy="97"
        rx="37"
        ry="5"
        fill="currentColor"
        opacity=".15"
      />
      {drawings[i]}
      <path d="M13 17q1 8 7 9-6 2-7 9-1-7-7-9 6-1 7-9" fill="#ffc440" />
      <circle cx="107" cy="72" r="3" fill="currentColor" opacity=".5" />
    </svg>
  );
}
