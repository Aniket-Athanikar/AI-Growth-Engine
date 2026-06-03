
const cardStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap');

  .dc-root {
    position: relative;
    background: #0d1017;
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 16px;
    padding: 22px 20px 20px;
    overflow: hidden;
    cursor: default;
    transition: border-color 0.22s cubic-bezier(0.4,0,0.2,1),
                transform 0.22s cubic-bezier(0.4,0,0.2,1);
    font-family: 'Outfit', sans-serif;
  }

  /* Top shimmer line */
  .dc-root::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255,255,255,0.08),
      transparent
    );
  }

  .dc-root:hover {
    border-color: rgba(201,168,76,0.28);
    transform: translateY(-2px);
  }

  /* Soft corner glow blob */
  .dc-glow {
    position: absolute;
    bottom: -18px;
    right: -18px;
    width: 72px;
    height: 72px;
    border-radius: 50%;
    opacity: 0.08;
    pointer-events: none;
    transition: opacity 0.3s;
  }
  .dc-root:hover .dc-glow { opacity: 0.14; }

  /* Accent bar */
  .dc-accent-bar {
    width: 32px;
    height: 3px;
    border-radius: 2px;
    margin-bottom: 14px;
  }

  /* Label */
  .dc-label {
    font-size: 11px;
    font-weight: 500;
    color: #3a3f52;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 8px;
  }

  /* Value — monospaced for numbers */
  .dc-value {
    font-family: 'DM Mono', monospace;
    font-size: 28px;
    font-weight: 500;
    color: #eceef4;
    letter-spacing: -0.03em;
    line-height: 1;
  }

  /* Delta badge */
  .dc-delta {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 500;
    margin-top: 10px;
    padding: 3px 8px;
    border-radius: 6px;
  }
  .dc-delta.up   { color: #22c55e; background: rgba(34,197,94,0.10); }
  .dc-delta.down { color: #ef4444; background: rgba(239,68,68,0.10); }
  .dc-delta.neu  { color: #7a8099; background: rgba(122,128,153,0.10); }

  /* Icon slot */
  .dc-icon-wrap {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 14px;
    flex-shrink: 0;
  }

  /* Entry animation */
  @keyframes dcFadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .dc-root {
    animation: dcFadeUp 0.4s cubic-bezier(0.22,1,0.36,1) both;
  }
`

// Arrow icons
const ArrowUp = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M5 8V2M2 5l3-3 3 3" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)
const ArrowDown = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M5 2v6M2 5l3 3 3-3" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)

function getDeltaClass(delta) {
  if (!delta) return "neu"
  const trimmed = delta.trim()
  if (trimmed.startsWith("+")) return "up"
  if (trimmed.startsWith("-")) return "down"
  return "neu"
}

function DashboardCard({
  title,
  value,
  delta,
  accent = "#c9a84c",
  icon,
  style = {},
}) {
  const deltaClass = getDeltaClass(delta)

  return (
    <>
      <style>{cardStyles}</style>

      <div className="dc-root" style={style}>

        {/* Corner glow blob matching accent */}
        <div
          className="dc-glow"
          style={{ background: accent }}
        />

        {/* Icon (optional) */}
        {icon && (
          <div
            className="dc-icon-wrap"
            style={{ background: `${accent}18` }}
          >
            {icon}
          </div>
        )}

        {/* Accent bar */}
        <div
          className="dc-accent-bar"
          style={{ background: accent }}
        />

        {/* Label */}
        <p className="dc-label">{title}</p>

        {/* Value */}
        <p className="dc-value">{value}</p>

        {/* Delta (optional) */}
        {delta && (
          <span className={`dc-delta ${deltaClass}`}>
            {deltaClass === "up"   && <ArrowUp />}
            {deltaClass === "down" && <ArrowDown />}
            {delta}
          </span>
        )}

      </div>
    </>
  )
}

export default DashboardCard
