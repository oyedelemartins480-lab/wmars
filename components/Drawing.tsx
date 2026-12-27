/** Four small moving drawings, one per principle. */
export function Drawing({ n }: { n: number }) {
  const v = (k: number) => ({ "--n": k }) as React.CSSProperties;
  const box = { viewBox: "0 0 200 150", className: "ill", "aria-hidden": true } as const;
  if (n === 0) return ( // one person in the crowd is hurting
    <svg {...box}>
      <circle className="ring" cx="100" cy="75" r="26" fill="none" stroke="#0A0A0A" strokeWidth="4" /><circle className="ring b" cx="100" cy="75" r="26" fill="none" stroke="#0A0A0A" strokeWidth="4" />
      {Array.from({ length: 15 }, (_, i) => i === 7 ? null : <circle key={i} cx={20 + (i % 5) * 40} cy={30 + Math.floor(i / 5) * 45} r="9" fill="#C4C4C4" />)}
      <circle cx="100" cy="75" r="17" fill="#0A0A0A" /><path d="M100 66v10M100 82v1" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
  if (n === 1) return ( // the shortest bar wins
    <svg {...box}>
      {[110, 86, 98].map((h, k) => <rect key={k} className="grow" style={v(k)} x={18 + k * 42} y={135 - h} width="32" height={h} rx="7" fill="#D4D4D4" />)}
      <rect className="grow" style={v(3)} x="144" y="93" width="38" height="42" rx="8" fill="#0A0A0A" />
      <circle cx="163" cy="62" r="17" fill="#fff" stroke="#0A0A0A" strokeWidth="5" /><path d="M155 62l6 6 10-12" fill="none" stroke="#0A0A0A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 138h188" stroke="#0A0A0A" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
  if (n === 2) return ( // crates leaving on a belt
    <svg {...box} style={{ overflow: "hidden" }}>
      {[0, 1].map((k) => <g key={k} className="ride" style={{ animationDelay: `${-1.8 * k}s` }}><rect x="0" y="52" width="54" height="50" rx="7" fill={k ? "#fff" : "#0A0A0A"} stroke="#0A0A0A" strokeWidth="5" /><path d="M20 52v18h14V52" fill="none" stroke={k ? "#0A0A0A" : "#fff"} strokeWidth="4" /></g>)}
      <path d="M4 107h192" stroke="#0A0A0A" strokeWidth="6" strokeLinecap="round" />
      {[28, 76, 124, 172].map((x) => <g key={x} className="roll"><circle cx={x} cy="126" r="13" fill="#D4D4D4" stroke="#0A0A0A" strokeWidth="5" /><path d={`M${x} 118v16`} stroke="#0A0A0A" strokeWidth="4" /></g>)}
    </svg>
  );
  return ( // a wall built by many hands, with a gap for you
    <svg {...box}>
      {[[10, 104, 84], [100, 104, 84], [10, 66, 40], [56, 66, 84], [146, 66, 38], [10, 28, 84]].map(([x, y, w], k) => <rect key={k} className="drop" style={v(k)} x={x} y={y} width={w} height="32" rx="7" fill={["#0A0A0A", "#A8A8A8", "#D4D4D4", "#0A0A0A", "#737373", "#737373"][k]} />)}
      <rect x="102" y="30" width="80" height="28" rx="6" fill="none" stroke="#0A0A0A" strokeWidth="4" strokeDasharray="9 8" /><path d="M142 37v14M135 44h14" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
