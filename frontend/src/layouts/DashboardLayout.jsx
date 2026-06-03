import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"

const layoutStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg-void:      #05060a;
    --bg-base:      #080b10;
    --bg-surface:   #0d1017;
    --bg-raised:    #111520;
    --border:       rgba(255,255,255,0.055);
    --border-strong:rgba(255,255,255,0.10);
    --gold:         #c9a84c;
    --gold-dim:     rgba(201,168,76,0.12);
    --gold-glow:    rgba(201,168,76,0.06);
    --text-primary: #eceef4;
    --text-secondary:#7a8099;
    --text-muted:   #3a3f52;
    --font:         'Outfit', sans-serif;
    --radius-sm:    8px;
    --radius-md:    14px;
    --radius-lg:    20px;
    --sidebar-w:    240px;
    --navbar-h:     62px;
    --transition:   0.22s cubic-bezier(0.4,0,0.2,1);
  }

  /* ── Root shell ── */
  .dl-shell {
    display: flex;
    min-height: 100vh;
    background: var(--bg-void);
    font-family: var(--font);
    color: var(--text-primary);
    position: relative;
    overflow: hidden;
  }

  /* ── Ambient background orbs ── */
  .dl-orb {
    position: fixed;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    filter: blur(90px);
  }
  .dl-orb-1 {
    width: 500px; height: 500px;
    top: -180px; left: -120px;
    background: radial-gradient(circle, rgba(201,168,76,0.055) 0%, transparent 70%);
    animation: orbFloat1 18s ease-in-out infinite;
  }
  .dl-orb-2 {
    width: 400px; height: 400px;
    bottom: -100px; right: 10%;
    background: radial-gradient(circle, rgba(99,120,255,0.04) 0%, transparent 70%);
    animation: orbFloat2 22s ease-in-out infinite;
  }
  @keyframes orbFloat1 {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(40px, 30px) scale(1.08); }
  }
  @keyframes orbFloat2 {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(-30px, -20px) scale(1.05); }
  }

  /* ── Noise grain overlay ── */
  .dl-grain {
    position: fixed;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 128px;
  }

  /* ── Sidebar column ── */
  .dl-sidebar-col {
    width: var(--sidebar-w);
    flex-shrink: 0;
    position: fixed;
    left: 0; top: 0; bottom: 0;
    z-index: 40;
    display: flex;
    flex-direction: column;
    background: var(--bg-surface);
    border-right: 1px solid var(--border);
    /* Glass shimmer effect */
    background: linear-gradient(
      160deg,
      rgba(18,22,34,0.98) 0%,
      rgba(10,13,20,0.99) 100%
    );
    /* Inner left glow */
    box-shadow:
      inset -1px 0 0 var(--border),
      1px 0 40px rgba(201,168,76,0.03),
      4px 0 80px rgba(0,0,0,0.6);
  }

  /* Gold top accent line on sidebar */
  .dl-sidebar-col::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    opacity: 0.4;
  }

  /* ── Sidebar header slot ── */
  .dl-sidebar-inner {
    display: flex;
    flex-direction: column;
    height: 100%;
    position: relative;
    z-index: 2;
  }

  /* Decorative sidebar bottom fade */
  .dl-sidebar-inner::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 120px;
    background: linear-gradient(to top, rgba(5,6,10,0.9), transparent);
    pointer-events: none;
  }

  /* ── Main column ── */
  .dl-main-col {
    flex: 1;
    margin-left: var(--sidebar-w);
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    position: relative;
    z-index: 10;
  }

  /* ── Navbar wrapper ── */
  .dl-navbar-wrap {
    position: sticky;
    top: 0;
    z-index: 30;
    height: var(--navbar-h);
    display: flex;
    align-items: stretch;
    background: rgba(8, 11, 16, 0.82);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border-bottom: 1px solid var(--border);
    /* Subtle top gold shimmer */
    box-shadow:
      0 1px 0 var(--border-strong),
      0 4px 32px rgba(0,0,0,0.5),
      inset 0 1px 0 rgba(255,255,255,0.03);
  }

  /* Gold shimmer line at very top of navbar */
  .dl-navbar-wrap::before {
    content: '';
    position: absolute;
    top: 0; left: 5%; right: 5%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,168,76,0.35), transparent);
  }

  .dl-navbar-inner {
    flex: 1;
    display: flex;
    align-items: center;
  }

  /* ── Main content area ── */
  .dl-content {
    flex: 1;
    padding: 32px 36px;
    position: relative;
  }

  /* Subtle grid dot pattern on content bg */
  .dl-content::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: -1;
    background-image:
      radial-gradient(circle, rgba(255,255,255,0.018) 1px, transparent 1px);
    background-size: 28px 28px;
    pointer-events: none;
  }

  /* ── Scrollbar styling ── */
  .dl-main-col::-webkit-scrollbar { width: 4px; }
  .dl-main-col::-webkit-scrollbar-track { background: transparent; }
  .dl-main-col::-webkit-scrollbar-thumb {
    background: var(--text-muted);
    border-radius: 4px;
  }
  .dl-main-col::-webkit-scrollbar-thumb:hover { background: var(--gold); }

  /* ── Page entry animation ── */
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .dl-content > * {
    animation: fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) both;
  }

  /* ── Status indicator dot (optional ambient detail) ── */
  .dl-status-dot {
    position: fixed;
    bottom: 28px;
    left: calc(var(--sidebar-w) / 2 - 40px);
    display: flex;
    align-items: center;
    gap: 8px;
    z-index: 50;
    opacity: 0.5;
  }
  .dl-status-dot-pulse {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 0 0 rgba(34,197,94,0.4);
    animation: statusPulse 2.5s ease-in-out infinite;
  }
  @keyframes statusPulse {
    0%,100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
    50%      { box-shadow: 0 0 0 6px rgba(34,197,94,0); }
  }
  .dl-status-label {
    font-size: 11px;
    font-weight: 500;
    color: #3a3f52;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-family: var(--font);
  }

  /* ── Corner accent mark ── */
  .dl-corner-accent {
    position: fixed;
    top: 0; right: 0;
    width: 180px; height: 180px;
    pointer-events: none;
    z-index: 5;
    opacity: 0.35;
    background:
      radial-gradient(circle at top right, rgba(201,168,76,0.08) 0%, transparent 65%);
  }
`

function DashboardLayout({ children }) {
  return (
    <>
      <style>{layoutStyles}</style>

      <div className="dl-shell">

        {/* Ambient depth orbs */}
        <div className="dl-orb dl-orb-1" />
        <div className="dl-orb dl-orb-2" />

        {/* Noise grain */}
        <div className="dl-grain" />

        {/* Corner warm accent */}
        <div className="dl-corner-accent" />

        {/* ── SIDEBAR ── */}
        <aside className="dl-sidebar-col">
          <div className="dl-sidebar-inner">
            <Sidebar />
          </div>

          {/* Live status dot */}
          <div className="dl-status-dot">
            <div className="dl-status-dot-pulse" />
            <span className="dl-status-label">Live</span>
          </div>
        </aside>

        {/* ── MAIN COLUMN ── */}
        <div className="dl-main-col">

          {/* Sticky glass navbar */}
          <header className="dl-navbar-wrap">
            <div className="dl-navbar-inner">
              <Navbar />
            </div>
          </header>

          {/* Page content */}
          <main className="dl-content">
            {children}
          </main>

        </div>

      </div>
    </>
  )
}

export default DashboardLayout