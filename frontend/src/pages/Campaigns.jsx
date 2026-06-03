import { useEffect, useState, useRef } from "react"
import DashboardLayout from "../layouts/DashboardLayout"
import API from "../services/api"

/* ═══════════════════════════════════════════════
   FONTS + GLOBAL STYLES
═══════════════════════════════════════════════ */
const FONT_LINK = `https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap`

const G = `
@import url('${FONT_LINK}');

*{box-sizing:border-box;margin:0;padding:0;}

:root{
  --gold:#C9A84C;
  --gold2:#E8C46A;
  --gold-dim:#C9A84C18;
  --gold-glow:#C9A84C33;
  --bg:#07080C;
  --bg1:#0C0E15;
  --bg2:#10131D;
  --bg3:#171B28;
  --bg4:#1E2436;
  --line:#FFFFFF0D;
  --line2:#FFFFFF18;
  --line3:#FFFFFF28;
  --txt:#F0EDE6;
  --txt2:#A09D96;
  --txt3:#6A6760;
  --green:#22C55E;
  --green-bg:#22C55E12;
  --red:#EF4444;
  --red-bg:#EF444412;
  --blue:#3B82F6;
  --blue-bg:#3B82F612;
  --purple:#A78BFA;
  --purple-bg:#A78BFA12;
  --amber:#F59E0B;
  --amber-bg:#F59E0B12;
  --r:16px;
  --r2:12px;
  --r3:8px;
  --font-display:'Syne',sans-serif;
  --font-body:'DM Sans',sans-serif;
}

body{background:var(--bg);color:var(--txt);font-family:var(--font-body);}

.cm-root{
  min-height:100vh;
  padding:0;
  position:relative;
  overflow:hidden;
}

/* ── ambient bg ── */
.cm-root::before{
  content:'';
  position:fixed;
  top:-300px;right:-200px;
  width:700px;height:700px;
  background:radial-gradient(circle,#C9A84C0A 0%,transparent 70%);
  pointer-events:none;z-index:0;
}
.cm-root::after{
  content:'';
  position:fixed;
  bottom:-200px;left:-150px;
  width:500px;height:500px;
  background:radial-gradient(circle,#3B82F608 0%,transparent 70%);
  pointer-events:none;z-index:0;
}

.cm-wrap{position:relative;z-index:1;padding:40px 48px;}

/* ── header ── */
.cm-header{
  display:flex;
  justify-content:space-between;
  align-items:flex-end;
  margin-bottom:40px;
}

.cm-header-left{}

.cm-eyebrow{
  font-family:var(--font-display);
  font-size:11px;
  letter-spacing:3px;
  text-transform:uppercase;
  color:var(--gold);
  margin-bottom:10px;
  display:flex;
  align-items:center;
  gap:8px;
}

.cm-eyebrow::before{
  content:'';
  display:inline-block;
  width:20px;height:1px;
  background:var(--gold);
}

.cm-title{
  font-family:var(--font-display);
  font-size:42px;
  font-weight:800;
  line-height:1.05;
  letter-spacing:-1.5px;
  color:var(--txt);
}

.cm-title span{
  background:linear-gradient(135deg,var(--gold),var(--gold2));
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
}

.cm-sub{
  margin-top:8px;
  color:var(--txt3);
  font-size:14px;
  font-weight:300;
}

/* ── new campaign btn ── */
.cm-new-btn{
  display:flex;
  align-items:center;
  gap:10px;
  padding:14px 22px;
  background:linear-gradient(135deg,var(--gold),var(--gold2));
  color:#0C0A06;
  border:none;
  border-radius:var(--r2);
  font-family:var(--font-display);
  font-size:13px;
  font-weight:700;
  letter-spacing:0.5px;
  cursor:pointer;
  transition:all 0.2s;
  position:relative;
  overflow:hidden;
}

.cm-new-btn::after{
  content:'';
  position:absolute;
  inset:0;
  background:rgba(255,255,255,0);
  transition:0.2s;
}

.cm-new-btn:hover::after{background:rgba(255,255,255,0.12);}
.cm-new-btn:hover{transform:translateY(-2px);box-shadow:0 8px 32px #C9A84C30;}
.cm-new-btn:active{transform:translateY(0);}

/* ── stats bar ── */
.cm-stats-bar{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:1px;
  background:var(--line);
  border:1px solid var(--line);
  border-radius:var(--r);
  overflow:hidden;
  margin-bottom:28px;
}

.cm-stat-cell{
  background:var(--bg1);
  padding:20px 24px;
  position:relative;
}

.cm-stat-cell::after{
  content:'';
  position:absolute;
  bottom:0;left:24px;right:24px;
  height:1px;
  background:linear-gradient(90deg,transparent,var(--gold-glow),transparent);
  opacity:0;
  transition:0.3s;
}

.cm-stat-cell:hover::after{opacity:1;}

.cm-stat-lbl{
  font-size:11px;
  letter-spacing:1.5px;
  text-transform:uppercase;
  color:var(--txt3);
  margin-bottom:10px;
  font-family:var(--font-display);
}

.cm-stat-val{
  font-family:var(--font-display);
  font-size:28px;
  font-weight:800;
  letter-spacing:-0.5px;
  color:var(--txt);
}

.cm-stat-sub{
  font-size:12px;
  color:var(--txt3);
  margin-top:4px;
}

.cm-stat-dot{
  display:inline-block;
  width:6px;height:6px;
  border-radius:50%;
  margin-right:6px;
  vertical-align:middle;
}

/* ── toolbar ── */
.cm-toolbar{
  display:flex;
  gap:12px;
  margin-bottom:28px;
  align-items:center;
}

.cm-search-wrap{
  flex:1;
  display:flex;
  align-items:center;
  gap:10px;
  background:var(--bg1);
  border:1px solid var(--line2);
  border-radius:var(--r2);
  padding:13px 18px;
  transition:0.2s;
}

.cm-search-wrap:focus-within{
  border-color:var(--gold);
  box-shadow:0 0 0 3px var(--gold-dim);
}

.cm-search-wrap svg{color:var(--txt3);flex-shrink:0;}

.cm-search-wrap input{
  flex:1;
  background:transparent;
  border:none;
  outline:none;
  color:var(--txt);
  font-family:var(--font-body);
  font-size:14px;
}

.cm-search-wrap input::placeholder{color:var(--txt3);}

.cm-filter-btn{
  display:flex;
  align-items:center;
  gap:8px;
  padding:13px 18px;
  background:var(--bg1);
  border:1px solid var(--line2);
  border-radius:var(--r2);
  color:var(--txt2);
  font-family:var(--font-body);
  font-size:13px;
  cursor:pointer;
  transition:0.2s;
  white-space:nowrap;
}

.cm-filter-btn:hover{border-color:var(--line3);color:var(--txt);}
.cm-filter-btn.active{border-color:var(--gold);color:var(--gold);background:var(--gold-dim);}

/* ── grid ── */
.cm-grid{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(340px,1fr));
  gap:20px;
}

/* ── card ── */
.cp-card{
  background:var(--bg1);
  border:1px solid var(--line2);
  border-radius:var(--r);
  padding:26px;
  cursor:default;
  transition:all 0.3s cubic-bezier(0.4,0,0.2,1);
  position:relative;
  overflow:hidden;
}

.cp-card::before{
  content:'';
  position:absolute;
  top:0;left:0;right:0;
  height:1px;
  background:linear-gradient(90deg,transparent,var(--line3),transparent);
  opacity:0;
  transition:0.3s;
}

.cp-card:hover{
  border-color:var(--line3);
  transform:translateY(-4px);
  box-shadow:0 20px 60px rgba(0,0,0,0.4);
}

.cp-card:hover::before{opacity:1;}

/* status-tinted top border on hover */
.cp-card[data-status="active"]:hover,.cp-card[data-status="live"]:hover{border-color:#22C55E33;}
.cp-card[data-status="paused"]:hover{border-color:#EF444433;}
.cp-card[data-status="draft"]:hover{border-color:#A78BFA33;}

.cp-card-top{
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  margin-bottom:22px;
}

.cp-platform-badge{
  display:flex;
  align-items:center;
  gap:10px;
}

.cp-platform-icon{
  width:44px;height:44px;
  border-radius:12px;
  display:flex;
  align-items:center;
  justify-content:center;
  font-family:var(--font-display);
  font-size:11px;
  font-weight:800;
  letter-spacing:0.5px;
}

.pi-ig{background:#E1306C18;color:#E1306C;border:1px solid #E1306C22;}
.pi-fb{background:#1877F218;color:#1877F2;border:1px solid #1877F222;}
.pi-li{background:#0A66C218;color:#0A66C2;border:1px solid #0A66C222;}
.pi-tw{background:#1DA1F218;color:#1DA1F2;border:1px solid #1DA1F222;}
.pi-yt{background:#FF000018;color:#FF0000;border:1px solid #FF000022;}

.cp-status-pill{
  display:inline-flex;
  align-items:center;
  gap:5px;
  padding:5px 11px;
  border-radius:999px;
  font-size:11px;
  font-family:var(--font-display);
  font-weight:700;
  letter-spacing:0.5px;
  text-transform:uppercase;
}

.sp-active,.sp-live{background:var(--green-bg);color:var(--green);border:1px solid #22C55E22;}
.sp-paused{background:var(--red-bg);color:var(--red);border:1px solid #EF444422;}
.sp-draft{background:var(--purple-bg);color:var(--purple);border:1px solid #A78BFA22;}
.sp-completed{background:var(--blue-bg);color:var(--blue);border:1px solid #3B82F622;}

.sp-dot{
  width:5px;height:5px;
  border-radius:50%;
  background:currentColor;
}

.sp-active .sp-dot,.sp-live .sp-dot{animation:pulse 2s infinite;}

@keyframes pulse{
  0%,100%{opacity:1;transform:scale(1);}
  50%{opacity:0.5;transform:scale(1.4);}
}

.cp-name{
  font-family:var(--font-display);
  font-size:19px;
  font-weight:700;
  letter-spacing:-0.3px;
  color:var(--txt);
  margin-bottom:6px;
  line-height:1.3;
}

.cp-date{
  font-size:12px;
  color:var(--txt3);
  display:flex;
  align-items:center;
  gap:5px;
  margin-bottom:22px;
}

/* budget track */
.cp-budget-row{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:8px;
}

.cp-budget-label{
  font-size:11px;
  color:var(--txt3);
  text-transform:uppercase;
  letter-spacing:1px;
  font-family:var(--font-display);
}

.cp-budget-pct{
  font-size:12px;
  font-family:var(--font-display);
  font-weight:700;
  color:var(--gold);
}

.cp-track{
  height:4px;
  background:var(--bg3);
  border-radius:999px;
  overflow:hidden;
  margin-bottom:22px;
}

.cp-track-fill{
  height:100%;
  border-radius:999px;
  background:linear-gradient(90deg,var(--gold),var(--gold2));
  transition:width 0.8s cubic-bezier(0.4,0,0.2,1);
  position:relative;
}

.cp-track-fill::after{
  content:'';
  position:absolute;
  right:0;top:-3px;
  width:10px;height:10px;
  border-radius:50%;
  background:var(--gold2);
  box-shadow:0 0 6px var(--gold);
}

/* metrics row */
.cp-metrics{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:1px;
  background:var(--line);
  border:1px solid var(--line);
  border-radius:var(--r3);
  overflow:hidden;
  margin-bottom:22px;
}

.cp-metric{
  background:var(--bg2);
  padding:12px;
  text-align:center;
}

.cp-metric-lbl{
  font-size:10px;
  color:var(--txt3);
  text-transform:uppercase;
  letter-spacing:1px;
  margin-bottom:4px;
  font-family:var(--font-display);
}

.cp-metric-val{
  font-family:var(--font-display);
  font-size:15px;
  font-weight:700;
  color:var(--txt);
}

/* card actions */
.cp-actions{
  display:flex;
  gap:8px;
}

.cp-action-btn{
  flex:1;
  padding:9px;
  border-radius:var(--r3);
  border:1px solid var(--line2);
  background:transparent;
  color:var(--txt2);
  font-family:var(--font-body);
  font-size:12px;
  cursor:pointer;
  transition:0.15s;
  display:flex;
  align-items:center;
  justify-content:center;
  gap:5px;
}

.cp-action-btn:hover{background:var(--bg3);border-color:var(--line3);color:var(--txt);}

.cp-action-btn.danger:hover{
  background:var(--red-bg);
  border-color:#EF444433;
  color:var(--red);
}

.cp-action-btn.go-live:hover{
  background:var(--green-bg);
  border-color:#22C55E33;
  color:var(--green);
}

/* ── more menu ── */
.cp-more-wrap{position:relative;}
.cp-more-btn{
  width:32px;height:32px;
  border-radius:var(--r3);
  border:1px solid var(--line2);
  background:transparent;
  color:var(--txt3);
  cursor:pointer;
  display:flex;
  align-items:center;
  justify-content:center;
  transition:0.15s;
}
.cp-more-btn:hover{background:var(--bg3);color:var(--txt);}

.cp-menu{
  position:absolute;
  top:calc(100% + 8px);
  right:0;
  background:var(--bg2);
  border:1px solid var(--line2);
  border-radius:var(--r2);
  min-width:170px;
  z-index:50;
  overflow:hidden;
  box-shadow:0 20px 50px rgba(0,0,0,0.5);
  animation:menuIn 0.15s ease;
}

@keyframes menuIn{
  from{opacity:0;transform:translateY(-6px);}
  to{opacity:1;transform:translateY(0);}
}

.cp-menu-item{
  display:flex;
  align-items:center;
  gap:10px;
  width:100%;
  padding:11px 16px;
  border:none;
  background:transparent;
  color:var(--txt2);
  font-family:var(--font-body);
  font-size:13px;
  text-align:left;
  cursor:pointer;
  transition:0.12s;
}

.cp-menu-item:hover{background:var(--bg3);color:var(--txt);}
.cp-menu-item.danger{color:var(--red);}
.cp-menu-item.danger:hover{background:var(--red-bg);}
.cp-menu-divider{height:1px;background:var(--line);margin:4px 0;}

/* ── empty state ── */
.cm-empty{
  grid-column:1/-1;
  text-align:center;
  padding:100px 20px;
}

.cm-empty-icon{
  width:72px;height:72px;
  border-radius:20px;
  background:var(--gold-dim);
  border:1px solid var(--gold-glow);
  display:flex;
  align-items:center;
  justify-content:center;
  margin:0 auto 24px;
  color:var(--gold);
}

.cm-empty-title{
  font-family:var(--font-display);
  font-size:22px;
  font-weight:700;
  margin-bottom:8px;
}

.cm-empty-sub{color:var(--txt3);font-size:14px;margin-bottom:28px;}

/* ── skeleton ── */
.skel{
  border-radius:var(--r3);
  background:linear-gradient(90deg,var(--bg2) 25%,var(--bg3) 50%,var(--bg2) 75%);
  background-size:200% 100%;
  animation:shimmer 1.5s infinite;
}

@keyframes shimmer{
  0%{background-position:200% 0;}
  100%{background-position:-200% 0;}
}

/* ── drawer ── */
.cm-overlay{
  position:fixed;inset:0;
  background:rgba(0,0,0,0.75);
  z-index:100;
  backdrop-filter:blur(4px);
  animation:fadeIn 0.2s ease;
}

@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}

.cm-drawer{
  position:fixed;
  top:0;right:0;
  width:460px;
  height:100vh;
  background:var(--bg1);
  z-index:101;
  padding:36px 32px;
  overflow-y:auto;
  border-left:1px solid var(--line2);
  animation:drawerIn 0.3s cubic-bezier(0.4,0,0.2,1);
}

@keyframes drawerIn{
  from{transform:translateX(100%);}
  to{transform:translateX(0);}
}

.cm-drawer-header{
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  margin-bottom:36px;
}

.cm-drawer-title{
  font-family:var(--font-display);
  font-size:26px;
  font-weight:800;
  letter-spacing:-0.5px;
}

.cm-drawer-sub{
  color:var(--txt3);
  font-size:13px;
  margin-top:5px;
}

.cm-close-btn{
  width:36px;height:36px;
  border-radius:var(--r3);
  border:1px solid var(--line2);
  background:transparent;
  color:var(--txt3);
  cursor:pointer;
  display:flex;
  align-items:center;
  justify-content:center;
  transition:0.15s;
  flex-shrink:0;
}

.cm-close-btn:hover{background:var(--bg3);color:var(--txt);}

.cm-field-label{
  font-size:11px;
  text-transform:uppercase;
  letter-spacing:1.5px;
  color:var(--txt3);
  font-family:var(--font-display);
  margin-bottom:8px;
  display:block;
}

.cm-input{
  width:100%;
  padding:14px 16px;
  background:var(--bg2);
  border:1px solid var(--line2);
  border-radius:var(--r2);
  color:var(--txt);
  font-family:var(--font-body);
  font-size:14px;
  outline:none;
  transition:0.2s;
  margin-bottom:24px;
}

.cm-input:focus{
  border-color:var(--gold);
  box-shadow:0 0 0 3px var(--gold-dim);
}

.cm-input::placeholder{color:var(--txt3);}

/* platform grid */
.cm-platform-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:10px;
  margin-bottom:24px;
}

.cm-platform-tile{
  padding:14px 16px;
  border-radius:var(--r2);
  border:1px solid var(--line2);
  background:var(--bg2);
  color:var(--txt2);
  font-family:var(--font-display);
  font-size:13px;
  font-weight:600;
  cursor:pointer;
  transition:0.2s;
  display:flex;
  align-items:center;
  gap:10px;
}

.cm-platform-tile:hover{border-color:var(--line3);color:var(--txt);}

.cm-platform-tile.selected{
  border-color:var(--gold);
  background:var(--gold-dim);
  color:var(--gold);
}

.cm-platform-dot{
  width:8px;height:8px;
  border-radius:50%;
}

.cm-error-msg{
  display:flex;
  align-items:center;
  gap:8px;
  padding:12px 14px;
  background:var(--red-bg);
  border:1px solid #EF444422;
  border-radius:var(--r3);
  color:var(--red);
  font-size:13px;
  margin-bottom:20px;
}

.cm-drawer-footer{
  display:flex;
  gap:10px;
  margin-top:8px;
}

.cm-cancel-btn{
  flex:1;
  padding:14px;
  border-radius:var(--r2);
  border:1px solid var(--line2);
  background:transparent;
  color:var(--txt2);
  font-family:var(--font-display);
  font-size:13px;
  font-weight:600;
  cursor:pointer;
  transition:0.15s;
}

.cm-cancel-btn:hover{background:var(--bg3);color:var(--txt);}

.cm-submit-btn{
  flex:2;
  padding:14px;
  border-radius:var(--r2);
  border:none;
  background:linear-gradient(135deg,var(--gold),var(--gold2));
  color:#0C0A06;
  font-family:var(--font-display);
  font-size:13px;
  font-weight:700;
  cursor:pointer;
  transition:0.2s;
  position:relative;
  overflow:hidden;
}

.cm-submit-btn:disabled{
  opacity:0.4;
  cursor:not-allowed;
}

.cm-submit-btn:not(:disabled):hover{
  box-shadow:0 6px 24px #C9A84C35;
  transform:translateY(-1px);
}

/* toast */
.cm-toast{
  position:fixed;
  bottom:32px;
  left:50%;
  transform:translateX(-50%) translateY(0);
  background:var(--bg2);
  border:1px solid var(--line2);
  border-radius:var(--r2);
  padding:14px 20px;
  font-size:13px;
  color:var(--txt);
  display:flex;
  align-items:center;
  gap:10px;
  z-index:200;
  box-shadow:0 20px 50px rgba(0,0,0,0.5);
  animation:toastIn 0.3s cubic-bezier(0.4,0,0.2,1);
  white-space:nowrap;
}

@keyframes toastIn{
  from{opacity:0;transform:translateX(-50%) translateY(12px);}
  to{opacity:1;transform:translateX(-50%) translateY(0);}
}

.cm-toast.success{border-color:#22C55E33;color:var(--green);}
.cm-toast.error{border-color:#EF444433;color:var(--red);}

/* delete confirm modal */
.cm-modal-overlay{
  position:fixed;inset:0;
  background:rgba(0,0,0,0.7);
  z-index:150;
  display:flex;
  align-items:center;
  justify-content:center;
  backdrop-filter:blur(4px);
  animation:fadeIn 0.15s ease;
}

.cm-modal{
  background:var(--bg2);
  border:1px solid var(--line2);
  border-radius:var(--r);
  padding:32px;
  width:400px;
  animation:modalIn 0.2s cubic-bezier(0.4,0,0.2,1);
}

@keyframes modalIn{
  from{opacity:0;transform:scale(0.95);}
  to{opacity:1;transform:scale(1);}
}

.cm-modal-icon{
  width:52px;height:52px;
  border-radius:14px;
  background:var(--red-bg);
  border:1px solid #EF444422;
  display:flex;
  align-items:center;
  justify-content:center;
  margin-bottom:20px;
  color:var(--red);
}

.cm-modal-title{
  font-family:var(--font-display);
  font-size:20px;
  font-weight:700;
  margin-bottom:8px;
}

.cm-modal-body{
  color:var(--txt3);
  font-size:14px;
  line-height:1.6;
  margin-bottom:24px;
}

.cm-modal-actions{display:flex;gap:10px;}

.cm-modal-cancel{
  flex:1;padding:12px;
  border-radius:var(--r2);
  border:1px solid var(--line2);
  background:transparent;
  color:var(--txt2);
  font-family:var(--font-display);
  font-size:13px;
  font-weight:600;
  cursor:pointer;
  transition:0.15s;
}

.cm-modal-cancel:hover{background:var(--bg3);}

.cm-modal-confirm{
  flex:1;padding:12px;
  border-radius:var(--r2);
  border:none;
  background:var(--red-bg);
  border:1px solid #EF444433;
  color:var(--red);
  font-family:var(--font-display);
  font-size:13px;
  font-weight:700;
  cursor:pointer;
  transition:0.15s;
}

.cm-modal-confirm:hover{background:#EF444420;}

/* loading dots */
.cm-loading{
  display:flex;gap:5px;
  align-items:center;
  justify-content:center;
  padding:60px 0;
  grid-column:1/-1;
}

.cm-dot{
  width:7px;height:7px;
  border-radius:50%;
  background:var(--gold);
  animation:blink 1.2s infinite;
}

.cm-dot:nth-child(2){animation-delay:0.2s;}
.cm-dot:nth-child(3){animation-delay:0.4s;}

@keyframes blink{
  0%,80%,100%{opacity:0.2;transform:scale(0.8);}
  40%{opacity:1;transform:scale(1);}
}

/* scrollbar */
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-track{background:transparent;}
::-webkit-scrollbar-thumb{background:var(--line2);border-radius:4px;}
::-webkit-scrollbar-thumb:hover{background:var(--line3);}
`

