import { useState, useEffect, useRef, useCallback } from "react";

// ─── RESPONSIVE ──────────────────────────────────────────────────
function useIsMobile() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 800);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w < 768;
}

// ─── COMPTES (mots de passe jamais affichés dans l'UI) ───────────
const USERS_INIT = [
  { id:1, nom:"Admin",  email:"admin@waste.gn",    mdp:"Gn@Waste#2025!", role:"admin",        avatar:"👑", createdAt:"2024-01-01", actif:true },
  { id:2, nom:"Mairie", email:"mairie@conakry.gn", mdp:"M@irie_Cky_74!", role:"gestionnaire", avatar:"🏛️", createdAt:"2024-01-15", actif:true },
];
let _UID = 3;

// ─── QUARTIERS ───────────────────────────────────────────────────
const QUARTIERS = [
  { id:"sangoyah",    nom:"Sangoyah",      x:80,  y:180, w:110, h:70 },
  { id:"matoto",      nom:"Matoto",        x:230, y:140, w:120, h:80 },
  { id:"kipe",        nom:"Kipé",          x:40,  y:90,  w:95,  h:65 },
  { id:"enta",        nom:"Enta",          x:360, y:105, w:95,  h:65 },
  { id:"ratoma",      nom:"Ratoma",        x:35,  y:185, w:85,  h:65 },
  { id:"lambanyi",    nom:"Lambanyi",      x:200, y:255, w:105, h:65 },
  { id:"dixinn",      nom:"Dixinn",        x:355, y:225, w:95,  h:60 },
  { id:"koloma",      nom:"Koloma",        x:465, y:140, w:90,  h:65 },
  { id:"hamdalaye",   nom:"Hamdalaye",     x:150, y:280, w:90,  h:58 },
  { id:"kenien",      nom:"Kénien",        x:315, y:295, w:88,  h:60 },
  { id:"sonfonia",    nom:"Sonfonia",      x:465, y:250, w:95,  h:60 },
  { id:"dubrezville", nom:"Dubrézville",   x:140, y:365, w:95,  h:55 },
  { id:"cosa",        nom:"COSA",          x:268, y:358, w:88,  h:52 },
  { id:"kagbelen",    nom:"Kagbelen",      x:408, y:338, w:90,  h:60 },
  { id:"hamdallaye2", nom:"Hamdallaye II", x:185, y:438, w:95,  h:52 },
];
const QCOLORS = ["#ef4444","#f59e0b","#3b82f6","#8b5cf6","#22c55e","#06b6d4","#f97316","#ec4899","#84cc16","#a78bfa","#fb923c","#34d399","#60a5fa","#f472b6","#a3e635"];

let _SID = 20;
const nextId = () => ++_SID;

const TYPES    = ["Plastiques","Ordures ménagères","Cartons","Ferraille","Chimique","Organique","Électronique","Verre","BTP","Métaux"];
const CITOYENS = ["Mariama Diallo","Oumar Konaté","Fatouma Sow","Almamy Baldé","Kadiatou Barry","Ibrahima Touré","Fanta Keita","Seydouba Camara","Hadja Binta","Mamoudou Bah","Aminata Kouyaté","Lanciné Condé","Boubacar Bah","Aïssatou Barry","Cheick Kouyaté"];
const ICONES_T = ["🛍️","🗑️","📦","🔩","⚗️","🥬","💻","🔮","🏗️","🔧"];
const AVATARS  = ["👤","👦","👧","🧑","👨","👩","🧔","👴","👵","🧕","🧑‍💼","👨‍💼","👩‍💼"];

const CAMIONS_INIT = [
  { id:"GN-01", chauffeur:"Mamadou Diallo",   tel:"+224 621 000 01", qid:"sangoyah", px:135, py:215, bat:92, carb:78, km:0, coll:0, statut:"libre", mission:null, vitesse:0 },
  { id:"GN-02", chauffeur:"Ibrahim Bah",      tel:"+224 622 000 02", qid:"matoto",   px:290, py:180, bat:65, carb:51, km:0, coll:0, statut:"libre", mission:null, vitesse:0 },
  { id:"GN-03", chauffeur:"Fatoumata Camara", tel:"+224 623 000 03", qid:"kipe",     px:87,  py:122, bat:83, carb:90, km:0, coll:0, statut:"libre", mission:null, vitesse:0 },
  { id:"GN-04", chauffeur:"Sékou Kouyaté",    tel:"+224 624 000 04", qid:"enta",     px:407, py:137, bat:40, carb:30, km:0, coll:0, statut:"panne", mission:null, vitesse:0 },
  { id:"GN-05", chauffeur:"Aïssatou Souaré",  tel:"+224 625 000 05", qid:"ratoma",   px:77,  py:218, bat:77, carb:68, km:0, coll:0, statut:"libre", mission:null, vitesse:0 },
];
const SIGS_INIT = [
  { id:1, px:120, py:210, qid:"sangoyah", type:"Plastiques",       icone:"🛍️", prio:"haute",   statut:"attente", citoyen:"Mariama Diallo", heure:"07:12", camId:null, desc:"Déchets plastiques devant l'école primaire", photo:null },
  { id:2, px:275, py:165, qid:"matoto",   type:"Ordures ménagères",icone:"🗑️", prio:"haute",   statut:"attente", citoyen:"Oumar Konaté",   heure:"08:45", camId:null, desc:"Tas d'ordures non collectées depuis 3 jours", photo:null },
  { id:3, px:82,  py:115, qid:"kipe",     type:"Cartons",          icone:"📦", prio:"moyenne", statut:"attente", citoyen:"Fatouma Sow",    heure:"09:03", camId:null, desc:"Cartons entassés au carrefour Kipé", photo:null },
  { id:4, px:398, py:128, qid:"enta",     type:"Ferraille",        icone:"🔩", prio:"faible",  statut:"traite",  citoyen:"Almamy Baldé",   heure:"10:20", camId:"GN-02", desc:"Vieux matériaux de construction", photo:null },
  { id:5, px:72,  py:208, qid:"ratoma",   type:"Chimique",         icone:"⚗️", prio:"haute",   statut:"attente", citoyen:"Kadiatou Barry", heure:"11:05", camId:null, desc:"Déversement produits chimiques dans caniveau", photo:null },
  { id:6, px:245, py:282, qid:"lambanyi", type:"Organique",        icone:"🥬", prio:"moyenne", statut:"attente", citoyen:"Ibrahima Touré", heure:"12:30", camId:null, desc:"Déchets organiques du marché de Lambanyi", photo:null },
  { id:7, px:490, py:170, qid:"koloma",   type:"Électronique",     icone:"💻", prio:"faible",  statut:"attente", citoyen:"Fanta Keita",    heure:"13:15", camId:null, desc:"Vieux équipements abandonnés", photo:null },
];

const PC    = { haute:"#ef4444", moyenne:"#f59e0b", faible:"#22c55e" };
const SC    = { attente:"#f59e0b", assigne:"#3b82f6", "en-route":"#8b5cf6", traite:"#22c55e", annule:"#6b7280" };
const SL    = { attente:"En attente", assigne:"Assigné", "en-route":"En route", traite:"Traité", annule:"Annulé" };
const CC    = { libre:"#22c55e", actif:"#3b82f6", panne:"#ef4444", maintenance:"#f59e0b" };
const CL    = { libre:"LIBRE", actif:"EN ROUTE", panne:"PANNE", maintenance:"MAINT." };
const RC    = { admin:"#f59e0b", gestionnaire:"#3b82f6", citoyen:"#22c55e" };
const RL    = { admin:"Administrateur", gestionnaire:"Gestionnaire", citoyen:"Citoyen" };

// ─── CSS GLOBAL ──────────────────────────────────────────────────
const GLOBAL_CSS = `
  *{box-sizing:border-box;margin:0;padding:0}
  body{overscroll-behavior:none}
  ::-webkit-scrollbar{width:4px;height:4px}
  ::-webkit-scrollbar-track{background:#0a0f1e}
  ::-webkit-scrollbar-thumb{background:#2d3a52;border-radius:3px}
  input,select,textarea{outline:none;font-family:inherit}
  input:focus,select:focus,textarea:focus{border-color:#22c55e!important;box-shadow:0 0 0 2px #22c55e18}
  button{font-family:inherit;transition:filter .15s,transform .1s,box-shadow .15s}
  button:active:not(:disabled){transform:scale(.96)}
  @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
  @keyframes toastIn{from{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
  @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.25;transform:scale(1.6)}}
  @keyframes blink{0%,100%{opacity:1}50%{opacity:.15}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
`;

