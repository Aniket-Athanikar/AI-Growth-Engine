import { useState, useRef } from "react"
import DashboardLayout from "../layouts/DashboardLayout"
import API from "../services/api"

// ─── Animated gradient border on the image card ──────────────────────────────
const glowStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; }

  .aigen-root {
    min-height: 100vh;
    background: #080b12;
    color: #e8eaf2;
    padding: 2rem 2rem 4rem;
    font-family: 'Sora', sans-serif;
  }

  /* ── Header ── */
  .aigen-header { margin-bottom: 3rem; }
  .aigen-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7c84ff;
    background: rgba(124,132,255,0.08);
    border: 1px solid rgba(124,132,255,0.2);
    border-radius: 100px;
    padding: 4px 14px;
    margin-bottom: 1rem;
  }
  .aigen-eyebrow span { width: 6px; height: 6px; border-radius: 50%; background: #7c84ff; display: inline-block; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
  .aigen-title {
    font-size: clamp(1.8rem, 3vw, 2.6rem);
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.15;
    color: #f0f2ff;
    margin: 0 0 0.5rem;
  }
  .aigen-title em { font-style:normal; color: #7c84ff; }
  .aigen-subtitle { font-size: 14px; color: #6b7280; font-weight: 300; }

  /* ── Grid ── */
  .aigen-grid {
    display: grid;
    grid-template-columns: 400px 1fr;
    gap: 24px;
    max-width: 1100px;
  }
  @media (max-width: 900px) {
    .aigen-grid { grid-template-columns: 1fr; }
  }

  /* ── Panel shared ── */
  .aigen-panel {
    background: #0e1118;
    border: 1px solid #1e2230;
    border-radius: 20px;
    padding: 28px;
    position: relative;
    overflow: hidden;
  }
  .aigen-panel::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 20px;
    background: radial-gradient(ellipse at 0% 0%, rgba(124,132,255,0.04) 0%, transparent 60%);
    pointer-events: none;
  }

  .aigen-panel-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #3d4460;
    margin-bottom: 1.5rem;
  }

  /* ── Form fields ── */
  .field { margin-bottom: 18px; }
  .field label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: #8b92b0;
    margin-bottom: 7px;
    letter-spacing: 0.04em;
  }
  .field input, .field select {
    width: 100%;
    background: #080b12;
    border: 1px solid #1e2230;
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 13.5px;
    color: #dde1f5;
    font-family: 'Sora', sans-serif;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    -webkit-appearance: none;
  }
  .field input::placeholder { color: #333a50; }
  .field input:focus, .field select:focus {
    border-color: rgba(124,132,255,0.5);
    box-shadow: 0 0 0 3px rgba(124,132,255,0.08);
  }
  .field select option { background: #0e1118; }

  /* Platform chips */
  .platform-chips { display: flex; gap: 8px; flex-wrap: wrap; }
  .chip {
    padding: 7px 16px;
    border-radius: 100px;
    font-size: 12.5px;
    font-weight: 500;
    cursor: pointer;
    border: 1px solid #1e2230;
    background: #080b12;
    color: #6b7280;
    transition: all 0.18s;
    font-family: 'Sora', sans-serif;
  }
  .chip:hover { border-color: rgba(124,132,255,0.35); color: #a5aaff; }
  .chip.active {
    background: rgba(124,132,255,0.12);
    border-color: rgba(124,132,255,0.5);
    color: #a5aaff;
  }

  /* ── Generate button ── */
  .gen-btn {
    width: 100%;
    margin-top: 8px;
    padding: 13px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 600;
    font-family: 'Sora', sans-serif;
    letter-spacing: 0.03em;
    cursor: pointer;
    border: none;
    background: linear-gradient(135deg, #5c65ff, #8a53ff);
    color: #fff;
    position: relative;
    overflow: hidden;
    transition: opacity 0.2s, transform 0.15s;
  }
  .gen-btn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
  .gen-btn:active:not(:disabled) { transform: translateY(0px) scale(0.99); }
  .gen-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .gen-btn-inner { display: flex; align-items: center; justify-content: center; gap: 9px; }

  .spinner {
    width: 16px; height: 16px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* ── Output panel ── */
  .output-wrap {
    min-height: 480px;
    border-radius: 14px;
    background: #070a10;
    border: 1px solid #1a1e2b;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  /* Image area */
  .output-image-wrap {
    position: relative;
    background: #070a10;
    flex-shrink: 0;
  }
  .output-image-wrap img {
    width: 100%;
    display: block;
    border-bottom: 1px solid #1a1e2b;
  }

  /* Image placeholder */
  .img-placeholder {
    height: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    border-bottom: 1px solid #1a1e2b;
    color: #2a3050;
  }
  .img-placeholder svg { opacity: 0.4; }
  .img-placeholder p { font-size: 12px; color: #2a3050; margin: 0; }

  /* Image skeleton */
  .img-skeleton {
    height: 300px;
    background: linear-gradient(90deg, #0e1118 25%, #141824 50%, #0e1118 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-bottom: 1px solid #1a1e2b;
  }
  @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

  /* Text area */
  .output-text-wrap {
    padding: 20px 22px;
    flex: 1;
  }
  .output-text-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
  }
  .output-badge {
    font-size: 10.5px;
    font-weight: 500;
    padding: 3px 10px;
    border-radius: 100px;
    background: rgba(124,132,255,0.1);
    color: #7c84ff;
    border: 1px solid rgba(124,132,255,0.2);
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .output-divider { flex: 1; height: 1px; background: #1a1e2b; }

  .output-text-body {
    font-size: 14px;
    line-height: 1.8;
    color: #9ba3bc;
    white-space: pre-wrap;
    font-weight: 300;
  }
  .output-empty {
    font-size: 13px;
    color: #282e40;
    font-weight: 300;
    font-style: italic;
  }

  /* text skeleton */
  .text-skeleton { display: flex; flex-direction: column; gap: 10px; }
  .text-skeleton-line {
    height: 12px;
    border-radius: 6px;
    background: linear-gradient(90deg, #0e1118 25%, #141824 50%, #0e1118 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }

  /* Copy button */
  .copy-btn {
    margin-top: 16px;
    padding: 8px 18px;
    font-size: 12px;
    font-weight: 500;
    font-family: 'Sora', sans-serif;
    border-radius: 8px;
    border: 1px solid #1e2230;
    background: transparent;
    color: #6b7280;
    cursor: pointer;
    transition: all 0.18s;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .copy-btn:hover { border-color: rgba(124,132,255,0.4); color: #a5aaff; }

  /* Stats bar */
  .stats-bar {
    display: flex;
    gap: 20px;
    margin-top: 1.5rem;
    padding: 14px 18px;
    background: #080b12;
    border: 1px solid #1a1e2b;
    border-radius: 12px;
  }
  .stat-item { display: flex; flex-direction: column; gap: 2px; }
  .stat-label { font-size: 10px; color: #3d4460; text-transform: uppercase; letter-spacing: 0.08em; }
  .stat-value { font-size: 13px; font-weight: 500; color: #7c84ff; font-family: 'JetBrains Mono', monospace; }
`

const PLATFORMS = ["Instagram", "LinkedIn", "Facebook", "X (Twitter)"]

const AIGenerator = () => {
  const [formData, setFormData] = useState({
    business_type: "",
    topic: "",
    platform: "",
  })
  const [generatedPost, setGeneratedPost] = useState("")
  const [generatedImage, setGeneratedImage] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [genTime, setGenTime] = useState(null)
  const startRef = useRef(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const setPlatform = (p) => {
    setFormData({ ...formData, platform: p })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setGeneratedPost("")
    setGeneratedImage("")
    setGenTime(null)
    startRef.current = Date.now()

    try {
      const response = await API.post("/ai/generate-post/", formData)
      setGeneratedPost(response.data.post)
      setGeneratedImage(response.data.image)
      setGenTime(((Date.now() - startRef.current) / 1000).toFixed(1))
    } catch (error) {
      if (error.response) {
        setGeneratedPost(error.response.data.error || "Server Error")
      } else {
        setGeneratedPost("Unable to connect to server.")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (!generatedPost) return
    navigator.clipboard.writeText(generatedPost).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const charCount = generatedPost?.length || 0

  return (
    <DashboardLayout>
      <style>{glowStyle}</style>
      <div className="aigen-root">

        {/* HEADER */}
        <div className="aigen-header">
          <div className="aigen-eyebrow">
            <span />
            AI-Powered
          </div>
          <h1 className="aigen-title">
            Social Content <em>Generator</em>
          </h1>
          <p className="aigen-subtitle">
            Craft platform-native posts and visuals — in seconds.
          </p>
        </div>

        {/* GRID */}
        <div className="aigen-grid">

          {/* ── LEFT: FORM ── */}
          <div className="aigen-panel">
            <p className="aigen-panel-label">Configure</p>

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label>Business type</label>
                <input
                  type="text"
                  name="business_type"
                  placeholder="e.g. Restaurant, Gym, SaaS"
                  value={formData.business_type}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Topic / Campaign</label>
                <input
                  type="text"
                  name="topic"
                  placeholder="e.g. Summer Sale, New Launch"
                  value={formData.topic}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Platform</label>
                <div className="platform-chips">
                  {PLATFORMS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`chip ${formData.platform === p || formData.platform === p.split(" ")[0] ? "active" : ""}`}
                      onClick={() => setPlatform(p.includes("X") ? "Twitter" : p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !formData.business_type || !formData.topic || !formData.platform}
                className="gen-btn"
              >
                <span className="gen-btn-inner">
                  {loading ? (
                    <>
                      <span className="spinner" />
                      Generating…
                    </>
                  ) : (
                    <>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 15l-5 3.2 1.9-5.8L4 8.8h6.1z"/>
                      </svg>
                      Generate Content
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Stats bar (only after generation) */}
            {genTime && (
              <div className="stats-bar">
                <div className="stat-item">
                  <span className="stat-label">Gen time</span>
                  <span className="stat-value">{genTime}s</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Characters</span>
                  <span className="stat-value">{charCount}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Platform</span>
                  <span className="stat-value">{formData.platform}</span>
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT: OUTPUT ── */}
          <div className="aigen-panel" style={{ padding: 0 }}>
            <div className="output-wrap">

              {/* IMAGE */}
              {loading && !generatedImage ? (
                <div className="img-skeleton" />
              ) : generatedImage ? (
                <div className="output-image-wrap">
                  <img
                    src={generatedImage}
                    alt="AI Generated visual"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="img-placeholder">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#3a4060" strokeWidth="1.2">
                    <rect x="3" y="3" width="18" height="18" rx="3"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <path d="M21 15l-5-5L5 21"/>
                  </svg>
                  <p>AI-generated image will appear here</p>
                </div>
              )}

              {/* TEXT */}
              <div className="output-text-wrap">
                {(generatedPost || loading) && (
                  <div className="output-text-meta">
                    <span className="output-badge">{formData.platform || "Post"}</span>
                    <div className="output-divider" />
                  </div>
                )}

                {loading && !generatedPost ? (
                  <div className="text-skeleton">
                    {[90, 75, 85, 60, 70].map((w, i) => (
                      <div key={i} className="text-skeleton-line" style={{ width: `${w}%`, animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                ) : generatedPost ? (
                  <>
                    <p className="output-text-body">{generatedPost}</p>
                    <button className="copy-btn" onClick={handleCopy}>
                      {copied ? (
                        <>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                          Copied!
                        </>
                      ) : (
                        <>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                          Copy post
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <p className="output-empty">
                    Fill in the form and hit Generate — your post will appear here.
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  )
}

export default AIGenerator