/* ═══════════════════════════════════════════════
   PLATFORM CONFIG
═══════════════════════════════════════════════ */
const PLATFORMS = [
  { id: "Instagram", label: "Instagram", short: "IG", cls: "pi-ig", dot: "#E1306C" },
  { id: "Facebook",  label: "Facebook",  short: "FB", cls: "pi-fb", dot: "#1877F2" },
  { id: "LinkedIn",  label: "LinkedIn",  short: "IN", cls: "pi-li", dot: "#0A66C2" },
  { id: "Twitter",   label: "Twitter",   short: "X",  cls: "pi-tw", dot: "#1DA1F2" },
  { id: "YouTube",   label: "YouTube",   short: "YT", cls: "pi-yt", dot: "#FF0000" },
]

const getPlatform = (name) =>
  PLATFORMS.find((p) => p.id === name) || {
    short: (name || "?").slice(0, 2).toUpperCase(),
    cls: "pi-fb",
    dot: "#888",
  }

const STATUS_MAP = {
  active:    { label: "Active",    cls: "sp-active" },
  live:      { label: "Live",      cls: "sp-live" },
  paused:    { label: "Paused",    cls: "sp-paused" },
  draft:     { label: "Draft",     cls: "sp-draft" },
  completed: { label: "Completed", cls: "sp-completed" },
}