// ─── TOAST ───────────────────────────────────────────────────────
function useToast() {
  const [list, setList] = useState([]);
  const push = useCallback((msg, type = "info") => {
    const id = Date.now() + Math.random();
    setList(p => [...p.slice(-4), { id, msg, type }]);
    setTimeout(() => setList(p => p.filter(t => t.id !== id)), 4800);
  }, []);
  return { list, push };
}
function Toasts({ list }) {
  const BG = { ok:"#052e16", err:"#450a0a", warn:"#431407", info:"#0c1a2e" };
  const BC = { ok:"#22c55e", err:"#ef4444", warn:"#f97316", info:"#60a5fa" };
  const ICO = { ok:"✅", err:"❌", warn:"⚠️", info:"ℹ️" };
  return (
    <div style={{ position:"fixed", bottom:20, right:16, zIndex:9999, display:"flex", flexDirection:"column-reverse", gap:8, maxWidth:340 }}>
      {list.map(t => (
        <div key={t.id} style={{ background:BG[t.type], border:`1px solid ${BC[t.type]}55`, color:"#f1f5f9", padding:"11px 15px", borderRadius:12, fontSize:13, boxShadow:`0 4px 24px ${BC[t.type]}22`, animation:"toastIn .3s ease", display:"flex", gap:10, alignItems:"flex-start" }}>
          <span style={{ fontSize:16, flexShrink:0 }}>{ICO[t.type]}</span>
          <span style={{ lineHeight:1.4 }}>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

// ─── MODAL ───────────────────────────────────────────────────────
function Modal({ title, onClose, children, maxW = 500 }) {
  useEffect(() => {
    const esc = e => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, []);
  return (
    <div onClick={e => e.target === e.currentTarget && onClose()}
      style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.75)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:14, backdropFilter:"blur(4px)", animation:"fadeIn .2s ease" }}>
      <div style={{ background:"#0d1526", border:"1px solid #1e2d45", borderRadius:18, padding:24, width:maxW, maxWidth:"97vw", maxHeight:"90vh", overflowY:"auto", boxShadow:"0 40px 100px #000c", animation:"fadeUp .25s ease" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18, paddingBottom:14, borderBottom:"1px solid #1e2d45" }}>
          <span style={{ fontWeight:800, fontSize:16, color:"#f1f5f9" }}>{title}</span>
          <button onClick={onClose} style={{ background:"#1e2d45", border:"none", color:"#64748b", width:30, height:30, borderRadius:8, cursor:"pointer", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── ATOMS ───────────────────────────────────────────────────────
const Badge = ({ label, color }) => (
  <span style={{ padding:"2px 9px", borderRadius:20, fontSize:11, fontWeight:700, background:color+"1a", color, border:`1px solid ${color}44`, whiteSpace:"nowrap" }}>{label}</span>
);

function Btn({ children, onClick, color = "#3b82f6", disabled, sm, full, ghost, danger }) {
  const bg = danger ? "#7f1d1d" : ghost ? "transparent" : color;
  const col = ghost ? color : danger ? "#fca5a5" : "#fff";
  const bdr = ghost ? `1px solid ${color}55` : danger ? `1px solid #ef444455` : "none";
  return (
    <button disabled={disabled} onClick={onClick} style={{
      padding: sm ? "5px 12px" : "9px 18px",
      borderRadius:9, fontWeight:700, fontSize:sm?11:13,
      cursor:disabled?"not-allowed":"pointer", width:full?"100%":"auto",
      opacity:disabled?.4:1, background:bg, color:col, border:bdr,
      display:"flex", alignItems:"center", justifyContent:"center", gap:6,
      whiteSpace:"nowrap", flexShrink:0,
    }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.filter = "brightness(1.2)"; }}
      onMouseLeave={e => { e.currentTarget.style.filter = ""; }}>
      {children}
    </button>
  );
}

const F = { width:"100%", padding:"9px 12px", background:"#1a2740", border:"1px solid #2d3a52", borderRadius:9, color:"#f1f5f9", fontSize:13, transition:"border-color .2s, box-shadow .2s" };

function Field({ label, children }) {
  return (
    <div>
      {label && <label style={{ fontSize:12, color:"#94a3b8", display:"block", marginBottom:5, fontWeight:600 }}>{label}</label>}
      {children}
    </div>
  );
}

// ─── COMPOSANT PHOTO ─────────────────────────────────────────────
// Vraie capture caméra via MediaDevices API
function PhotoCapture({ value, onChange }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const fileRef = useRef(null);
  const [mode, setMode] = useState("idle"); // idle | camera | preview
  const [camError, setCamError] = useState("");
  const [facingMode, setFacingMode] = useState("environment");

  async function startCamera(facing = facingMode) {
    setCamError("");
    try {
      if (streamRef.current) stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setMode("camera");
    } catch (err) {
      setCamError("Caméra inaccessible. Utilisez « Choisir une photo ».");
      setMode("idle");
    }
  }

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
  }

  function capture() {
    if (!videoRef.current || !canvasRef.current) return;
    const v = videoRef.current;
    const c = canvasRef.current;
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d").drawImage(v, 0, 0);
    const dataUrl = c.toDataURL("image/jpeg", 0.85);
    stopCamera();
    onChange(dataUrl);
    setMode("preview");
  }

  function flipCamera() {
    const next = facingMode === "environment" ? "user" : "environment";
    setFacingMode(next);
    startCamera(next);
  }

  function fromFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { onChange(ev.target.result); setMode("preview"); stopCamera(); };
    reader.readAsDataURL(file);
  }

  function reset() {
    stopCamera();
    onChange(null);
    setMode("idle");
    if (fileRef.current) fileRef.current.value = "";
  }

  useEffect(() => () => stopCamera(), []);

  return (
    <div>
      <label style={{ fontSize:12, color:"#94a3b8", display:"block", marginBottom:6, fontWeight:600 }}>📸 Photo du signalement</label>

      {/* Aperçu photo prise */}
      {mode === "preview" && value && (
        <div style={{ position:"relative", borderRadius:12, overflow:"hidden", marginBottom:8 }}>
          <img src={value} alt="signalement" style={{ width:"100%", maxHeight:220, objectFit:"cover", display:"block", borderRadius:12 }}/>
          <div style={{ position:"absolute", bottom:8, right:8, display:"flex", gap:6 }}>
            <button onClick={()=>{ reset(); startCamera(); }} style={{ padding:"5px 10px", borderRadius:8, background:"#0d1526cc", border:"1px solid #334155", color:"#f1f5f9", cursor:"pointer", fontSize:12, fontWeight:700 }}>🔄 Reprendre</button>
            <button onClick={reset} style={{ padding:"5px 10px", borderRadius:8, background:"#7f1d1dcc", border:"1px solid #ef4444", color:"#fca5a5", cursor:"pointer", fontSize:12, fontWeight:700 }}>✖ Supprimer</button>
          </div>
        </div>
      )}

      {/* Viewfinder caméra */}
      {mode === "camera" && (
        <div style={{ position:"relative", borderRadius:12, overflow:"hidden", marginBottom:8, background:"#000" }}>
          <video ref={videoRef} playsInline muted style={{ width:"100%", maxHeight:240, objectFit:"cover", display:"block" }}/>
          {/* Overlay viseur */}
          <div style={{ position:"absolute", inset:0, border:"2px solid #22c55e44", borderRadius:12, pointerEvents:"none" }}/>
          <div style={{ position:"absolute", top:8, left:8, right:8, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, background:"#00000088", borderRadius:8, padding:"4px 10px" }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:"#ef4444", animation:"blink 1s infinite" }}/>
              <span style={{ color:"white", fontSize:11, fontWeight:700 }}>EN DIRECT</span>
            </div>
            <button onClick={flipCamera} style={{ background:"#00000088", border:"1px solid #ffffff33", borderRadius:8, color:"white", padding:"4px 10px", cursor:"pointer", fontSize:13 }}>🔄</button>
          </div>
          <div style={{ position:"absolute", bottom:12, left:"50%", transform:"translateX(-50%)", display:"flex", gap:12 }}>
            <button onClick={()=>{ stopCamera(); setMode("idle"); }} style={{ padding:"8px 16px", borderRadius:10, background:"#00000099", border:"1px solid #ffffff33", color:"#f1f5f9", cursor:"pointer", fontSize:12, fontWeight:700 }}>✖ Annuler</button>
            <button onClick={capture} style={{ width:58, height:58, borderRadius:"50%", background:"white", border:"4px solid #22c55e", cursor:"pointer", fontSize:24, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 0 0 4px #22c55e44" }}>📷</button>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} style={{ display:"none" }}/>

      {/* Boutons si idle */}
      {mode === "idle" && (
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {camError && <div style={{ fontSize:12, color:"#fb923c", padding:"6px 10px", background:"#431407", borderRadius:8, border:"1px solid #f9730644" }}>⚠️ {camError}</div>}
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={() => startCamera()} style={{ flex:1, padding:"12px", borderRadius:10, background:"#1a2740", border:"2px dashed #2d3a52", color:"#94a3b8", cursor:"pointer", fontSize:13, fontWeight:700, display:"flex", flexDirection:"column", alignItems:"center", gap:4, transition:"all .2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="#22c55e"; e.currentTarget.style.color="#22c55e"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="#2d3a52"; e.currentTarget.style.color="#94a3b8"; }}>
              <span style={{ fontSize:26 }}>📷</span>
              <span>Prendre une photo</span>
            </button>
            <label style={{ flex:1, padding:"12px", borderRadius:10, background:"#1a2740", border:"2px dashed #2d3a52", color:"#94a3b8", cursor:"pointer", fontSize:13, fontWeight:700, display:"flex", flexDirection:"column", alignItems:"center", gap:4, transition:"all .2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="#60a5fa"; e.currentTarget.style.color="#60a5fa"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="#2d3a52"; e.currentTarget.style.color="#94a3b8"; }}>
              <span style={{ fontSize:26 }}>🖼️</span>
              <span>Choisir un fichier</span>
              <input ref={fileRef} type="file" accept="image/*" onChange={fromFile} style={{ display:"none" }}/>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// PAGE AUTHENTIFICATION
// ════════════════════════════════════════════════════════════════
function AuthPage({ users, setUsers, onLogin, push }) {
  const mobile = useIsMobile();
  const [mode, setMode] = useState("login");
  const [step, setStep] = useState(1);
  const [f, setF] = useState({ nom:"", email:"", mdp:"", confirm:"", role:"citoyen", avatar:"👤", quartier:"sangoyah" });
  const [showMdp, setShowMdp] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const up = (k, v) => setF(p => ({ ...p, [k]:v }));

  function doLogin() {
    setErr("");
    if (!f.email || !f.mdp) { setErr("Tous les champs sont obligatoires."); return; }
    setLoading(true);
    setTimeout(() => {
      const u = users.find(x => x.email.toLowerCase() === f.email.trim().toLowerCase() && x.mdp === f.mdp);
      if (u) {
        if (!u.actif) { setErr("Compte désactivé. Contactez l'administrateur."); setLoading(false); return; }
        onLogin(u);
        push(`Bienvenue ${u.nom} ${u.avatar}`, "ok");
      } else {
        setErr("Email ou mot de passe incorrect.");
      }
      setLoading(false);
    }, 700);
  }

  function doRegister() {
    setErr("");
    if (!f.nom.trim()) { setErr("Entrez votre nom."); return; }
    if (!f.email.includes("@")) { setErr("Email invalide."); return; }
    if (users.find(x => x.email.toLowerCase() === f.email.toLowerCase())) { setErr("Email déjà utilisé."); return; }
    if (f.mdp.length < 4) { setErr("Mot de passe : minimum 4 caractères."); return; }
    if (f.mdp !== f.confirm) { setErr("Mots de passe différents."); return; }
    setLoading(true);
    setTimeout(() => {
      const nu = { id:_UID++, nom:f.nom.trim(), email:f.email.trim().toLowerCase(), mdp:f.mdp, role:f.role, avatar:f.avatar, quartier:f.quartier, createdAt:new Date().toLocaleDateString("fr-FR"), actif:true };
      setUsers(p => [...p, nu]);
      push(`Compte créé ! Connectez-vous.`, "ok");
      setMode("login"); setStep(1); setF(p => ({ ...p, mdp:"", confirm:"" })); setLoading(false);
    }, 800);
  }

  const mdpStrength = (p) => { if (p.length < 4) return 0; if (p.length < 6) return 1; if (/[A-Z]/.test(p) && /[0-9]/.test(p)) return 3; return 2; };
  const strCol = ["#ef4444","#f59e0b","#3b82f6","#22c55e"];
  const strLbl = ["Trop court","Faible","Moyen","Fort"];

  return (
    <div style={{ minHeight:"100vh", background:"radial-gradient(ellipse at 30% 20%, #0f2a1a 0%, #020817 50%, #0a0f1e 100%)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:16, fontFamily:"'Segoe UI',system-ui,sans-serif" }}>
      <style>{GLOBAL_CSS}</style>

      {/* Logo */}
      <div style={{ textAlign:"center", marginBottom:28, animation:"fadeUp .5s ease" }}>
        <div style={{ width:72, height:72, borderRadius:22, background:"linear-gradient(135deg,#16a34a,#15803d)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:38, margin:"0 auto 14px", boxShadow:"0 0 50px #16a34a55" }}>♻️</div>
        <div style={{ fontSize:mobile?22:28, fontWeight:900, color:"#f1f5f9", letterSpacing:-0.5 }}>Smart Waste System</div>
        <div style={{ fontSize:13, color:"#475569", marginTop:5 }}>Mairie de Conakry · Gestion Intelligente des Déchets</div>
      </div>

      {/* Carte */}
      <div style={{ width:"100%", maxWidth:430, background:"#0d1526", border:"1px solid #1e2d45", borderRadius:20, padding:mobile?20:28, boxShadow:"0 30px 80px rgba(0,0,0,.8)", animation:"fadeUp .4s ease .08s both" }}>

        {/* Toggle */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", background:"#121f35", borderRadius:12, padding:4, marginBottom:22, gap:4 }}>
          {[["login","🔐 Connexion"],["register","📝 Inscription"]].map(([m,l]) => (
            <button key={m} onClick={() => { setMode(m); setErr(""); setStep(1); }} style={{ padding:"9px", borderRadius:9, border:"none", cursor:"pointer", fontWeight:700, fontSize:13, background:mode===m?"linear-gradient(135deg,#16a34a,#15803d)":"transparent", color:mode===m?"white":"#64748b", transition:"all .25s" }}>{l}</button>
          ))}
        </div>

        {/* ── LOGIN ── */}
        {mode === "login" && (
          <div style={{ display:"flex", flexDirection:"column", gap:14, animation:"fadeUp .3s ease" }}>
            <Field label="📧 Adresse email">
              <input type="email" value={f.email} onChange={e => up("email", e.target.value)} onKeyDown={e => e.key==="Enter" && doLogin()} placeholder="votre@email.com" style={F}/>
            </Field>
            <Field label="🔒 Mot de passe">
              <div style={{ position:"relative" }}>
                <input type={showMdp?"text":"password"} value={f.mdp} onChange={e => up("mdp", e.target.value)} onKeyDown={e => e.key==="Enter" && doLogin()} placeholder="••••••••" style={{ ...F, paddingRight:44 }}/>
                <button onClick={() => setShowMdp(p => !p)} style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:17, color:"#64748b", lineHeight:1 }}>{showMdp?"🙈":"👁️"}</button>
              </div>
            </Field>
            {err && <div style={{ background:"#450a0a", border:"1px solid #ef444455", borderRadius:9, padding:"9px 12px", color:"#fca5a5", fontSize:12, animation:"slideIn .2s ease" }}>⚠️ {err}</div>}
            <Btn onClick={doLogin} color="#16a34a" full disabled={loading}>
              {loading ? <><span style={{ animation:"spin 1s linear infinite", display:"inline-block" }}>⏳</span> Connexion...</> : "🔐 Se connecter"}
            </Btn>
            <div style={{ textAlign:"center", color:"#334155", fontSize:12 }}>Pas encore de compte ? <button onClick={() => { setMode("register"); setErr(""); }} style={{ background:"none", border:"none", color:"#22c55e", cursor:"pointer", fontWeight:700, fontSize:12 }}>S'inscrire →</button></div>
          </div>
        )}

        {/* ── INSCRIPTION ── */}
        {mode === "register" && (
          <div style={{ animation:"fadeUp .3s ease" }}>
            {/* Progress */}
            <div style={{ display:"flex", gap:5, marginBottom:6 }}>
              {[1,2,3].map(s => (
                <div key={s} style={{ flex:1, height:3, borderRadius:2, background:step >= s ? "#22c55e" : "#1e2d45", transition:"background .3s" }}/>
              ))}
            </div>
            <div style={{ fontSize:11, color:"#64748b", marginBottom:16, fontWeight:600 }}>
              Étape {step} / 3 — {step===1?"Informations":step===2?"Sécurité & Rôle":"Personnalisation"}
            </div>

            {/* Étape 1 */}
            {step === 1 && (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <Field label="👤 Nom complet *">
                  <input value={f.nom} onChange={e => up("nom", e.target.value)} placeholder="Ex: Mariama Diallo" style={F}/>
                </Field>
                <Field label="📧 Email *">
                  <input type="email" value={f.email} onChange={e => up("email", e.target.value)} placeholder="votre@email.com" style={F}/>
                </Field>
                {err && <div style={{ background:"#450a0a", border:"1px solid #ef444455", borderRadius:9, padding:"9px 12px", color:"#fca5a5", fontSize:12 }}>⚠️ {err}</div>}
                <Btn onClick={() => { setErr(""); if (!f.nom.trim()){setErr("Entrez votre nom.");return;} if(!f.email.includes("@")){setErr("Email invalide.");return;} if(users.find(x=>x.email.toLowerCase()===f.email.toLowerCase())){setErr("Email déjà utilisé.");return;} setStep(2); }} color="#16a34a" full>Suivant →</Btn>
              </div>
            )}

            {/* Étape 2 */}
            {step === 2 && (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <Field label="🔒 Mot de passe *">
                  <div style={{ position:"relative" }}>
                    <input type={showMdp?"text":"password"} value={f.mdp} onChange={e => up("mdp", e.target.value)} placeholder="Min. 4 caractères" style={{ ...F, paddingRight:44 }}/>
                    <button onClick={() => setShowMdp(p=>!p)} style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:17, color:"#64748b" }}>{showMdp?"🙈":"👁️"}</button>
                  </div>
                  {f.mdp.length > 0 && (
                    <div style={{ marginTop:6, display:"flex", gap:4, alignItems:"center" }}>
                      {[0,1,2,3].map(i => <div key={i} style={{ flex:1, height:3, borderRadius:2, background:mdpStrength(f.mdp) > i ? strCol[mdpStrength(f.mdp)] : "#1e2d45", transition:"background .3s" }}/>)}
                      <span style={{ fontSize:10, color:strCol[mdpStrength(f.mdp)], whiteSpace:"nowrap", marginLeft:4, fontWeight:700 }}>{strLbl[mdpStrength(f.mdp)]}</span>
                    </div>
                  )}
                </Field>
                <Field label="🔒 Confirmer le mot de passe *">
                  <div style={{ position:"relative" }}>
                    <input type={showConf?"text":"password"} value={f.confirm} onChange={e => up("confirm", e.target.value)} placeholder="Répétez le mot de passe" style={{ ...F, paddingRight:44, borderColor:f.confirm&&f.confirm!==f.mdp?"#ef4444":undefined }}/>
                    <button onClick={() => setShowConf(p=>!p)} style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:17, color:"#64748b" }}>{showConf?"🙈":"👁️"}</button>
                  </div>
                  {f.confirm && f.confirm !== f.mdp && <div style={{ fontSize:11, color:"#ef4444", marginTop:3 }}>❌ Mots de passe différents</div>}
                  {f.confirm && f.confirm === f.mdp && <div style={{ fontSize:11, color:"#22c55e", marginTop:3 }}>✅ Mots de passe identiques</div>}
                </Field>
                <Field label="🏷️ Rôle">
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:6 }}>
                    {[["citoyen","👥 Citoyen","#22c55e"],["gestionnaire","🏛️ Gestionnaire","#3b82f6"],["admin","👑 Admin","#f59e0b"]].map(([v,l,c]) => (
                      <button key={v} onClick={() => up("role", v)} style={{ padding:"9px 4px", borderRadius:9, cursor:"pointer", fontWeight:700, fontSize:11, background:f.role===v?c+"22":"transparent", color:f.role===v?c:"#64748b", border:`2px solid ${f.role===v?c:c+"30"}`, transition:"all .15s" }}>{l}</button>
                    ))}
                  </div>
                </Field>
                {err && <div style={{ background:"#450a0a", border:"1px solid #ef444455", borderRadius:9, padding:"9px 12px", color:"#fca5a5", fontSize:12 }}>⚠️ {err}</div>}
                <div style={{ display:"flex", gap:8 }}>
                  <Btn onClick={() => setStep(1)} color="#475569" ghost>← Retour</Btn>
                  <Btn onClick={() => { setErr(""); if(f.mdp.length<4){setErr("Min. 4 caractères.");return;} if(f.mdp!==f.confirm){setErr("Mots de passe différents.");return;} setStep(3); }} color="#16a34a" full>Suivant →</Btn>
                </div>
              </div>
            )}

            {/* Étape 3 */}
            {step === 3 && (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <Field label="😊 Avatar">
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:5 }}>
                    {AVATARS.map(a => (
                      <button key={a} onClick={() => up("avatar", a)} style={{ padding:"7px 4px", borderRadius:8, border:`2px solid ${f.avatar===a?"#22c55e":"#1e2d45"}`, background:f.avatar===a?"#22c55e18":"#1a2740", cursor:"pointer", fontSize:20, transition:"all .15s" }}>{a}</button>
                    ))}
                  </div>
                </Field>
                <Field label="📍 Quartier de résidence">
                  <select value={f.quartier} onChange={e => up("quartier", e.target.value)} style={F}>
                    {QUARTIERS.map(q => <option key={q.id} value={q.id} style={{ background:"#1a2740" }}>{q.nom}</option>)}
                  </select>
                </Field>
                {/* Récap */}
                <div style={{ background:"#121f35", borderRadius:10, padding:12, border:"1px solid #1e2d45" }}>
                  <div style={{ fontSize:10, color:"#64748b", fontFamily:"monospace", letterSpacing:2, marginBottom:8 }}>RÉCAPITULATIF</div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
                    {[["👤 Nom",f.nom],["📧 Email",f.email],["🏷️ Rôle",RL[f.role]],["📍 Quartier",QUARTIERS.find(q=>q.id===f.quartier)?.nom]].map(([l,v]) => (
                      <div key={l} style={{ background:"#0d1526", borderRadius:7, padding:"7px 10px" }}>
                        <div style={{ fontSize:10, color:"#64748b" }}>{l}</div>
                        <div style={{ fontSize:12, color:"#e2e8f0", fontWeight:600, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{v||"—"}</div>
                      </div>
                    ))}
                  </div>
                </div>
                {err && <div style={{ background:"#450a0a", border:"1px solid #ef444455", borderRadius:9, padding:"9px 12px", color:"#fca5a5", fontSize:12 }}>⚠️ {err}</div>}
                <div style={{ display:"flex", gap:8 }}>
                  <Btn onClick={() => setStep(2)} color="#475569" ghost>← Retour</Btn>
                  <Btn onClick={doRegister} color="#16a34a" full disabled={loading}>
                    {loading ? "⏳ Création..." : "✅ Créer mon compte"}
                  </Btn>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <div style={{ marginTop:16, color:"#1e293b", fontSize:11 }}>♻️ Smart Waste System v3.0 · ANSUTEN 2025</div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// GESTION UTILISATEURS (admin)
// ════════════════════════════════════════════════════════════════
function PanelUsers({ users, setUsers, me, push, onClose }) {
  const [search, setSearch] = useState("");
  const [filtRole, setFiltRole] = useState("tous");
  const [editId, setEditId] = useState(null);
  const [ef, setEf] = useState({});

  const list = users.filter(u => {
    if (filtRole !== "tous" && u.role !== filtRole) return false;
    const q = search.toLowerCase();
    return !q || u.nom.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  function save() {
    setUsers(p => p.map(u => u.id === editId ? { ...u, ...ef } : u));
    push("Utilisateur mis à jour.", "ok");
    setEditId(null);
  }
  function toggle(id) { setUsers(p => p.map(u => u.id===id?{...u,actif:!u.actif}:u)); push("Statut mis à jour.","info"); }
  function del(id) { if(id===me.id){push("Impossible de supprimer votre propre compte!","err");return;} setUsers(p=>p.filter(u=>u.id!==id)); push("Utilisateur supprimé.","info"); }

  return (
    <Modal title="👥 Gestion des utilisateurs" onClose={onClose} maxW={680}>
      <div style={{ display:"flex", gap:8, marginBottom:14, flexWrap:"wrap" }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Rechercher..." style={{...F,width:160,padding:"6px 10px"}}/>
        <select value={filtRole} onChange={e=>setFiltRole(e.target.value)} style={{...F,width:"auto",padding:"6px 10px"}}>
          <option value="tous">Tous rôles</option>
          <option value="admin">👑 Admin</option>
          <option value="gestionnaire">🏛️ Gestionnaire</option>
          <option value="citoyen">👥 Citoyen</option>
        </select>
        <span style={{ marginLeft:"auto", color:"#64748b", fontSize:12, alignSelf:"center" }}>{list.length} compte(s)</span>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {list.map(u => (
          <div key={u.id} style={{ background:"#121f35", borderRadius:11, padding:"11px 14px", display:"flex", alignItems:"center", gap:12, border:`1px solid ${u.actif?"#1e2d45":"#ef444433"}`, opacity:u.actif?1:.65 }}>
            <span style={{ fontSize:28, flexShrink:0 }}>{u.avatar}</span>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontWeight:700, color:"#f1f5f9", fontSize:13 }}>{u.nom} {u.id===me.id&&<span style={{fontSize:10,color:"#22c55e",fontWeight:400}}>(vous)</span>}</div>
              <div style={{ color:"#64748b", fontSize:11, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{u.email}</div>
              <div style={{ display:"flex", gap:6, marginTop:4, flexWrap:"wrap" }}>
                <Badge label={RL[u.role]} color={RC[u.role]}/>
                <Badge label={u.actif?"● Actif":"○ Inactif"} color={u.actif?"#22c55e":"#6b7280"}/>
                <span style={{ fontSize:10, color:"#475569" }}>Inscrit le {u.createdAt}</span>
              </div>
            </div>
            <div style={{ display:"flex", gap:6, flexShrink:0, flexWrap:"wrap" }}>
              <Btn onClick={()=>{ setEf({nom:u.nom,email:u.email,role:u.role,avatar:u.avatar}); setEditId(u.id); }} color="#3b82f6" sm>✏️</Btn>
              <Btn onClick={()=>toggle(u.id)} color={u.actif?"#f59e0b":"#22c55e"} sm ghost>{u.actif?"🚫":"✅"}</Btn>
              {u.id!==me.id && <Btn onClick={()=>del(u.id)} color="#ef4444" sm ghost>🗑️</Btn>}
            </div>
          </div>
        ))}
        {list.length===0&&<div style={{ textAlign:"center", color:"#64748b", padding:28 }}>Aucun utilisateur</div>}
      </div>

      {/* Modal edit inline */}
      {editId && (
        <div onClick={e=>e.target===e.currentTarget&&setEditId(null)} style={{ position:"fixed",inset:0,background:"rgba(0,0,0,.7)",zIndex:1100,display:"flex",alignItems:"center",justifyContent:"center",padding:12,backdropFilter:"blur(4px)" }}>
          <div style={{ background:"#0d1526",border:"1px solid #1e2d45",borderRadius:16,padding:22,width:380,maxWidth:"95vw",animation:"fadeUp .2s ease" }}>
            <div style={{ fontWeight:700, fontSize:15, marginBottom:16, color:"#f1f5f9" }}>✏️ Modifier</div>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <Field label="👤 Nom"><input value={ef.nom||""} onChange={e=>setEf(p=>({...p,nom:e.target.value}))} style={F}/></Field>
              <Field label="📧 Email"><input value={ef.email||""} onChange={e=>setEf(p=>({...p,email:e.target.value}))} style={F}/></Field>
              <Field label="🏷️ Rôle">
                <select value={ef.role||"citoyen"} onChange={e=>setEf(p=>({...p,role:e.target.value}))} style={F}>
                  <option value="citoyen" style={{background:"#1a2740"}}>👥 Citoyen</option>
                  <option value="gestionnaire" style={{background:"#1a2740"}}>🏛️ Gestionnaire</option>
                  <option value="admin" style={{background:"#1a2740"}}>👑 Admin</option>
                </select>
              </Field>
              <Field label="😊 Avatar">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:5 }}>
                  {AVATARS.map(a=><button key={a} onClick={()=>setEf(p=>({...p,avatar:a}))} style={{ padding:"6px 3px",borderRadius:7,border:`2px solid ${ef.avatar===a?"#22c55e":"#1e2d45"}`,background:ef.avatar===a?"#22c55e18":"#1a2740",cursor:"pointer",fontSize:19 }}>{a}</button>)}
                </div>
              </Field>
              <div style={{ display:"flex", gap:8 }}>
                <Btn onClick={()=>setEditId(null)} color="#475569" ghost>Annuler</Btn>
                <Btn onClick={save} color="#22c55e" full>💾 Enregistrer</Btn>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

// ════════════════════════════════════════════════════════════════
// CARTE SVG
// ════════════════════════════════════════════════════════════════
function Carte({ camions, sigs, selSig, setSelSig, onDispatch }) {
  const [frame, setFrame] = useState(0);
  useEffect(() => { const id = setInterval(() => setFrame(f=>f+1), 80); return ()=>clearInterval(id); }, []);
  const animC = camions.map((c,i) => ({ ...c, ax:c.statut==="actif"?c.px+Math.sin(frame*.07+i*2.1)*5:c.px, ay:c.statut==="actif"?c.py+Math.cos(frame*.06+i*1.7)*4:c.py }));
  return (
    <div style={{ position:"relative", background:"#050e1a", borderRadius:14, border:"1px solid #1e2d45", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:10, left:12, zIndex:5, display:"flex", alignItems:"center", gap:6 }}>
        <div style={{ width:7, height:7, borderRadius:"50%", background:"#22c55e", animation:"pulse 2s infinite" }}/>
        <span style={{ color:"#4ade80", fontFamily:"monospace", fontSize:10, letterSpacing:3, opacity:.8 }}>GPS LIVE · CONAKRY</span>
      </div>
      <svg viewBox="0 0 600 500" style={{ width:"100%", height:"auto", display:"block" }}>
        <rect width="600" height="500" fill="#050e1a"/>
        {Array.from({length:12},(_,i)=>(
          <g key={i} opacity=".04">
            <line x1={i*50} y1="0" x2={i*50} y2="500" stroke="#4ade80" strokeWidth=".7"/>
            <line x1="0" y1={i*45} x2="600" y2={i*45} stroke="#4ade80" strokeWidth=".7"/>
          </g>
        ))}
        <g stroke="#1e2d45" strokeWidth="2.5" fill="none" opacity=".5">
          <path d="M30,230 Q180,200 360,190 Q480,182 570,170"/>
          <path d="M60,100 Q200,160 360,190 Q460,205 560,245"/>
          <path d="M170,330 Q300,355 430,365 Q530,372 575,380"/>
          <path d="M280,95 L270,310"/><path d="M468,135 L458,380"/>
        </g>
        {QUARTIERS.map((q,qi)=>{
          const col=QCOLORS[qi%QCOLORS.length];
          const urgents=sigs.filter(s=>s.qid===q.id&&s.statut==="attente"&&s.prio==="haute").length;
          const total=sigs.filter(s=>s.qid===q.id&&s.statut==="attente").length;
          return(<g key={q.id}>
            <rect x={q.x} y={q.y} width={q.w} height={q.h} rx="8" fill={col+"14"} stroke={col} strokeWidth={urgents>0?2:1} opacity={urgents>0?1:.7}/>
            {total>0&&<><circle cx={q.x+q.w-9} cy={q.y+9} r="9" fill={urgents>0?"#ef4444":"#f59e0b"} stroke="#050e1a" strokeWidth="1.5"/><text x={q.x+q.w-9} y={q.y+13} textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">{total}</text></>}
            <text x={q.x+q.w/2} y={q.y+q.h/2+4} textAnchor="middle" fill={col} fontSize="10" fontWeight="bold">{q.nom}</text>
          </g>);
        })}
        {sigs.filter(s=>s.statut!=="traite"&&s.statut!=="annule").map(s=>{
          const sel=selSig===s.id;
          return(<g key={s.id} onClick={()=>setSelSig(sel?null:s.id)} style={{ cursor:"pointer" }}>
            {(sel||s.prio==="haute")&&<circle cx={s.px} cy={s.py} r={sel?22:16} fill={PC[s.prio]+"18"} stroke={PC[s.prio]} strokeWidth=".8" opacity={.3+(frame%30)*.023}/>}
            <circle cx={s.px} cy={s.py} r="12" fill={PC[s.prio]+"28"} stroke={PC[s.prio]} strokeWidth={sel?2.5:1.5}/>
            <text x={s.px} y={s.py+5} textAnchor="middle" fontSize="11">{s.icone}</text>
            {/* Photo miniature si disponible */}
            {s.photo&&<image href={s.photo} x={s.px+10} y={s.py-22} width="20" height="20" clipPath="circle(10px at 10px 10px)" style={{ borderRadius:"50%" }}/>}
            {sel&&<g>
              <rect x={s.px-70} y={s.py-76} width="140" height="62" rx="8" fill="#0d1526" stroke={PC[s.prio]} strokeWidth="1"/>
              <text x={s.px} y={s.py-56} textAnchor="middle" fill={PC[s.prio]} fontSize="10" fontWeight="bold">{QUARTIERS.find(q=>q.id===s.qid)?.nom}</text>
              <text x={s.px} y={s.py-42} textAnchor="middle" fill="#94a3b8" fontSize="9">{s.type}</text>
              <text x={s.px} y={s.py-29} textAnchor="middle" fill="#64748b" fontSize="8">{s.citoyen}·{s.heure}</text>
            </g>}
          </g>);
        })}
        {animC.map((c,i)=>(<g key={c.id}>
          {c.statut==="actif"&&<circle cx={c.ax} cy={c.ay} r="20" fill="#3b82f610" stroke="#3b82f640" strokeWidth="1" opacity={.4+Math.sin(frame*.12+i)*.3}/>}
          <rect x={c.ax-13} y={c.ay-11} width="26" height="22" rx="6" fill={CC[c.statut]+"28"} stroke={CC[c.statut]} strokeWidth={c.statut==="actif"?2:1.2}/>
          <text x={c.ax} y={c.ay+5} textAnchor="middle" fontSize="12">🚛</text>
          <text x={c.ax} y={c.ay+21} textAnchor="middle" fill={CC[c.statut]} fontSize="7" fontWeight="bold">{c.id}</text>
          {c.statut==="actif"&&c.mission&&<text x={c.ax} y={c.ay-17} textAnchor="middle" fill="#60a5fa" fontSize="7">→{c.mission}</text>}
        </g>))}
        <g transform="translate(455,18)">
          <rect width="130" height="88" rx="7" fill="#0d1526ee" stroke="#1e2d45" strokeWidth="1"/>
          <text x="65" y="14" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="bold">LÉGENDE</text>
          {[["#ef4444","🔴 Urgent"],["#f59e0b","🟡 Moyen"],["#22c55e","🟢 Faible/Traité"],["#3b82f6","🔵 Camion actif"],["#ef4444","⚠ Panne"]].map(([c,l],i)=>(<g key={l} transform={`translate(10,${22+i*13})`}><circle r="4" fill={c} opacity=".8"/><text x="12" y="4" fill="#94a3b8" fontSize="8">{l}</text></g>))}
        </g>
      </svg>
      {selSig&&(()=>{const s=sigs.find(x=>x.id===selSig); if(!s||s.statut!=="attente") return null; return(
        <div style={{ position:"absolute", bottom:10, left:"50%", transform:"translateX(-50%)" }}>
          <Btn onClick={()=>onDispatch(selSig)} color="#3b82f6">🚛 Dispatcher → {QUARTIERS.find(q=>q.id===s.qid)?.nom}</Btn>
        </div>
      );})()}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// MODAL DISPATCH
// ════════════════════════════════════════════════════════════════
function ModalDispatch({ sigId, sigs, camions, onDispatch, onClose }) {
  const sig=sigs.find(s=>s.id===sigId); if(!sig) return null;
  const dispos=camions.filter(c=>c.statut==="libre");
  const qnom=QUARTIERS.find(q=>q.id===sig.qid)?.nom;
  return(<Modal title="🚛 Dispatcher un camion" onClose={onClose}>
    <div style={{ marginBottom:14, background:"#121f35", borderRadius:11, padding:12, border:`1px solid ${PC[sig.prio]}44` }}>
      {sig.photo&&<img src={sig.photo} alt="photo" style={{ width:"100%", maxHeight:140, objectFit:"cover", borderRadius:9, marginBottom:10, display:"block" }}/>}
      <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:8 }}>
        <span style={{ fontSize:24 }}>{sig.icone}</span>
        <div>
          <div style={{ fontWeight:700, color:"#f1f5f9" }}>{sig.type}</div>
          <div style={{ color:"#94a3b8", fontSize:12 }}>📍{qnom}·⏰{sig.heure}·{sig.citoyen}</div>
          <div style={{ color:"#64748b", fontSize:12, marginTop:2 }}>{sig.desc}</div>
        </div>
      </div>
      <Badge label={sig.prio==="haute"?"🔴 URGENT":sig.prio==="moyenne"?"🟡 MOYEN":"🟢 FAIBLE"} color={PC[sig.prio]}/>
    </div>
    <div style={{ color:"#64748b", fontSize:10, fontFamily:"monospace", letterSpacing:2, marginBottom:10 }}>CAMIONS DISPONIBLES ({dispos.length})</div>
    {dispos.length===0&&<div style={{ background:"#450a0a", border:"1px solid #ef444433", borderRadius:10, padding:16, textAlign:"center", color:"#fca5a5", fontSize:13 }}>⚠️ Aucun camion libre.</div>}
    <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
      {camions.map(c=>{ const ok=c.statut==="libre"; return(
        <div key={c.id} style={{ background:"#121f35", borderRadius:10, padding:12, opacity:ok?1:.5, border:`1px solid ${ok?"#2d3a52":"#1e2d45"}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ fontSize:22 }}>🚛</span>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, color:"#f1f5f9", fontSize:13 }}>{c.id}</div>
              <div style={{ color:"#94a3b8", fontSize:11 }}>{c.chauffeur}·{c.tel}</div>
              <div style={{ display:"flex", gap:8, marginTop:4, flexWrap:"wrap" }}>
                <span style={{ fontSize:11, color:"#4ade80" }}>🔋{c.bat}%</span>
                <span style={{ fontSize:11, color:"#f59e0b" }}>⛽{c.carb}%</span>
                <Badge label={CL[c.statut]} color={CC[c.statut]}/>
              </div>
            </div>
            <Btn onClick={()=>onDispatch(sig.id,c.id)} disabled={!ok} color="#3b82f6" sm>{ok?"🚀 Envoyer":"Occupé"}</Btn>
          </div>
        </div>);
      })}
    </div>
    <div style={{ marginTop:12 }}><Btn onClick={onClose} color="#475569" ghost full>Annuler</Btn></div>
  </Modal>);
}

// ════════════════════════════════════════════════════════════════
// MODAL NOUVEAU SIGNALEMENT (avec vraie photo)
// ════════════════════════════════════════════════════════════════
function ModalNouveauSig({ me, onSubmit, onClose }) {
  const [f, setF] = useState({ qid:me.quartier||"sangoyah", type:TYPES[0], prio:"moyenne", desc:"", photo:null });
  const up=(k,v)=>setF(p=>({...p,[k]:v}));
  const gps=useRef({ lat:(9.535+Math.random()*.08).toFixed(6), lng:(-13.677+Math.random()*.05).toFixed(6) });

  return(<Modal title="📍 Nouveau signalement" onClose={onClose}>
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      {/* Identité expéditeur */}
      <div style={{ background:"#121f35", borderRadius:9, padding:"9px 12px", display:"flex", gap:10, alignItems:"center", border:"1px solid #1e2d45" }}>
        <span style={{ fontSize:22 }}>{me.avatar}</span>
        <div>
          <div style={{ fontSize:13, color:"#f1f5f9", fontWeight:700 }}>{me.nom}</div>
          <div style={{ fontSize:11, color:"#64748b" }}>{me.email}</div>
        </div>
        <Badge label={RL[me.role]} color={RC[me.role]}/>
      </div>

      <Field label="📍 Quartier *">
        <select value={f.qid} onChange={e=>up("qid",e.target.value)} style={F}>
          {QUARTIERS.map(q=><option key={q.id} value={q.id} style={{background:"#1a2740"}}>{q.nom}</option>)}
        </select>
      </Field>

      <Field label="♻️ Type de déchet *">
        <select value={f.type} onChange={e=>up("type",e.target.value)} style={F}>
          {TYPES.map(t=><option key={t} value={t} style={{background:"#1a2740"}}>{t}</option>)}
        </select>
      </Field>

      <Field label="⚡ Niveau d'urgence *">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:6 }}>
          {[["haute","🔴 Urgent","#ef4444"],["moyenne","🟡 Moyen","#f59e0b"],["faible","🟢 Faible","#22c55e"]].map(([v,l,c])=>(
            <button key={v} onClick={()=>up("prio",v)} style={{ padding:"9px 4px", borderRadius:9, cursor:"pointer", fontWeight:700, fontSize:11, background:f.prio===v?c+"22":"transparent", color:f.prio===v?c:"#64748b", border:`2px solid ${f.prio===v?c:c+"30"}`, transition:"all .15s" }}>{l}</button>
          ))}
        </div>
      </Field>

      <Field label="📝 Description (optionnel)">
        <textarea value={f.desc} onChange={e=>up("desc",e.target.value)} rows={3} placeholder="Décrivez la situation, le lieu exact, la quantité..." style={{...F, resize:"vertical"}}/>
      </Field>

      {/* ← Vraie photo */}
      <PhotoCapture value={f.photo} onChange={v=>up("photo",v)}/>

      {/* GPS */}
      <div style={{ background:"#121f35", borderRadius:9, padding:"9px 12px", border:"1px solid #1e2d45" }}>
        <div style={{ fontSize:10, color:"#64748b", marginBottom:3, fontWeight:600 }}>📡 POSITION GPS (automatique)</div>
        <div style={{ fontSize:12, color:"#4ade80", fontFamily:"monospace" }}>{gps.current.lat}°N, {gps.current.lng}°W</div>
        <div style={{ fontSize:11, color:"#475569", marginTop:2 }}>{QUARTIERS.find(q=>q.id===f.qid)?.nom}, Conakry, République de Guinée · Précision ±3m</div>
      </div>

      <div style={{ display:"flex", gap:8, paddingTop:4 }}>
        <Btn onClick={onClose} color="#475569" ghost>Annuler</Btn>
        <Btn onClick={()=>onSubmit(f)} color="#16a34a" full>📤 Envoyer le signalement</Btn>
      </div>
    </div>
  </Modal>);
}

// ════════════════════════════════════════════════════════════════
// DASHBOARD
// ════════════════════════════════════════════════════════════════
function Dashboard({ me, users, setUsers, onLogout, push }) {
  const mobile = useIsMobile();
  const [tab, setTab] = useState("carte");
  const [sigs, setSigs] = useState(SIGS_INIT);
  const [cams, setCams] = useState(CAMIONS_INIT);
  const [selSig, setSelSig] = useState(null);
  const [notifs, setNotifs] = useState([
    {id:1,msg:"Système Smart Waste démarré.",type:"ok",h:"07:00",lu:false},
    {id:2,msg:"GN-04 panne moteur — Enta",type:"err",h:"07:45",lu:false},
    {id:3,msg:"5 signalements en attente",type:"warn",h:"08:30",lu:false},
  ]);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mDispatch, setMDispatch] = useState(null);
  const [mNewSig, setMNewSig] = useState(false);
  const [mDetailSig, setMDetailSig] = useState(null);
  const [mUsers, setMUsers] = useState(false);
  const [clock, setClock] = useState(new Date());
  const [filtStat, setFiltStat] = useState("tous");
  const [filtPrio, setFiltPrio] = useState("toutes");
  const [filtQ, setFiltQ] = useState("tous");
  const [search, setSearch] = useState("");

  const isAdmin = me.role === "admin";
  const isGest  = me.role === "gestionnaire" || isAdmin;

  useEffect(() => { const id=setInterval(()=>setClock(new Date()),1000); return()=>clearInterval(id); }, []);

  useEffect(() => {
    const id=setInterval(()=>{
      setCams(prev=>prev.map((c,i)=>{
        if(c.statut!=="actif") return c;
        return {...c,px:Math.max(20,Math.min(580,c.px+(Math.random()-.5)*7)),py:Math.max(20,Math.min(480,c.py+(Math.random()-.5)*6)),vitesse:Math.round(18+Math.random()*28),km:c.km+.04,carb:Math.max(0,c.carb-.015),bat:Math.max(0,c.bat-.008)};
      }));
    },1400);
    return()=>clearInterval(id);
  },[]);

  useEffect(()=>{
    const id=setInterval(()=>{
      if(Math.random()>.55) return;
      const q=QUARTIERS[Math.floor(Math.random()*QUARTIERS.length)];
      const ti=Math.floor(Math.random()*TYPES.length);
      const cit=CITOYENS[Math.floor(Math.random()*CITOYENS.length)];
      const prios=["haute","haute","moyenne","faible"];
      const prio=prios[Math.floor(Math.random()*prios.length)];
      const nr={id:nextId(),px:q.x+Math.round(Math.random()*q.w),py:q.y+Math.round(Math.random()*q.h),qid:q.id,type:TYPES[ti],icone:ICONES_T[ti%ICONES_T.length],prio,statut:"attente",citoyen:cit,heure:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}),camId:null,desc:`${TYPES[ti]} signalé à ${q.nom}`,photo:null};
      setSigs(p=>[nr,...p]);
      addNotif(`📍 ${cit} — ${TYPES[ti]} à ${q.nom}`,prio==="haute"?"err":"warn");
      push(`🔔 ${TYPES[ti]} à ${q.nom}`,prio==="haute"?"err":"warn");
    },22000);
    return()=>clearInterval(id);
  },[]);

  function addNotif(msg,type="info"){setNotifs(p=>[{id:Date.now(),msg,type,h:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}),lu:false},...p].slice(0,30));}

  // ── ACTIONS ─────────────────────────────────────────────
  function soumettre(f){
    const q=QUARTIERS.find(x=>x.id===f.qid);
    const ti=TYPES.indexOf(f.type);
    const nr={id:nextId(),px:q.x+Math.round(q.w/2+(Math.random()-.5)*18),py:q.y+Math.round(q.h/2+(Math.random()-.5)*14),qid:f.qid,type:f.type,icone:ICONES_T[ti%ICONES_T.length],prio:f.prio,statut:"attente",citoyen:me.nom,heure:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}),camId:null,desc:f.desc||`${f.type} signalé à ${q.nom}`,photo:f.photo||null};
    setSigs(p=>[nr,...p]); setMNewSig(false);
    addNotif(`✅ Signalement de ${me.nom} — ${q.nom}`,"ok");
    push(`✅ Signalement envoyé à ${q.nom}!`,"ok");
  }
  function dispatcher(sigId,camId){
    const sig=sigs.find(s=>s.id===sigId); const cam=cams.find(c=>c.id===camId); if(!sig||!cam) return;
    const qnom=QUARTIERS.find(q=>q.id===sig.qid)?.nom;
    setSigs(p=>p.map(s=>s.id===sigId?{...s,statut:"assigne",camId}:s));
    setCams(p=>p.map(c=>c.id===camId?{...c,statut:"actif",mission:qnom,qid:sig.qid}:c));
    setMDispatch(null); setSelSig(null);
    addNotif(`🚛 ${cam.id} dispatché → ${qnom}`,"ok");
    push(`🚛 ${cam.id} (${cam.chauffeur}) en route!`,"ok");
    setTimeout(()=>{setSigs(p=>p.map(s=>s.id===sigId?{...s,statut:"en-route"}:s));},3500);
  }
  function traiter(sigId){const sig=sigs.find(s=>s.id===sigId);if(!sig)return;setSigs(p=>p.map(s=>s.id===sigId?{...s,statut:"traite"}:s));if(sig.camId)setCams(p=>p.map(c=>c.id===sig.camId?{...c,statut:"libre",mission:null,vitesse:0,coll:c.coll+1}:c));addNotif(`✅ Traité : ${sig.type} à ${QUARTIERS.find(x=>x.id===sig.qid)?.nom}`,"ok");push(`✅ Mission accomplie!`,"ok");}
  function annuler(sigId){const sig=sigs.find(s=>s.id===sigId);if(!sig)return;setSigs(p=>p.map(s=>s.id===sigId?{...s,statut:"annule",camId:null}:s));if(sig.camId)setCams(p=>p.map(c=>c.id===sig.camId?{...c,statut:"libre",mission:null,vitesse:0}:c));push("Signalement annulé.","info");}
  function supprimer(sigId){setSigs(p=>p.filter(s=>s.id!==sigId));push("Supprimé.","info");}
  function stopCam(camId){setCams(p=>p.map(c=>c.id===camId?{...c,statut:"libre",mission:null,vitesse:0}:c));setSigs(p=>p.map(s=>s.camId===camId&&s.statut!=="traite"?{...s,statut:"attente",camId:null}:s));push(`${camId} arrêté.`,"warn");}
  function changStatCam(camId,statut){setCams(p=>p.map(c=>c.id===camId?{...c,statut,vitesse:statut==="libre"?0:c.vitesse}:c));push(`${camId} → ${CL[statut]}`,"info");}
  function changPrio(sigId,prio){setSigs(p=>p.map(s=>s.id===sigId?{...s,prio}:s));push(`Priorité → ${prio}`,"info");}

  const nonLues=notifs.filter(n=>!n.lu).length;
  const st={total:sigs.length,attente:sigs.filter(s=>s.statut==="attente").length,enRoute:sigs.filter(s=>s.statut==="assigne"||s.statut==="en-route").length,traites:sigs.filter(s=>s.statut==="traite").length,urgents:sigs.filter(s=>s.statut==="attente"&&s.prio==="haute").length};
  const sigsFilt=sigs.filter(s=>{if(filtStat!=="tous"&&s.statut!==filtStat)return false;if(filtPrio!=="toutes"&&s.prio!==filtPrio)return false;if(filtQ!=="tous"&&s.qid!==filtQ)return false;const q=search.toLowerCase();if(q&&!s.type.toLowerCase().includes(q)&&!s.citoyen.toLowerCase().includes(q))return false;return true;});
  const TABS=[{id:"carte",label:mobile?"🗺️":"🗺️ Carte Live"},{id:"sigs",label:mobile?`📍${st.attente>0?`(${st.attente})`:""}`:st.attente>0?`📍 Signalements (${st.attente})`:"📍 Signalements"},{id:"camions",label:mobile?"🚛":"🚛 Flotte"},isGest&&{id:"stats",label:mobile?"📊":"📊 Stats"}].filter(Boolean);

  return(
    <div style={{ minHeight:"100vh", background:"#070d1a", color:"#f1f5f9", fontFamily:"'Segoe UI',system-ui,sans-serif", display:"flex", flexDirection:"column" }}>
      <style>{GLOBAL_CSS}</style>

      {/* HEADER */}
      <header style={{ background:"#0d1526", borderBottom:"1px solid #1e2d45", padding:`0 ${mobile?10:20}px`, height:54, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100, flexShrink:0, backdropFilter:"blur(10px)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#16a34a,#15803d)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0, boxShadow:"0 0 16px #16a34a44" }}>♻️</div>
          <div>
            <div style={{ fontWeight:800, fontSize:mobile?13:14, lineHeight:1.2 }}>Smart Waste</div>
            {!mobile&&<div style={{ fontSize:10, color:"#475569" }}>Conakry · Guinée</div>}
          </div>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:mobile?6:10 }}>
          {!mobile&&st.urgents>0&&<div style={{ padding:"4px 10px", borderRadius:20, background:"#450a0a", border:"1px solid #ef4444", color:"#fca5a5", fontSize:11, fontWeight:700, animation:"blink 2s infinite" }}>🔴 {st.urgents} URGENT{st.urgents>1?"S":""}</div>}

          <button onClick={()=>setMNewSig(true)} style={{ padding:mobile?"6px 10px":"7px 14px", borderRadius:9, border:"none", background:"linear-gradient(135deg,#16a34a,#15803d)", color:"white", fontWeight:700, fontSize:mobile?11:12, cursor:"pointer", boxShadow:"0 2px 12px #16a34a44", transition:"all .2s" }}>+ {mobile?"Sig":"Signalement"}</button>

          {/* Cloche */}
          <div style={{ position:"relative" }}>
            <button onClick={()=>{ setShowNotifs(p=>!p); setShowUserMenu(false); setNotifs(p=>p.map(n=>({...n,lu:true}))); }} style={{ width:34, height:34, borderRadius:9, background:"#121f35", border:"1px solid #2d3a52", color:"#f1f5f9", fontSize:16, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", transition:"all .2s" }}
              onMouseEnter={e=>e.currentTarget.style.background="#1e2d45"}
              onMouseLeave={e=>e.currentTarget.style.background="#121f35"}>
              🔔
              {nonLues>0&&<span style={{ position:"absolute", top:-4, right:-4, width:17, height:17, borderRadius:"50%", background:"#ef4444", color:"white", fontSize:9, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", animation:"blink 2s infinite" }}>{nonLues}</span>}
            </button>
            {showNotifs&&(
              <div style={{ position:"absolute", top:42, right:0, width:mobile?"90vw":300, maxHeight:340, overflowY:"auto", background:"#0d1526", border:"1px solid #1e2d45", borderRadius:13, boxShadow:"0 12px 50px #000c", zIndex:200, animation:"fadeUp .2s ease" }}>
                <div style={{ padding:"10px 14px", borderBottom:"1px solid #1e2d45", fontWeight:700, fontSize:13 }}>Notifications</div>
                {notifs.map(n=>(
                  <div key={n.id} style={{ padding:"9px 14px", borderBottom:"1px solid #1e2d4511", background:n.lu?"transparent":"#1e2d4555" }}>
                    <div style={{ fontSize:12, color:"#e2e8f0" }}>{n.msg}</div>
                    <div style={{ fontSize:10, color:"#475569", marginTop:2 }}>{n.h}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Menu user */}
          <div style={{ position:"relative" }}>
            <button onClick={()=>{ setShowUserMenu(p=>!p); setShowNotifs(false); }} style={{ display:"flex", alignItems:"center", gap:7, padding:"5px 10px", borderRadius:9, background:"#121f35", border:"1px solid #2d3a52", cursor:"pointer", color:"#f1f5f9", transition:"all .2s" }}
              onMouseEnter={e=>e.currentTarget.style.background="#1e2d45"}
              onMouseLeave={e=>e.currentTarget.style.background="#121f35"}>
              <span style={{ fontSize:18 }}>{me.avatar}</span>
              {!mobile&&<div style={{ textAlign:"left" }}>
                <div style={{ fontSize:12, fontWeight:700, lineHeight:1.2 }}>{me.nom}</div>
                <div style={{ fontSize:10, color:RC[me.role] }}>{RL[me.role]}</div>
              </div>}
              <span style={{ color:"#475569", fontSize:10 }}>▼</span>
            </button>
            {showUserMenu&&(
              <div style={{ position:"absolute", top:42, right:0, width:220, background:"#0d1526", border:"1px solid #1e2d45", borderRadius:13, boxShadow:"0 12px 50px #000c", zIndex:200, overflow:"hidden", animation:"fadeUp .2s ease" }}>
                <div style={{ padding:"14px", borderBottom:"1px solid #1e2d45", background:"#121f35" }}>
                  <div style={{ fontSize:24, marginBottom:4 }}>{me.avatar}</div>
                  <div style={{ fontWeight:700, color:"#f1f5f9", fontSize:14 }}>{me.nom}</div>
                  <div style={{ fontSize:11, color:"#64748b" }}>{me.email}</div>
                  <div style={{ marginTop:6 }}><Badge label={RL[me.role]} color={RC[me.role]}/></div>
                </div>
                {isAdmin&&<button onClick={()=>{ setMUsers(true); setShowUserMenu(false); }} style={{ width:"100%", padding:"10px 14px", background:"none", border:"none", color:"#f1f5f9", cursor:"pointer", textAlign:"left", fontSize:13, display:"flex", alignItems:"center", gap:9, transition:"background .2s" }} onMouseEnter={e=>e.currentTarget.style.background="#1e2d45"} onMouseLeave={e=>e.currentTarget.style.background="none"}>👥 Gérer les utilisateurs</button>}
                <button onClick={()=>{ setShowUserMenu(false); onLogout(); }} style={{ width:"100%", padding:"10px 14px", background:"none", border:"none", color:"#fca5a5", cursor:"pointer", textAlign:"left", fontSize:13, display:"flex", alignItems:"center", gap:9, transition:"background .2s" }} onMouseEnter={e=>e.currentTarget.style.background="#450a0a22"} onMouseLeave={e=>e.currentTarget.style.background="none"}>🚪 Déconnexion</button>
              </div>
            )}
          </div>

          {!mobile&&<div style={{ textAlign:"right" }}>
            <div style={{ fontSize:15, fontWeight:800, fontFamily:"monospace", color:"#4ade80", letterSpacing:1 }}>{clock.toLocaleTimeString("fr-FR")}</div>
            <div style={{ fontSize:9, color:"#475569" }}>{clock.toLocaleDateString("fr-FR",{weekday:"short",day:"2-digit",month:"short"})}</div>
          </div>}
        </div>
      </header>

      {/* STATS BAR */}
      <div style={{ display:"grid", gridTemplateColumns:`repeat(${mobile?2:4},1fr)`, gap:1, background:"#1e2d45", flexShrink:0 }}>
        {[{l:"Total",v:st.total,i:"📍",c:"#4ade80"},{l:"En attente",v:st.attente,i:"⏳",c:"#f59e0b"},{l:"En route",v:st.enRoute,i:"🚛",c:"#60a5fa"},{l:"Traités",v:st.traites,i:"✅",c:"#a78bfa"}].map(s=>(
          <div key={s.l} style={{ background:"#0d1526", padding:mobile?"10px 12px":"12px 20px", display:"flex", gap:10, alignItems:"center" }}>
            <div style={{ width:mobile?32:40, height:mobile?32:40, borderRadius:10, background:s.c+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:mobile?16:20, flexShrink:0 }}>{s.i}</div>
            <div><div style={{ fontSize:mobile?18:22, fontWeight:800, color:s.c, lineHeight:1 }}>{s.v}</div><div style={{ fontSize:mobile?9:10, color:"#475569", marginTop:1 }}>{s.l}</div></div>
          </div>
        ))}
      </div>

      {/* TABS */}
      <div style={{ display:"flex", borderBottom:"1px solid #1e2d45", background:"#0d1526", padding:`0 ${mobile?6:16}px`, overflowX:"auto", flexShrink:0 }}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:mobile?"10px 12px":"10px 18px", background:"transparent", border:"none", whiteSpace:"nowrap", borderBottom:tab===t.id?"2px solid #22c55e":"2px solid transparent", color:tab===t.id?"#22c55e":"#64748b", fontWeight:tab===t.id?700:400, cursor:"pointer", fontSize:mobile?12:13, transition:"all .2s" }}>{t.label}</button>
        ))}
      </div>

      {/* MAIN */}
      <main style={{ flex:1, padding:mobile?10:16, display:"flex", flexDirection:"column", gap:12, overflowY:"auto" }}>

        {/* ── CARTE ── */}
        {tab==="carte"&&(
          <div style={{ display:"flex", flexDirection:mobile?"column":"row", gap:12 }}>
            <div style={{ flex:1 }}>
              <Carte camions={cams} sigs={sigs} selSig={selSig} setSelSig={setSelSig} onDispatch={isGest?id=>{setMDispatch(id);setSelSig(null);}:()=>{}}/>
            </div>
            <div style={{ width:mobile?"100%":270, display:"flex", flexDirection:"column", gap:10 }}>
              <div style={{ background:"#0d1526", border:"1px solid #1e2d45", borderRadius:13, padding:12 }}>
                <div style={{ fontSize:10, color:"#475569", fontFamily:"monospace", letterSpacing:2, marginBottom:8 }}>FLOTTE</div>
                {cams.map(c=>(
                  <div key={c.id} style={{ display:"flex", alignItems:"center", gap:8, padding:"7px 9px", borderRadius:9, cursor:"default", marginBottom:4, background:"#121f3555", border:"1px solid #1e2d45", transition:"background .2s" }}
                    onMouseEnter={e=>e.currentTarget.style.background="#121f35"}
                    onMouseLeave={e=>e.currentTarget.style.background="#121f3555"}>
                    <span style={{ fontSize:16 }}>🚛</span>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:11, fontWeight:700, color:"#e2e8f0" }}>{c.id}</div>
                      <div style={{ fontSize:10, color:"#475569", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.chauffeur.split(" ")[0]}</div>
                    </div>
                    <Badge label={CL[c.statut]} color={CC[c.statut]}/>
                  </div>
                ))}
              </div>
              <div style={{ background:"#0d1526", border:"1px solid #1e2d45", borderRadius:13, padding:12, flex:mobile?undefined:1, overflowY:"auto", maxHeight:mobile?280:undefined }}>
                <div style={{ fontSize:10, color:"#475569", fontFamily:"monospace", letterSpacing:2, marginBottom:8 }}>SIGNALEMENTS ACTIFS</div>
                {sigs.filter(s=>s.statut!=="traite"&&s.statut!=="annule").slice(0,8).map(s=>(
                  <div key={s.id} onClick={()=>setSelSig(s.id===selSig?null:s.id)} style={{ padding:"8px 9px", borderRadius:9, cursor:"pointer", marginBottom:5, background:"#121f3544", border:`1px solid ${selSig===s.id?PC[s.prio]+"88":"#1e2d45"}`, transition:"all .2s" }}
                    onMouseEnter={e=>e.currentTarget.style.background="#121f35"}
                    onMouseLeave={e=>e.currentTarget.style.background="#121f3544"}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                      <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                        <span style={{ fontSize:15 }}>{s.icone}</span>
                        {s.photo&&<span title="Photo disponible" style={{ fontSize:11 }}>🖼️</span>}
                        <div>
                          <div style={{ fontSize:11, fontWeight:700, color:"#e2e8f0" }}>{QUARTIERS.find(q=>q.id===s.qid)?.nom}</div>
                          <div style={{ fontSize:10, color:"#475569" }}>{s.type}</div>
                        </div>
                      </div>
                      <Badge label={SL[s.statut]} color={SC[s.statut]}/>
                    </div>
                    {s.statut==="attente"&&isGest&&<button onClick={e=>{e.stopPropagation();setMDispatch(s.id);}} style={{ width:"100%", padding:"5px", borderRadius:7, background:"#1d4ed818", border:"1px solid #3b82f630", color:"#60a5fa", fontSize:10, fontWeight:700, cursor:"pointer", transition:"all .2s" }} onMouseEnter={e=>e.currentTarget.style.background="#1d4ed830"} onMouseLeave={e=>e.currentTarget.style.background="#1d4ed818"}>🚛 Dispatcher</button>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── SIGNALEMENTS ── */}
        {tab==="sigs"&&(
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            <div style={{ background:"#0d1526", border:"1px solid #1e2d45", borderRadius:13, padding:"10px 12px", display:"flex", gap:8, flexWrap:"wrap", alignItems:"center" }}>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Rechercher..." style={{...F,width:mobile?"100%":150,padding:"6px 10px"}}/>
              <select value={filtStat} onChange={e=>setFiltStat(e.target.value)} style={{...F,width:mobile?"48%":"auto",padding:"6px 10px"}}>
                <option value="tous">Tous statuts</option>
                {Object.entries(SL).map(([k,v])=><option key={k} value={k} style={{background:"#1a2740"}}>{v}</option>)}
              </select>
              <select value={filtPrio} onChange={e=>setFiltPrio(e.target.value)} style={{...F,width:mobile?"48%":"auto",padding:"6px 10px"}}>
                <option value="toutes">Toutes priorités</option>
                <option value="haute" style={{background:"#1a2740"}}>🔴 Urgent</option>
                <option value="moyenne" style={{background:"#1a2740"}}>🟡 Moyen</option>
                <option value="faible" style={{background:"#1a2740"}}>🟢 Faible</option>
              </select>
              <select value={filtQ} onChange={e=>setFiltQ(e.target.value)} style={{...F,width:mobile?"100%":"auto",padding:"6px 10px"}}>
                <option value="tous">Tous quartiers</option>
                {QUARTIERS.map(q=><option key={q.id} value={q.id} style={{background:"#1a2740"}}>{q.nom}</option>)}
              </select>
              <span style={{ color:"#475569", fontSize:12, marginLeft:"auto" }}>{sigsFilt.length} résultat(s)</span>
            </div>
            {mobile?(
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {sigsFilt.length===0&&<div style={{ textAlign:"center", color:"#475569", padding:32, background:"#0d1526", borderRadius:13 }}>Aucun signalement</div>}
                {sigsFilt.map(s=>(
                  <div key={s.id} style={{ background:"#0d1526", border:`1px solid ${PC[s.prio]}33`, borderRadius:13, overflow:"hidden", animation:"fadeUp .2s ease" }}>
                    {s.photo&&<img src={s.photo} alt="" style={{ width:"100%", maxHeight:160, objectFit:"cover", display:"block" }}/>}
                    <div style={{ padding:12 }}>
                      <div style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:8 }}>
                        <span style={{ fontSize:22 }}>{s.icone}</span>
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:700, fontSize:14, color:"#f1f5f9" }}>{s.type}</div>
                          <div style={{ fontSize:12, color:"#94a3b8" }}>{QUARTIERS.find(q=>q.id===s.qid)?.nom}·{s.heure}</div>
                          <div style={{ fontSize:11, color:"#475569" }}>{s.citoyen}</div>
                          {s.desc&&<div style={{ fontSize:11, color:"#64748b", marginTop:3 }}>{s.desc}</div>}
                        </div>
                        <div style={{ display:"flex", flexDirection:"column", gap:4, alignItems:"flex-end" }}>
                          <Badge label={s.prio==="haute"?"🔴":s.prio==="moyenne"?"🟡":"🟢"} color={PC[s.prio]}/>
                          <Badge label={SL[s.statut]} color={SC[s.statut]}/>
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                        {s.statut==="attente"&&isGest&&<Btn onClick={()=>setMDispatch(s.id)} color="#3b82f6" sm>🚛</Btn>}
                        {(s.statut==="assigne"||s.statut==="en-route")&&isGest&&<Btn onClick={()=>traiter(s.id)} color="#22c55e" sm>✅ Traité</Btn>}
                        {s.statut!=="traite"&&s.statut!=="annule"&&isGest&&<Btn onClick={()=>annuler(s.id)} color="#f59e0b" sm ghost>✖</Btn>}
                        {isAdmin&&<Btn onClick={()=>supprimer(s.id)} color="#ef4444" sm ghost>🗑️</Btn>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ):(
              <div style={{ border:"1px solid #1e2d45", borderRadius:13, overflow:"hidden" }}>
                <div style={{ display:"grid", gridTemplateColumns:"48px 1fr 130px 80px 100px 100px 1fr", background:"#0d1526", borderBottom:"1px solid #1e2d45" }}>
                  {["","Type/Citoyen","Quartier","Heure","Priorité","Statut","Actions"].map(h=>(
                    <div key={h} style={{ padding:"9px 12px", color:"#475569", fontSize:10, fontFamily:"monospace", letterSpacing:1, textTransform:"uppercase" }}>{h}</div>
                  ))}
                </div>
                {sigsFilt.length===0&&<div style={{ padding:32, textAlign:"center", color:"#475569" }}>Aucun signalement correspondant</div>}
                {sigsFilt.map((s,i)=>(
                  <div key={s.id} style={{ display:"grid", gridTemplateColumns:"48px 1fr 130px 80px 100px 100px 1fr", background:i%2===0?"#070d1a":"#0d152644", borderBottom:i<sigsFilt.length-1?"1px solid #1e2d4511":"none", alignItems:"center", transition:"background .15s" }}
                    onMouseEnter={e=>e.currentTarget.style.background="#121f3566"}
                    onMouseLeave={e=>e.currentTarget.style.background=i%2===0?"#070d1a":"#0d152644"}>
                    <div style={{ padding:"10px 12px", fontSize:20 }}>{s.icone}{s.photo&&<span style={{fontSize:10,marginLeft:2}}>🖼️</span>}</div>
                    <div style={{ padding:"10px 12px" }}>
                      <div style={{ fontSize:13, fontWeight:600, color:"#e2e8f0" }}>{s.type}</div>
                      <div style={{ fontSize:11, color:"#475569" }}>{s.citoyen}</div>
                    </div>
                    <div style={{ padding:"10px 12px", fontSize:12, color:"#64748b" }}>{QUARTIERS.find(q=>q.id===s.qid)?.nom}</div>
                    <div style={{ padding:"10px 12px", fontSize:12, color:"#475569", fontFamily:"monospace" }}>{s.heure}</div>
                    <div style={{ padding:"10px 12px" }}>
                      {isGest?<select value={s.prio} onChange={e=>changPrio(s.id,e.target.value)} style={{ background:"transparent", border:"none", color:PC[s.prio], fontSize:12, fontWeight:700, cursor:"pointer" }}>
                        <option value="haute" style={{background:"#0d1526"}}>🔴 Urgent</option>
                        <option value="moyenne" style={{background:"#0d1526"}}>🟡 Moyen</option>
                        <option value="faible" style={{background:"#0d1526"}}>🟢 Faible</option>
                      </select>:<Badge label={s.prio==="haute"?"🔴":s.prio==="moyenne"?"🟡":"🟢"} color={PC[s.prio]}/>}
                    </div>
                    <div style={{ padding:"10px 12px" }}><Badge label={SL[s.statut]} color={SC[s.statut]}/></div>
                    <div style={{ padding:"8px 12px", display:"flex", gap:5, flexWrap:"wrap" }}>
                      {s.statut==="attente"&&isGest&&<Btn onClick={()=>setMDispatch(s.id)} color="#3b82f6" sm>🚛</Btn>}
                      {(s.statut==="assigne"||s.statut==="en-route")&&isGest&&<Btn onClick={()=>traiter(s.id)} color="#22c55e" sm>✅</Btn>}
                      {s.statut!=="traite"&&s.statut!=="annule"&&isGest&&<Btn onClick={()=>annuler(s.id)} color="#f59e0b" sm ghost>✖</Btn>}
                      {isAdmin&&<Btn onClick={()=>supprimer(s.id)} color="#ef4444" sm ghost>🗑️</Btn>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── FLOTTE ── */}
        {tab==="camions"&&(
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <div style={{ display:"grid", gridTemplateColumns:`repeat(${mobile?2:3},1fr)`, gap:8 }}>
              {[["🟢 Disponibles",cams.filter(c=>c.statut==="libre").length,"#22c55e"],["🔵 En mission",cams.filter(c=>c.statut==="actif").length,"#3b82f6"],["🔴 Indisponibles",cams.filter(c=>c.statut==="panne"||c.statut==="maintenance").length,"#ef4444"]].map(([l,v,c])=>(
                <div key={l} style={{ background:"#0d1526", border:`1px solid ${c}22`, borderRadius:13, padding:mobile?"10px 12px":"14px 18px", display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize:mobile?22:26, fontWeight:800, color:c }}>{v}</span>
                  <span style={{ fontSize:mobile?11:12, color:"#64748b" }}>{l}</span>
                </div>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:mobile?"1fr":"repeat(auto-fit,minmax(320px,1fr))", gap:12 }}>
              {cams.map(c=>{
                const mSig=sigs.find(s=>s.camId===c.id&&s.statut!=="traite");
                return(
                  <div key={c.id} style={{ background:"#0d1526", border:`1px solid ${c.statut==="actif"?"#3b82f644":c.statut==="panne"?"#ef444433":"#1e2d45"}`, borderRadius:14, padding:mobile?14:18, transition:"border-color .3s" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                      <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                        <div style={{ width:42, height:42, borderRadius:11, background:CC[c.statut]+"20", border:`1.5px solid ${CC[c.statut]}44`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🚛</div>
                        <div>
                          <div style={{ fontWeight:800, fontSize:14, color:"#f1f5f9" }}>{c.id}</div>
                          <div style={{ fontSize:12, color:"#94a3b8" }}>{c.chauffeur}</div>
                          {!mobile&&<div style={{ fontSize:11, color:"#475569" }}>{c.tel}</div>}
                        </div>
                      </div>
                      <Badge label={CL[c.statut]} color={CC[c.statut]}/>
                    </div>
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:7, marginBottom:10 }}>
                      {[["⚡",`${c.vitesse||0}km/h`,"#60a5fa"],["🔋",`${c.bat}%`,c.bat>50?"#22c55e":"#ef4444"],["⛽",`${c.carb}%`,c.carb>30?"#f59e0b":"#ef4444"],["📦",c.coll,"#a78bfa"],["🛣️",`${c.km.toFixed(1)}km`,"#fb923c"],["📍",QUARTIERS.find(q=>q.id===c.qid)?.nom||"—","#4ade80"]].map(([ico,v,col])=>(
                        <div key={ico} style={{ background:"#121f35", borderRadius:8, padding:"7px 9px" }}>
                          <div style={{ fontSize:9, color:"#475569", marginBottom:1 }}>{ico}</div>
                          <div style={{ fontSize:11, color:col, fontWeight:700, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    {[["🔋",c.bat,c.bat>50?"#22c55e":"#ef4444"],["⛽",c.carb,c.carb>30?"#f59e0b":"#ef4444"]].map(([l,v,col])=>(
                      <div key={l} style={{ marginBottom:6 }}>
                        <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:"#475569", marginBottom:2 }}><span>{l}</span><span style={{color:col}}>{Math.round(v)}%</span></div>
                        <div style={{ height:4, background:"#1e2d45", borderRadius:3 }}><div style={{ width:`${v}%`, height:"100%", background:col, borderRadius:3, transition:"width 1s ease" }}/></div>
                      </div>
                    ))}
                    {mSig&&<div style={{ background:"#121f35", borderRadius:9, padding:"8px 10px", marginBottom:10, border:"1px solid #3b82f633" }}>
                      <div style={{ fontSize:9, color:"#475569", marginBottom:2, fontFamily:"monospace", letterSpacing:1 }}>🎯 MISSION</div>
                      <div style={{ fontSize:11, color:"#60a5fa", fontWeight:600 }}>{mSig.icone} {mSig.type} — {QUARTIERS.find(q=>q.id===mSig.qid)?.nom}</div>
                    </div>}
                    {isGest&&<div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                      {c.statut==="libre"&&<Btn onClick={()=>{const p=sigs.find(s=>s.statut==="attente");if(p)setMDispatch(p.id);else push("Aucun signalement!","warn");}} color="#3b82f6" sm>🚀 Envoyer</Btn>}
                      {c.statut==="actif"&&<Btn onClick={()=>stopCam(c.id)} color="#ef4444" sm ghost>⏹ Stop</Btn>}
                      {mSig&&c.statut==="actif"&&<Btn onClick={()=>traiter(mSig.id)} color="#22c55e" sm>✅ Terminé</Btn>}
                      {c.statut==="libre"&&<Btn onClick={()=>changStatCam(c.id,"maintenance")} color="#f59e0b" sm ghost>🔧</Btn>}
                      {(c.statut==="panne"||c.statut==="maintenance")&&<Btn onClick={()=>changStatCam(c.id,"libre")} color="#22c55e" sm>✅ Réparer</Btn>}
                    </div>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── STATS ── */}
        {tab==="stats"&&isGest&&(
          <div style={{ display:"grid", gridTemplateColumns:mobile?"1fr":"1fr 1fr", gap:12 }}>
            <div style={{ background:"#0d1526", border:"1px solid #1e2d45", borderRadius:14, padding:18 }}>
              <div style={{ color:"#475569", fontSize:10, fontFamily:"monospace", marginBottom:14, letterSpacing:2 }}>SIGNALEMENTS — 7 JOURS</div>
              <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:110 }}>
                {[22,35,29,st.total%40+10,38,52,st.attente+18].map((v,i)=>(
                  <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
                    <span style={{ color:"#4ade80", fontSize:10, fontWeight:700 }}>{v}</span>
                    <div style={{ width:"100%", height:`${(v/58)*100}%`, background:`hsl(${135-i*6},75%,${38+i*4}%)`, borderRadius:"4px 4px 0 0", transition:"height .8s ease" }}/>
                    <span style={{ color:"#475569", fontSize:10 }}>{"LMMJVSD"[i]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background:"#0d1526", border:"1px solid #1e2d45", borderRadius:14, padding:18 }}>
              <div style={{ color:"#475569", fontSize:10, fontFamily:"monospace", marginBottom:14, letterSpacing:2 }}>TYPES DE DÉCHETS</div>
              {[["Ménagers",38,"#ef4444"],["Plastique",25,"#f59e0b"],["Organique",20,"#22c55e"],["Industriel",12,"#3b82f6"],["Autres",5,"#a78bfa"]].map(([l,p,c])=>(
                <div key={l} style={{ marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}><span style={{ fontSize:12, color:"#e2e8f0" }}>{l}</span><span style={{ fontSize:12, color:c, fontWeight:700 }}>{p}%</span></div>
                  <div style={{ height:5, background:"#1e2d45", borderRadius:4 }}><div style={{ width:`${p}%`, height:"100%", background:c, borderRadius:4, transition:"width 1s ease" }}/></div>
                </div>
              ))}
            </div>
            <div style={{ background:"#0d1526", border:"1px solid #1e2d45", borderRadius:14, padding:18 }}>
              <div style={{ color:"#475569", fontSize:10, fontFamily:"monospace", marginBottom:12, letterSpacing:2 }}>PAR QUARTIER</div>
              {QUARTIERS.map((q,qi)=>{const nb=sigs.filter(s=>s.qid===q.id).length;const max=Math.max(...QUARTIERS.map(x=>sigs.filter(s=>s.qid===x.id).length),1);const col=QCOLORS[qi%QCOLORS.length];return(
                <div key={q.id} style={{ marginBottom:7 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}><span style={{ fontSize:11, color:"#94a3b8" }}>{q.nom}</span><span style={{ fontSize:11, color:col, fontWeight:700 }}>{nb}</span></div>
                  <div style={{ height:4, background:"#1e2d45", borderRadius:3 }}><div style={{ width:`${nb>0?(nb/max)*100:0}%`, height:"100%", background:col, borderRadius:3, minWidth:nb>0?3:0, transition:"width .8s ease" }}/></div>
                </div>
              );})}
            </div>
            <div style={{ background:"#0d1526", border:"1px solid #1e2d45", borderRadius:14, padding:18 }}>
              <div style={{ color:"#475569", fontSize:10, fontFamily:"monospace", marginBottom:12, letterSpacing:2 }}>PERFORMANCE FLOTTE</div>
              {cams.map(c=>(
                <div key={c.id} style={{ marginBottom:10, padding:"9px 11px", background:"#121f35", borderRadius:9, border:`1px solid ${CC[c.statut]}22` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}><span style={{ fontWeight:700, color:"#e2e8f0", fontSize:12 }}>{c.id}</span><span style={{ fontSize:11, color:"#475569" }}>{c.coll} coll.·{c.km.toFixed(1)} km</span></div>
                  <div style={{ display:"flex", gap:8 }}>
                    {[["🔋",c.bat,c.bat>50?"#22c55e":"#ef4444"],["⛽",c.carb,c.carb>30?"#f59e0b":"#ef4444"]].map(([ico,v,col])=>(
                      <div key={ico} style={{ flex:1 }}>
                        <div style={{ fontSize:9, color:"#475569", marginBottom:2 }}>{ico} {Math.round(v)}%</div>
                        <div style={{ height:3, background:"#0d1526", borderRadius:2 }}><div style={{ width:`${v}%`, height:"100%", background:col, borderRadius:2, transition:"width .8s ease" }}/></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div style={{ padding:"10px 12px", background:"#121f35", borderRadius:9, marginTop:4 }}>
                <div style={{ fontSize:10, color:"#475569", marginBottom:4 }}>📊 TOTAL FLOTTE</div>
                <div style={{ display:"flex", gap:16 }}>
                  <span style={{ color:"#4ade80", fontSize:14, fontWeight:700 }}>{cams.reduce((a,c)=>a+c.coll,0)} collectes</span>
                  <span style={{ color:"#f59e0b", fontSize:14, fontWeight:700 }}>{cams.reduce((a,c)=>a+c.km,0).toFixed(1)} km</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer style={{ borderTop:"1px solid #1e2d45", padding:"7px 16px", display:"flex", justifyContent:"space-between", background:"#0d1526", flexShrink:0 }}>
        <span style={{ fontSize:10, color:"#334155" }}>♻️ Smart Waste System · Conakry · ANSUTEN 2025</span>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:6, height:6, borderRadius:"50%", background:"#22c55e", animation:"pulse 2s infinite" }}/>
          <span style={{ fontSize:10, color:"#22c55e", fontFamily:"monospace" }}>OPÉRATIONNEL · v3.1</span>
        </div>
      </footer>

      {/* MODALS */}
      {mNewSig&&<ModalNouveauSig me={me} onSubmit={soumettre} onClose={()=>setMNewSig(false)}/>}
      {mDispatch!==null&&<ModalDispatch sigId={mDispatch} sigs={sigs} camions={cams} onDispatch={dispatcher} onClose={()=>setMDispatch(null)}/>}
      {mUsers&&<PanelUsers users={users} setUsers={setUsers} me={me} push={push} onClose={()=>setMUsers(false)}/>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// RACINE
// ════════════════════════════════════════════════════════════════
export default function App() {
  const { list, push } = useToast();
  const [users, setUsers] = useState(USERS_INIT);
  const [me, setMe] = useState(null);
  return (
    <>
      <Toasts list={list}/>
      {me
        ? <Dashboard me={me} users={users} setUsers={setUsers} onLogout={()=>{ setMe(null); push("Déconnexion réussie.","info"); }} push={push}/>
        : <AuthPage users={users} setUsers={setUsers} onLogin={u=>setMe(u)} push={push}/>
      }
    </>
  );
}
