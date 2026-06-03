import { Link, useLocation } from "react-router-dom"
import {
  LayoutDashboard,
  Megaphone,
  Sparkles,
  Users,
  Settings,
  Zap,
} from "lucide-react"

const sidebarStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

  .sb-root {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 0;
    font-family: 'Outfit', sans-serif;
    position: relative;
    overflow: hidden;
  }

  /* ── Logo area ── */
  .sb-logo-wrap {
    padding: 24px 20px 20px;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    position: relative;
    flex-shrink: 0;
  }

  .sb-logo-inner {
    display: flex;
    align-items: center;
    gap: 11px;
  }

  .sb-logo-mark {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: linear-gradient(135deg, #c9a84c 0%, #e8c97a 60%, #c9a84c 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow: 0 0 20px rgba(201,168,76,0.25);
    position: relative;
  }

  .sb-logo-mark svg {
    color: #05060a;
  }

  .sb-logo-text {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .sb-logo-name {
    font-size: 14px;
    font-weight: 700;
    color: #eceef4;
    letter-spacing: -0.02em;
    line-height: 1;
  }

  .sb-logo-sub {
    font-size: 10px;
    font-weight: 400;
    color: #3a3f52;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .sb-logo-badge {
    margin-left: auto;
    font-size: 9px;
    font-weight: 600;
    color: #c9a84c;
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.2);
    border-radius: 5px;
    padding: 2px 7px;
    letter-spacing: 0.08em;
  }

  /* ── Nav section ── */
  .sb-nav {
    flex: 1;
    padding: 18px 12px 12px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow-y: auto;
    overflow-x: hidden;
  }

  .sb-nav::-webkit-scrollbar { width: 0; }

  .sb-section-label {
    font-size: 9.5px;
    font-weight: 500;
    color: #272d3f;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    padding: 4px 10px 8px;
    margin-top: 6px;
  }

  /* ── Nav link ── */
  .sb-link {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: 10px;
    font-size: 13.5px;
    font-weight: 400;
    color: #555c78;
    text-decoration: none;
    position: relative;
    transition: color 0.18s, background 0.18s;
    border: 1px solid transparent;
    cursor: pointer;
    overflow: hidden;
  }

  .sb-link:hover {
    color: #9ba3bc;
    background: rgba(255,255,255,0.03);
  }

  /* Active state */
  .sb-link.active {
    color: #c9a84c;
    background: rgba(201,168,76,0.08);
    border-color: rgba(201,168,76,0.16);
    font-weight: 500;
  }

  /* Left accent bar for active */
  .sb-link.active::before {
    content: '';
    position: absolute;
    left: 0; top: 25%; bottom: 25%;
    width: 2px;
    border-radius: 0 2px 2px 0;
    background: #c9a84c;
  }

  /* Icon wrapper */
  .sb-link-icon {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    background: rgba(255,255,255,0.03);
    transition: background 0.18s;
  }

  .sb-link:hover .sb-link-icon {
    background: rgba(255,255,255,0.05);
  }

  .sb-link.active .sb-link-icon {
    background: rgba(201,168,76,0.12);
  }

  /* Link label */
  .sb-link-label { flex: 1; line-height: 1; }

  /* Badge/pill on link (e.g. "New") */
  .sb-link-pill {
    font-size: 9px;
    font-weight: 600;
    padding: 2px 6px;
    border-radius: 4px;
    letter-spacing: 0.06em;
  }
  .sb-link-pill.new {
    color: #c9a84c;
    background: rgba(201,168,76,0.12);
    border: 1px solid rgba(201,168,76,0.2);
  }
  .sb-link-pill.hot {
    color: #fb7185;
    background: rgba(251,113,133,0.1);
    border: 1px solid rgba(251,113,133,0.2);
  }

  /* ── Divider ── */
  .sb-divider {
    height: 1px;
    background: rgba(255,255,255,0.04);
    margin: 8px 12px;
  }

  /* ── Bottom user card ── */
  .sb-user-wrap {
    padding: 12px;
    border-top: 1px solid rgba(255,255,255,0.05);
    flex-shrink: 0;
  }

  .sb-user-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.04);
    cursor: pointer;
    transition: background 0.18s;
  }

  .sb-user-card:hover {
    background: rgba(255,255,255,0.04);
  }

  .sb-user-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: linear-gradient(135deg, #534AB7, #7F77DD);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    color: #fff;
    flex-shrink: 0;
    font-family: 'Outfit', sans-serif;
  }

  .sb-user-info { flex: 1; overflow: hidden; }

  .sb-user-name {
    font-size: 13px;
    font-weight: 500;
    color: #c8cdd e;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #c8cdde;
  }

  .sb-user-plan {
    font-size: 10px;
    color: #3a3f52;
    margin-top: 1px;
  }

  .sb-user-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #22c55e;
    flex-shrink: 0;
    box-shadow: 0 0 6px rgba(34,197,94,0.5);
    animation: userDotPulse 2.5s ease-in-out infinite;
  }

  @keyframes userDotPulse {
    0%,100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
    50%      { box-shadow: 0 0 0 5px rgba(34,197,94,0); }
  }

  /* ── Storage bar ── */
  .sb-storage {
    padding: 0 12px 14px;
    flex-shrink: 0;
  }

  .sb-storage-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 6px;
  }

  .sb-storage-label {
    font-size: 10px;
    color: #3a3f52;
    font-weight: 500;
    letter-spacing: 0.04em;
  }

  .sb-storage-val {
    font-size: 10px;
    color: #555c78;
  }

  .sb-storage-track {
    height: 3px;
    background: rgba(255,255,255,0.05);
    border-radius: 2px;
    overflow: hidden;
  }

  .sb-storage-fill {
    height: 100%;
    border-radius: 2px;
    background: linear-gradient(90deg, #c9a84c, #e8c97a);
    transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
  }

  /* ── Entry animations ── */
  @keyframes sbSlideIn {
    from { opacity: 0; transform: translateX(-8px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .sb-link {
    animation: sbSlideIn 0.35s cubic-bezier(0.22,1,0.36,1) both;
  }
`

const NAV_ITEMS = [
  {
    to: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    section: "WORKSPACE",
  },
  {
    to: "/campaigns",
    icon: Megaphone,
    label: "Campaigns",
    pill: { text: "3", type: "hot" },
  },
  {
    to: "/ai-generator",
    icon: Sparkles,
    label: "AI Generator",
    pill: { text: "NEW", type: "new" },
  },
  {
    to: "/leads",
    icon: Users,
    label: "Leads",
    section: "MANAGE",
  },
  {
    to: "/settings",
    icon: Settings,
    label: "Settings",
  },
]

function Sidebar() {
  const location = useLocation()

  let lastSection = null

  return (
    <>
      <style>{sidebarStyles}</style>

      <div className="sb-root">

        {/* ── Logo ── */}
        <div className="sb-logo-wrap">
          <div className="sb-logo-inner">
            <div className="sb-logo-mark">
              <Zap size={16} strokeWidth={2.5} />
            </div>
            <div className="sb-logo-text">
              <span className="sb-logo-name">AI Growth</span>
              <span className="sb-logo-sub">Engine</span>
            </div>
            <span className="sb-logo-badge">PRO</span>
          </div>
        </div>

        {/* ── Nav ── */}
        <nav className="sb-nav">
          {NAV_ITEMS.map((item, i) => {
            const isActive = location.pathname === item.to ||
              location.pathname.startsWith(item.to + "/")
            const Icon = item.icon
            const showSection = item.section && item.section !== lastSection
            if (item.section) lastSection = item.section

            return (
              <div key={item.to}>
                {showSection && (
                  <div className="sb-section-label">{item.section}</div>
                )}
                <Link
                  to={item.to}
                  className={`sb-link${isActive ? " active" : ""}`}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <span className="sb-link-icon">
                    <Icon
                      size={15}
                      strokeWidth={isActive ? 2 : 1.6}
                      color={isActive ? "#c9a84c" : "currentColor"}
                    />
                  </span>
                  <span className="sb-link-label">{item.label}</span>
                  {item.pill && (
                    <span className={`sb-link-pill ${item.pill.type}`}>
                      {item.pill.text}
                    </span>
                  )}
                </Link>
              </div>
            )
          })}

          <div className="sb-divider" />
        </nav>

        {/* ── Storage usage bar ── */}
        <div className="sb-storage">
          <div className="sb-storage-header">
            <span className="sb-storage-label">AI Credits</span>
            <span className="sb-storage-val">7.2k / 10k</span>
          </div>
          <div className="sb-storage-track">
            <div className="sb-storage-fill" style={{ width: "72%" }} />
          </div>
        </div>

        {/* ── User card ── */}
        <div className="sb-user-wrap">
          <div className="sb-user-card">
            <div className="sb-user-avatar">AA</div>
            <div className="sb-user-info">
              <div className="sb-user-name">Aniket</div>
              <div className="sb-user-plan">Pro Plan · Active</div>
            </div>
            <div className="sb-user-dot" />
          </div>
        </div>

      </div>
    </>
  )
}

export default Sidebar