const getStatus = (s) =>
  STATUS_MAP[(s || "draft").toLowerCase()] || { label: s, cls: "sp-draft" }

/* ═══════════════════════════════════════════════
   UTILS
═══════════════════════════════════════════════ */
const fmt = (n) => {
  const v = Number(n) || 0
  return `₹${v.toLocaleString("en-IN")}`
}

const fmtK = (n) => {
  const v = Number(n) || 0
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`
  return String(v)
}

const fmtDate = (v) => {
  if (!v) return "—"
  const d = new Date(v)
  return isNaN(d) ? "—" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
}

const pct = (spent, budget) => {
  const b = Number(budget) || 0
  if (!b) return 0
  return Math.min(100, Math.round(((Number(spent) || 0) / b) * 100))
}

/* ═══════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════ */
function Toast({ message, type, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className={`cm-toast ${type}`}>
      {type === "success"
        ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/><path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        : <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/><path d="M12 8V12M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
      }
      {message}
    </div>
  )
}

/* ═══════════════════════════════════════════════
   DELETE CONFIRM MODAL
═══════════════════════════════════════════════ */
function DeleteModal({ campaign, onCancel, onConfirm, loading }) {
  return (
    <div className="cm-modal-overlay">
      <div className="cm-modal">
        <div className="cm-modal-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M3 6H21M8 6V4H16V6M19 6L18 20H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="cm-modal-title">Delete Campaign</div>
        <div className="cm-modal-body">
          Are you sure you want to delete <strong style={{color:"var(--txt)"}}>{campaign.campaign_name}</strong>? This action cannot be undone.
        </div>
        <div className="cm-modal-actions">
          <button className="cm-modal-cancel" onClick={onCancel} disabled={loading}>Cancel</button>
          <button className="cm-modal-confirm" onClick={onConfirm} disabled={loading}>
            {loading ? "Deleting…" : "Delete Campaign"}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════
   CAMPAIGN CARD
═══════════════════════════════════════════════ */
function CampaignCard({ campaign, onRefresh, onToast }) {
  const [menu, setMenu] = useState(false)
  const [confirmDel, setConfirmDel] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [updating, setUpdating] = useState(false)
  const menuRef = useRef(null)
  const p = pct(campaign.spent, campaign.budget)
  const plat = getPlatform(campaign.platform)
  const stat = getStatus(campaign.status)

  useEffect(() => {
    const fn = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(false) }
    document.addEventListener("mousedown", fn)
    return () => document.removeEventListener("mousedown", fn)
  }, [])

  const changeStatus = async (newStatus) => {
    setUpdating(true)
    setMenu(false)
    try {
      await API.put(`/campaigns/status/${campaign.campaign_id}/`, { status: newStatus })
      onToast(`Campaign marked as ${newStatus}`, "success")
      onRefresh()
    } catch {
      onToast("Failed to update status", "error")
    } finally {
      setUpdating(false)
    }
  }

  const doDelete = async () => {
    setDeleting(true)
    try {
      await API.delete(`/campaigns/delete/${campaign.campaign_id}/`)
      onToast("Campaign deleted", "success")
      onRefresh()
    } catch {
      onToast("Failed to delete campaign", "error")
      setDeleting(false)
      setConfirmDel(false)
    }
  }

  const status = (campaign.status || "draft").toLowerCase()

  return (
    <>
      <div className="cp-card" data-status={status} style={{ opacity: updating ? 0.6 : 1 }}>
        <div className="cp-card-top">
          <div className="cp-platform-badge">
            <div className={`cp-platform-icon ${plat.cls}`}>{plat.short}</div>
            <div>
              <div style={{ fontSize: 11, color: "var(--txt3)", textTransform: "uppercase", letterSpacing: "1px", fontFamily: "var(--font-display)", marginBottom: 2 }}>
                {campaign.platform}
              </div>
              <div className={`cp-status-pill ${stat.cls}`}>
                <span className="sp-dot" />
                {stat.label}
              </div>
            </div>
          </div>

          <div className="cp-more-wrap" ref={menuRef}>
            <button className="cp-more-btn" onClick={() => setMenu((o) => !o)} aria-label="Options">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>
              </svg>
            </button>

            {menu && (
              <div className="cp-menu">
                {status !== "live" && status !== "active" && (
                  <button className="cp-menu-item" onClick={() => changeStatus("live")}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 3L19 12L5 21V3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
                    Go Live
                  </button>
                )}
                {status !== "active" && (
                  <button className="cp-menu-item" onClick={() => changeStatus("active")}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/><path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    Set Active
                  </button>
                )}
                {status !== "paused" && (
                  <button className="cp-menu-item" onClick={() => changeStatus("paused")}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="6" y="4" width="4" height="16" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="14" y="4" width="4" height="16" rx="1" stroke="currentColor" strokeWidth="2"/></svg>
                    Pause
                  </button>
                )}
                {status !== "draft" && (
                  <button className="cp-menu-item" onClick={() => changeStatus("draft")}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M11 5H6C4.9 5 4 5.9 4 7V18C4 19.1 4.9 20 6 20H17C18.1 20 19 19.1 19 18V13M17.5 3.5C18.3 2.7 19.7 2.7 20.5 3.5C21.3 4.3 21.3 5.7 20.5 6.5L12 15H9V12L17.5 3.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    Mark as Draft
                  </button>
                )}
                {status !== "completed" && (
                  <button className="cp-menu-item" onClick={() => changeStatus("completed")}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 12L11 14L15 10M21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3C16.97 3 21 7.03 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    Mark Completed
                  </button>
                )}
                <div className="cp-menu-divider" />
                <button className="cp-menu-item danger" onClick={() => { setMenu(false); setConfirmDel(true) }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 6H21M8 6V4H16V6M19 6L18 20H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="cp-name">{campaign.campaign_name}</div>

        <div className="cp-date">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
            <path d="M16 3V7M8 3V7M3 11H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          {fmtDate(campaign.created_at)}
        </div>

        <div className="cp-budget-row">
          <span className="cp-budget-label">Budget Utilization</span>
          <span className="cp-budget-pct">{p}%</span>
        </div>

        <div className="cp-track">
          <div className="cp-track-fill" style={{ width: `${p}%` }} />
        </div>

        <div className="cp-metrics">
          <div className="cp-metric">
            <div className="cp-metric-lbl">Budget</div>
            <div className="cp-metric-val">{fmt(campaign.budget)}</div>
          </div>
          <div className="cp-metric">
            <div className="cp-metric-lbl">Spent</div>
            <div className="cp-metric-val">{fmt(campaign.spent)}</div>
          </div>
          <div className="cp-metric">
            <div className="cp-metric-lbl">Leads</div>
            <div className="cp-metric-val">{fmtK(campaign.leads)}</div>
          </div>
          <div className="cp-metric">
            <div className="cp-metric-lbl">Reach</div>
            <div className="cp-metric-val">{fmtK(campaign.reach)}</div>
          </div>
        </div>

        <div className="cp-actions">
          {status !== "live" && status !== "active" ? (
            <button className="cp-action-btn go-live" onClick={() => changeStatus("live")}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M5 3L19 12L5 21V3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
              Go Live
            </button>
          ) : (
            <button className="cp-action-btn" onClick={() => changeStatus("paused")}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><rect x="6" y="4" width="4" height="16" rx="1" stroke="currentColor" strokeWidth="2"/><rect x="14" y="4" width="4" height="16" rx="1" stroke="currentColor" strokeWidth="2"/></svg>
              Pause
            </button>
          )}
          <button className="cp-action-btn danger" onClick={() => setConfirmDel(true)}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M3 6H21M8 6V4H16V6M19 6L18 20H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Delete
          </button>
        </div>
      </div>

      {confirmDel && (
        <DeleteModal
          campaign={campaign}
          onCancel={() => setConfirmDel(false)}
          onConfirm={doDelete}
          loading={deleting}
        />
      )}
    </>
  )
}

/* ═══════════════════════════════════════════════
   CREATE DRAWER
═══════════════════════════════════════════════ */
function CreateDrawer({ onClose, onCreated, onToast }) {
  const [form, setForm] = useState({ campaign_name: "", platform: "", budget: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const valid = form.campaign_name.trim() && form.platform && Number(form.budget) > 0

  const submit = async () => {
    if (!valid) return
    setLoading(true)
    setError("")
    try {
      await API.post("/campaigns/create/", {
        campaign_name: form.campaign_name.trim(),
        platform: form.platform,
        budget: Number(form.budget),
      })
      onToast("Campaign created successfully!", "success")
      onCreated()
      onClose()
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create campaign. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="cm-overlay" onClick={onClose} />
      <div className="cm-drawer">
        <div className="cm-drawer-header">
          <div>
            <div className="cm-drawer-title">New Campaign</div>
            <div className="cm-drawer-sub">Launch a new marketing campaign</div>
          </div>
          <button className="cm-close-btn" onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <label className="cm-field-label">Campaign Name</label>
        <input
          className="cm-input"
          placeholder="e.g. Summer Sale 2026"
          value={form.campaign_name}
          onChange={(e) => set("campaign_name", e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          autoFocus
        />

        <label className="cm-field-label">Platform</label>
        <div className="cm-platform-grid">
          {PLATFORMS.map((p) => (
            <button
              key={p.id}
              className={`cm-platform-tile ${form.platform === p.id ? "selected" : ""}`}
              onClick={() => set("platform", p.id)}
            >
              <span className="cm-platform-dot" style={{ background: p.dot }} />
              {p.label}
            </button>
          ))}
        </div>

        <label className="cm-field-label">Budget (₹)</label>
        <input
          className="cm-input"
          type="number"
          min="1"
          placeholder="e.g. 50000"
          value={form.budget}
          onChange={(e) => set("budget", e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />

        {error && (
          <div className="cm-error-msg">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 8V12M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            {error}
          </div>
        )}

        <div className="cm-drawer-footer">
          <button className="cm-cancel-btn" onClick={onClose}>Cancel</button>
          <button className="cm-submit-btn" onClick={submit} disabled={!valid || loading}>
            {loading ? "Creating…" : "Create Campaign"}
          </button>
        </div>
      </div>
    </>
  )
}

/* ═══════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════ */
const FILTERS = ["All", "Active", "Live", "Draft", "Paused", "Completed"]

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)
  const [drawer, setDrawer] = useState(false)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")
  const [toast, setToast] = useState(null)

  useEffect(() => { fetchAll() }, [])

  const fetchAll = async () => {
    try {
      const res = await API.get("/campaigns/all/")
      if (res.data?.success) setCampaigns(res.data.campaigns || [])
    } catch {
      showToast("Failed to load campaigns", "error")
    } finally {
      setLoading(false)
    }
  }

  const showToast = (message, type = "success") => {
    setToast({ message, type, id: Date.now() })
  }

  const filtered = campaigns.filter((c) => {
    const matchSearch = (c.campaign_name || "").toLowerCase().includes(search.toLowerCase())
    const matchFilter =
      filter === "All" ||
      (c.status || "draft").toLowerCase() === filter.toLowerCase()
    return matchSearch && matchFilter
  })

  // aggregate stats
  const totalBudget = campaigns.reduce((s, c) => s + (Number(c.budget) || 0), 0)
  const totalSpent  = campaigns.reduce((s, c) => s + (Number(c.spent)  || 0), 0)
  const totalLeads  = campaigns.reduce((s, c) => s + (Number(c.leads)  || 0), 0)
  const activeCount = campaigns.filter((c) =>
    ["active","live"].includes((c.status||"").toLowerCase())
  ).length

  return (
    <DashboardLayout>
      <style>{G}</style>

      <div className="cm-root">
        <div className="cm-wrap">

          {/* ── HEADER ── */}
          <div className="cm-header">
            <div className="cm-header-left">
              <div className="cm-eyebrow">Campaign Manager</div>
              <h1 className="cm-title">
                Your <span>Campaigns</span>
              </h1>
              <p className="cm-sub">
                {loading ? "Loading…" : `${campaigns.length} campaign${campaigns.length !== 1 ? "s" : ""} · ${activeCount} active`}
              </p>
            </div>

            <button className="cm-new-btn" onClick={() => setDrawer(true)}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
              New Campaign
            </button>
          </div>

          {/* ── STATS BAR ── */}
          <div className="cm-stats-bar">
            <div className="cm-stat-cell">
              <div className="cm-stat-lbl">Total Budget</div>
              <div className="cm-stat-val">{fmt(totalBudget)}</div>
              <div className="cm-stat-sub">{campaigns.length} campaigns</div>
            </div>
            <div className="cm-stat-cell">
              <div className="cm-stat-lbl">Total Spent</div>
              <div className="cm-stat-val">{fmt(totalSpent)}</div>
              <div className="cm-stat-sub">
                {totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0}% utilized
              </div>
            </div>
            <div className="cm-stat-cell">
              <div className="cm-stat-lbl">Total Leads</div>
              <div className="cm-stat-val">{fmtK(totalLeads)}</div>
              <div className="cm-stat-sub">across all campaigns</div>
            </div>
            <div className="cm-stat-cell">
              <div className="cm-stat-lbl">Active Now</div>
              <div className="cm-stat-val" style={{ color: activeCount > 0 ? "var(--green)" : "var(--txt)" }}>
                {activeCount}
              </div>
              <div className="cm-stat-sub">
                <span className="cm-stat-dot" style={{ background: activeCount > 0 ? "var(--green)" : "var(--txt3)" }} />
                {activeCount > 0 ? "Running" : "None active"}
              </div>
            </div>
          </div>

          {/* ── TOOLBAR ── */}
          <div className="cm-toolbar">
            <div className="cm-search-wrap">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
                <path d="M20 20L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                placeholder="Search campaigns…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  style={{ background: "none", border: "none", color: "var(--txt3)", cursor: "pointer", padding: 0 }}
                  onClick={() => setSearch("")}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>

            {FILTERS.map((f) => (
              <button
                key={f}
                className={`cm-filter-btn ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {/* ── GRID ── */}
          <div className="cm-grid">
            {loading ? (
              <div className="cm-loading">
                <div className="cm-dot" />
                <div className="cm-dot" />
                <div className="cm-dot" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="cm-empty">
                <div className="cm-empty-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M3 11V13L14 18V6L3 11ZM14 8H18C19.1 8 20 8.9 20 10V14C20 15.1 19.1 16 18 16H14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="cm-empty-title">
                  {search || filter !== "All" ? "No campaigns found" : "No campaigns yet"}
                </div>
                <div className="cm-empty-sub">
                  {search
                    ? `No campaigns match "${search}"`
                    : filter !== "All"
                    ? `No ${filter.toLowerCase()} campaigns`
                    : "Create your first campaign to get started"}
                </div>
                {!search && filter === "All" && (
                  <button className="cm-new-btn" style={{ margin: "0 auto" }} onClick={() => setDrawer(true)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    </svg>
                    Create Campaign
                  </button>
                )}
              </div>
            ) : (
              filtered.map((c) => (
                <CampaignCard
                  key={c.campaign_id}
                  campaign={c}
                  onRefresh={fetchAll}
                  onToast={showToast}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── DRAWER ── */}
      {drawer && (
        <CreateDrawer
          onClose={() => setDrawer(false)}
          onCreated={fetchAll}
          onToast={showToast}
        />
      )}

      {/* ── TOAST ── */}
      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onDone={() => setToast(null)}
        />
      )}
    </DashboardLayout>
  )
}