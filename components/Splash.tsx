// Logo intro: the M draws itself as a thin line, thickens until it is filled in, then the curtain lifts.
// Pure CSS, so it plays instantly on every full load or reload, even before JavaScript runs.
export function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      <svg viewBox="121 129 875 722" className="splash-logo">
        <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength={1} d="M660,780 L472,500 Q427,435 382,500 L192,780 L192,200" />
          <path pathLength={1} transform="translate(265 0)" d="M192,200 L380,480 Q425,545 470,480 L660,200 L660,780" />
        </g>
      </svg>
    </div>
  );
}
