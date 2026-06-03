import { useState, useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"
import { Bell, Search, ChevronDown, LogOut, User, CreditCard, X } from "lucide-react"

const navbarStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

  .nb-root {
    width: 100%;
    height: 62px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 28px;
    font-family: 'Outfit', sans-serif;
    position: relative;
  }

  /* ── Left: breadcrumb + page title ── */
  .nb-left { display: flex; flex-direction: column; justify-content: center; gap: 2px; }

  .nb-breadcrumb {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 10.5px;
    color: #3a3f52;
    font-weight: 400;
  }

  .nb-breadcrumb-sep {
    color: #272d3f;
    font-size: 10px;
  }

  .nb-breadcrumb-current {
    color: #6b7280;
  }

  .nb-page-title {
    font-size: 17px;
    font-weight: 600;
    color: #eceef4;
    letter-spacing: -0.02em;
    line-height: 1;
  }

  /* ── Right: actions cluster ── */
  .nb-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* ── Search pill ── */
  .nb-search {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 9px;
    padding: 7px 12px;
    cursor: pointer;
    transition: border-color 0.18s, background 0.18s;
    min-width: 180px;
    position: relative;
  }

  .nb-search:hover {
    background: rgba(255,255,255,0.05);
    border-color: rgba(255,255,255,0.1);
  }

  .nb-search.open {
    border-color: rgba(201,168,76,0.35);
    background: rgba(201,168,76,0.04);
    min-width: 240px;
  }

  .nb-search input {
    background: transparent;
    border: none;
    outline: none;
    font-size: 13px;
    color: #eceef4;
    font-family: 'Outfit', sans-serif;
    width: 100%;
    font-weight: 400;
  }

  .nb-search input::placeholder { color: #3a3f52; }

  .nb-search-icon { color: #3a3f52; flex-shrink: 0; transition: color 0.18s; }
  .nb-search.open .nb-search-icon { color: #c9a84c; }

  .nb-search-kbd {
    margin-left: auto;
    font-size: 9.5px;
    color: #272d3f;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 4px;
    padding: 1px 5px;
    letter-spacing: 0.02em;
    flex-shrink: 0;
    font-family: 'Outfit', sans-serif;
  }

  /* ── Icon button ── */
  .nb-icon-btn {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    position: relative;
    transition: background 0.18s, border-color 0.18s;
    color: #555c78;
  }

  .nb-icon-btn:hover {
    background: rgba(255,255,255,0.06);
    border-color: rgba(255,255,255,0.1);
    color: #9ba3bc;
  }

  /* Notification dot */
  .nb-notif-dot {
    position: absolute;
    top: 7px; right: 7px;
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #c9a84c;
    border: 1.5px solid #080b10;
    animation: notifPulse 2.5s ease-in-out infinite;
  }

  @keyframes notifPulse {
    0%,100% { box-shadow: 0 0 0 0 rgba(201,168,76,0.4); }
    50%      { box-shadow: 0 0 0 4px rgba(201,168,76,0); }
  }

  /* ── Divider ── */
  .nb-divider {
    width: 1px;
    height: 22px;
    background: rgba(255,255,255,0.07);
    margin: 0 4px;
  }

  /* ── Status chip ── */
  .nb-status-chip {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 10px;
    border-radius: 100px;
    background: rgba(34,197,94,0.07);
    border: 1px solid rgba(34,197,94,0.14);
    font-size: 11px;
    font-weight: 500;
    color: #22c55e;
    cursor: default;
  }

  .nb-status-chip-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: #22c55e;
    animation: notifPulse 2.5s ease-in-out infinite;
  }

  /* ── Avatar + dropdown ── */
  .nb-avatar-wrap {
    position: relative;
  }

  .nb-avatar-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 10px 4px 4px;
    border-radius: 100px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    cursor: pointer;
    transition: background 0.18s, border-color 0.18s;
  }

  .nb-avatar-btn:hover {
    background: rgba(255,255,255,0.06);
    border-color: rgba(201,168,76,0.25);
  }

  .nb-avatar {
    width: 28px; height: 28px;
    border-radius: 50%;
    background: linear-gradient(135deg, #534AB7, #7F77DD);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 600;
    color: #fff;
    flex-shrink: 0;
    font-family: 'Outfit', sans-serif;
  }

  .nb-avatar-name {
    font-size: 13px;
    font-weight: 500;
    color: #c8cdde;
  }

  .nb-avatar-chevron {
    color: #3a3f52;
    transition: transform 0.2s;
  }

  .nb-avatar-btn.open .nb-avatar-chevron {
    transform: rotate(180deg);
    color: #c9a84c;
  }

  /* ── Dropdown ── */
  .nb-dropdown {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    width: 200px;
    background: #0d1017;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 6px;
    z-index: 100;
    animation: dropIn 0.18s cubic-bezier(0.22,1,0.36,1) both;
    box-shadow: 0 16px 48px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.04) inset;
  }

  @keyframes dropIn {
    from { opacity: 0; transform: translateY(-6px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .nb-dropdown-header {
    padding: 10px 10px 8px;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    margin-bottom: 4px;
  }

  .nb-dropdown-name {
    font-size: 13px;
    font-weight: 600;
    color: #eceef4;
  }

  .nb-dropdown-email {
    font-size: 11px;
    color: #3a3f52;
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .nb-dropdown-item {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 8px 10px;
    border-radius: 8px;
    font-size: 13px;
    color: #6b7280;
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
    text-decoration: none;
    font-family: 'Outfit', sans-serif;
  }

  .nb-dropdown-item:hover {
    background: rgba(255,255,255,0.04);
    color: #c8cdde;
  }

  .nb-dropdown-item.danger:hover {
    background: rgba(239,68,68,0.08);
    color: #ef4444;
  }

  .nb-dropdown-item svg { flex-shrink: 0; }

  .nb-dropdown-divider {
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 4px 0;
  }

  /* ── Plan badge in dropdown ── */
  .nb-plan-badge {
    margin-left: auto;
    font-size: 9px;
    font-weight: 600;
    color: #c9a84c;
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.2);
    border-radius: 4px;
    padding: 1px 5px;
    letter-spacing: 0.06em;
  }
`

// Map route paths to human-readable titles
const ROUTE_TITLES = {
  "/dashboard":    { label: "Dashboard",     section: "Workspace" },
  "/campaigns":    { label: "Campaigns",     section: "Workspace" },
  "/ai-generator": { label: "AI Generator",  section: "Workspace" },
  "/leads":        { label: "Leads",         section: "Manage"    },
  "/settings":     { label: "Settings",      section: "Account"   },
}

function Navbar() {
  const location = useLocation()
  const [searchOpen, setSearchOpen]       = useState(false)
  const [searchQuery, setSearchQuery]     = useState("")
  const [dropdownOpen, setDropdownOpen]   = useState(false)
  const [notifCount]                      = useState(3)

  const searchRef   = useRef(null)
  const dropdownRef = useRef(null)

  const route = ROUTE_TITLES[location.pathname] || { label: "Dashboard", section: "Workspace" }

  // ── ⌘K shortcut ──
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setSearchOpen(true)
        setTimeout(() => searchRef.current?.focus(), 50)
      }
      if (e.key === "Escape") {
        setSearchOpen(false)
        setDropdownOpen(false)
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  // ── Close dropdown on outside click ──
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <>
      <style>{navbarStyles}</style>

      <div className="nb-root">

        {/* ── LEFT: breadcrumb + title ── */}
        <div className="nb-left">
          <div className="nb-breadcrumb">
            <span>AI Growth Engine</span>
            <span className="nb-breadcrumb-sep">›</span>
            <span>{route.section}</span>
            <span className="nb-breadcrumb-sep">›</span>
            <span className="nb-breadcrumb-current">{route.label}</span>
          </div>
          <h2 className="nb-page-title">{route.label}</h2>
        </div>

        {/* ── RIGHT: actions ── */}
        <div className="nb-right">

          {/* Search */}
          <div
            className={`nb-search ${searchOpen ? "open" : ""}`}
            onClick={() => {
              setSearchOpen(true)
              setTimeout(() => searchRef.current?.focus(), 50)
            }}
          >
            <Search size={14} className="nb-search-icon" />
            <input
              ref={searchRef}
              placeholder="Search anything…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onBlur={() => {
                if (!searchQuery) setSearchOpen(false)
              }}
            />
            {searchOpen && searchQuery ? (
              <X
                size={13}
                style={{ color: "#555c78", cursor: "pointer", flexShrink: 0 }}
                onClick={(e) => {
                  e.stopPropagation()
                  setSearchQuery("")
                  setSearchOpen(false)
                }}
              />
            ) : (
              <span className="nb-search-kbd">⌘K</span>
            )}
          </div>

          {/* Status */}
          <div className="nb-status-chip">
            <div className="nb-status-chip-dot" />
            Live
          </div>

          {/* Notifications */}
          <div className="nb-icon-btn">
            <Bell size={15} />
            {notifCount > 0 && <div className="nb-notif-dot" />}
          </div>

          <div className="nb-divider" />

          {/* Avatar + dropdown */}
          <div className="nb-avatar-wrap" ref={dropdownRef}>
            <div
              className={`nb-avatar-btn ${dropdownOpen ? "open" : ""}`}
              onClick={() => setDropdownOpen((v) => !v)}
            >
              <div className="nb-avatar">AA</div>
              <span className="nb-avatar-name">Aniket</span>
              <ChevronDown size={13} className="nb-avatar-chevron" />
            </div>

            {dropdownOpen && (
              <div className="nb-dropdown">
                <div className="nb-dropdown-header">
                  <div className="nb-dropdown-name">Aniket Athanikar</div>
                  <div className="nb-dropdown-email">athanikar33@gmail.com</div>
                </div>

                <div
                  className="nb-dropdown-item"
                  onClick={() => setDropdownOpen(false)}
                >
                  <User size={14} />
                  Profile
                  <span className="nb-plan-badge">PRO</span>
                </div>

                <div
                  className="nb-dropdown-item"
                  onClick={() => setDropdownOpen(false)}
                >
                  <CreditCard size={14} />
                  Billing
                </div>

                <div className="nb-dropdown-divider" />

                <div className="nb-dropdown-item danger">
                  <LogOut size={14} />
                  Sign out
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  )
}

export default Navbar