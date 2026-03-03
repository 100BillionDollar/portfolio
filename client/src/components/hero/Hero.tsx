import { useEffect, useRef, useState } from "react";

const ROLES = ["Full Stack Developer", "React Specialist", "Next.js Engineer", "TypeScript Expert"];
const STACK = [
  { name: "React", color: "#61dafb" },
  { name: "Next.js", color: "#ffffff" },
  { name: "Node.js", color: "#86efac" },
  { name: "TypeScript", color: "#60a5fa" },
];

function useTypewriter(words) {
  const [state, setState] = useState({ display: "", wordIdx: 0, charIdx: 0, deleting: false });
  useEffect(() => {
    const { wordIdx, charIdx, deleting } = state;
    const word = words[wordIdx % words.length];
    let delay = deleting ? 38 : 80;
    if (!deleting && charIdx === word.length) delay = 1800;
    if (deleting && charIdx === 0) delay = 400;
    const t = setTimeout(() => {
      if (!deleting && charIdx < word.length)
        setState(s => ({ ...s, charIdx: s.charIdx + 1, display: word.slice(0, s.charIdx + 1) }));
      else if (!deleting && charIdx === word.length)
        setState(s => ({ ...s, deleting: true }));
      else if (deleting && charIdx > 0)
        setState(s => ({ ...s, charIdx: s.charIdx - 1, display: word.slice(0, s.charIdx - 1) }));
      else
        setState(s => ({ ...s, deleting: false, wordIdx: (s.wordIdx + 1) % words.length, charIdx: 0, display: "" }));
    }, delay);
    return () => clearTimeout(t);
  }, [state, words]);
  return state.display;
}

function NeuralWeb() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
    resize();
    window.addEventListener("resize", resize);
    const nodes = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.4,
    }));
    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    window.addEventListener("mousemove", onMove);
    function draw() {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        const dx = n.x - mouse.current.x, dy = n.y - mouse.current.y;
        const d = Math.sqrt(dx*dx+dy*dy);
        if (d < 120) { n.x += (dx/d)*1.5; n.y += (dy/d)*1.5; }
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i+1; j < nodes.length; j++) {
          const dx = nodes[i].x-nodes[j].x, dy = nodes[i].y-nodes[j].y;
          const dist = Math.sqrt(dx*dx+dy*dy);
          if (dist < 115) {
            const a = (1-dist/115)*0.18;
            const g = ctx.createLinearGradient(nodes[i].x,nodes[i].y,nodes[j].x,nodes[j].y);
            g.addColorStop(0,`rgba(6,182,212,${a})`);
            g.addColorStop(1,`rgba(168,85,247,${a})`);
            ctx.beginPath(); ctx.moveTo(nodes[i].x,nodes[i].y); ctx.lineTo(nodes[j].x,nodes[j].y);
            ctx.strokeStyle = g; ctx.lineWidth = 0.7; ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        const g = ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r*4);
        g.addColorStop(0,"rgba(6,182,212,0.9)"); g.addColorStop(1,"rgba(6,182,212,0)");
        ctx.beginPath(); ctx.arc(n.x,n.y,n.r*4,0,Math.PI*2); ctx.fillStyle=g; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,Math.PI*2); ctx.fillStyle="rgba(6,182,212,0.85)"; ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize",resize); window.removeEventListener("mousemove",onMove); };
  }, []);
  return <canvas ref={canvasRef} className="objectFit:cover" style={{ position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none" }} />;
}

function DiamondGrid() {
  return (
    <svg style={{ position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.06,pointerEvents:"none" }}>
      <defs>
        <pattern id="dia" x="0" y="0" width="52" height="52" patternUnits="userSpaceOnUse">
          <path d="M26 3 L49 26 L26 49 L3 26 Z" fill="none" stroke="url(#dg2)" strokeWidth="0.7"/>
          <circle cx="26" cy="26" r="1.2" fill="rgba(6,182,212,0.5)"/>
        </pattern>
        <linearGradient id="dg2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4"/><stop offset="100%" stopColor="#a855f7"/>
        </linearGradient>
        <radialGradient id="gvignette" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="white" stopOpacity="1"/>
          <stop offset="70%" stopColor="white" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="white" stopOpacity="0"/>
        </radialGradient>
        <mask id="gvm"><rect width="100%" height="100%" fill="url(#gvignette)"/></mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#dia)" mask="url(#gvm)"/>
    </svg>
  );
}

function GlitchName({ text }) {
  const [g, setG] = useState(false);
  useEffect(() => {
    const id = setInterval(() => { setG(true); setTimeout(() => setG(false), 180); }, 4500);
    return () => clearInterval(id);
  }, []);
  const base = {
    fontSize:"clamp(42px,8.5vw,90px)", fontWeight:900, lineHeight:1.02,
    letterSpacing:"-0.03em", fontFamily:"'Outfit',sans-serif",
    background:"linear-gradient(130deg,#ffffff 0%,#e2e8f0 30%,#06b6d4 60%,#a855f7 100%)",
    WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",
    margin:0,
  };
  return (
    <div style={{ position:"relative",display:"inline-block" }}>
      <h1 style={base}>{text}</h1>
      {g && <>
        <h1 style={{...base,position:"absolute",top:-2,left:3,background:"linear-gradient(130deg,#06b6d4,#06b6d4)",opacity:0.55,clipPath:"polygon(0 25%,100% 25%,100% 45%,0 45%)"}}>{text}</h1>
        <h1 style={{...base,position:"absolute",top:2,left:-3,background:"linear-gradient(130deg,#a855f7,#a855f7)",opacity:0.45,clipPath:"polygon(0 58%,100% 58%,100% 72%,0 72%)"}}>{text}</h1>
      </>}
    </div>
  );
}

export default function HritikBanner() {
  const role = useTypewriter(ROLES);
  const [hovered, setHovered] = useState(null);

  return (
    <>
    <div style={{
      fontFamily:"'Outfit',sans-serif",
      minHeight:"100%",
      background:"#030712",
      zIndex:-1,
      
      display:"flex",alignItems:"center",justifyContent:"center",
      position:"fixed",overflow:"hidden",top:"0",left:'0',width:'100%'
    }} className="">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

        @keyframes aurora1 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(4%,3%) scale(1.07)} 66%{transform:translate(-3%,5%) scale(0.96)} }
        @keyframes aurora2 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(-5%,-4%) scale(1.06)} 66%{transform:translate(3%,-2%) scale(1.09)} }
        @keyframes aurora3 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-3%,5%)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeDown { from{opacity:0;transform:translateY(-18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scaleIn { from{opacity:0;transform:scale(0.75)} to{opacity:1;transform:scale(1)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes rotR { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes rotL { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
        @keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-9px)} }
        @keyframes shimmerTxt { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes dotPulse { 0%,100%{transform:scale(1);opacity:0.9} 50%{transform:scale(1.9);opacity:0.25} }
        @keyframes lineGrow { from{transform:scaleX(0)} to{transform:scaleX(1)} }
        @keyframes scrollDot { 0%,100%{transform:translateY(0);opacity:1} 60%{transform:translateY(14px);opacity:0.2} }

        .a1{animation:scaleIn 0.65s cubic-bezier(0.34,1.56,0.64,1) forwards;opacity:0;animation-delay:0.1s}
        .a2{animation:fadeDown 0.6s ease forwards;opacity:0;animation-delay:0.25s}
        .a3{animation:fadeUp 0.7s ease forwards;opacity:0;animation-delay:0.4s}
        .a4{animation:fadeUp 0.7s ease forwards;opacity:0;animation-delay:0.55s}
        .a5{animation:fadeUp 0.7s ease forwards;opacity:0;animation-delay:0.7s}
        .a6{animation:fadeUp 0.7s ease forwards;opacity:0;animation-delay:0.85s}
        .a7{animation:fadeUp 0.7s ease forwards;opacity:0;animation-delay:1.05s}
        .a8{animation:fadeUp 0.7s ease forwards;opacity:0;animation-delay:1.25s}

        .ring-r{animation:rotR 9s linear infinite}
        .ring-l{animation:rotL 13s linear infinite}
        .floater{animation:floatY 5s ease-in-out infinite}
        .blink-cur{animation:blink 1s step-end infinite}
        .shimmer{
          background:linear-gradient(90deg,#94a3b8 0%,#fff 20%,#06b6d4 45%,#fff 70%,#94a3b8 100%);
          background-size:200% auto;
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
          animation:shimmerTxt 3.5s linear infinite;animation-delay:1.5s;
        }
        .cta-primary{
          padding:13px 34px;border-radius:10px;font-size:14px;font-weight:700;
          letter-spacing:0.04em;cursor:pointer;border:none;font-family:'Outfit',sans-serif;
          background:linear-gradient(135deg,#0891b2,#7c3aed);color:#fff;
          box-shadow:0 0 28px rgba(8,145,178,0.38),inset 0 1px 0 rgba(255,255,255,0.15);
          transition:all 0.2s ease;
        }
        .cta-primary:hover{transform:translateY(-3px);box-shadow:0 10px 42px rgba(8,145,178,0.55),inset 0 1px 0 rgba(255,255,255,0.15);}
        .cta-secondary{
          padding:13px 34px;border-radius:10px;font-size:14px;font-weight:700;
          letter-spacing:0.04em;cursor:pointer;font-family:'Outfit',sans-serif;
          background:transparent;color:rgba(255,255,255,0.7);border:1px solid rgba(255,255,255,0.1);
          transition:all 0.2s ease;
        }
        .cta-secondary:hover{color:#fff;border-color:rgba(6,182,212,0.45);background:rgba(6,182,212,0.07);transform:translateY(-3px);}
      `}</style>

      {/* Aurora blobs */}
      <div style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"}}>
        <div style={{position:"absolute",top:"-25%",left:"-15%",width:"65vw",height:"65vw",maxWidth:850,maxHeight:850,borderRadius:"50%",background:"radial-gradient(ellipse,rgba(6,182,212,0.14) 0%,rgba(6,182,212,0.03) 45%,transparent 70%)",filter:"blur(50px)",animation:"aurora1 13s ease-in-out infinite"}}/>
        <div style={{position:"absolute",bottom:"-20%",right:"-12%",width:"55vw",height:"55vw",maxWidth:750,maxHeight:750,borderRadius:"50%",background:"radial-gradient(ellipse,rgba(168,85,247,0.13) 0%,rgba(168,85,247,0.03) 45%,transparent 70%)",filter:"blur(60px)",animation:"aurora2 16s ease-in-out infinite"}}/>
        <div style={{position:"absolute",top:"25%",right:"8%",width:"35vw",height:"35vw",maxWidth:460,borderRadius:"50%",background:"radial-gradient(ellipse,rgba(20,184,166,0.09) 0%,transparent 70%)",filter:"blur(55px)",animation:"aurora3 19s ease-in-out infinite"}}/>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 70% 50% at 50% -5%,rgba(6,182,212,0.07) 0%,transparent 60%)"}}/>
      </div>

      {/* Patterns */}
      <DiamondGrid />
      <NeuralWeb />

      {/* Noise grain */}
      <div style={{position:"absolute",inset:0,pointerEvents:"none",opacity:0.022,backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,backgroundSize:"180px 180px"}}/>
</div>
      {/* Main content */}
      <div  className="!pt-[100px]" style={{position:"relative",zIndex:10,width:"100%",padding:"0 24px",textAlign:"center"}}>

        {/* Available pill */}
        <div className="a2" style={{marginBottom:30,display:"flex",justifyContent:"center"}}>
          <div style={{
            display:"inline-flex",alignItems:"center",gap:8,
            padding:"5px 16px 5px 10px",borderRadius:100,
            background:"rgba(6,182,212,0.07)",border:"1px solid rgba(6,182,212,0.22)",
            fontSize:11.5,fontWeight:500,color:"rgba(6,182,212,0.92)",letterSpacing:"0.07em",textTransform:"uppercase",
          }}>
            <span style={{width:7,height:7,borderRadius:"50%",background:"#06b6d4",boxShadow:"0 0 8px #06b6d4",display:"inline-block",animation:"dotPulse 2s ease-in-out infinite"}}/>
            Available for work
          </div>
        </div>

        {/* Avatar */}
        <div className="a1" style={{marginBottom:34,display:"flex",justifyContent:"center"}}>
          <div className="floater" style={{position:"relative",width:116,height:116}}>
            {/* outer dashed orbit */}
            <svg className="ring-r" style={{position:"absolute",inset:-22,width:"calc(100% + 44px)",height:"calc(100% + 44px)"}}>
              <circle cx="50%" cy="50%" r="46%" fill="none" stroke="url(#rg1)" strokeWidth="1" strokeDasharray="6 5" opacity="0.7"/>
              <defs>
                <linearGradient id="rg1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4"/><stop offset="100%" stopColor="#a855f7"/>
                </linearGradient>
              </defs>
            </svg>
            {/* inner orbit */}
            <svg className="ring-l" style={{position:"absolute",inset:-8,width:"calc(100% + 16px)",height:"calc(100% + 16px)"}}>
              <circle cx="50%" cy="50%" r="46%" fill="none" stroke="rgba(168,85,247,0.22)" strokeWidth="1" strokeDasharray="3 9"/>
            </svg>
            {/* Avatar */}
            <div style={{
              width:116,height:116,borderRadius:"50%",
              background:"linear-gradient(145deg,#0e7490 0%,#1e1b4b 55%,#6d28d9 100%)",
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:34,fontWeight:900,color:"#fff",
              boxShadow:"0 0 0 1px rgba(6,182,212,0.35),0 0 42px rgba(6,182,212,0.22),0 0 90px rgba(168,85,247,0.12)",
              position:"relative",zIndex:2,letterSpacing:"-0.02em",
              fontFamily:"'Outfit',sans-serif",
            }}>
              HK
            </div>
            {/* accent dots */}
            {[{t:-3,r:-3,c:"#06b6d4"},{b:-3,l:-3,c:"#a855f7"},{t:-3,l:18,c:"rgba(168,85,247,0.6)"},{b:-3,r:18,c:"rgba(6,182,212,0.55)"}].map((s,i)=>(
              <div key={i} style={{position:"absolute",width:5,height:5,borderRadius:"50%",background:s.c,boxShadow:`0 0 8px ${s.c}`,top:s.t,bottom:s.b,left:s.l,right:s.r}}/>
            ))}
          </div>
        </div>

        {/* Greeting */}
        <div className="a2" style={{fontSize:12.5,letterSpacing:"0.28em",textTransform:"uppercase",color:"rgba(148,163,184,0.65)",marginBottom:14,fontWeight:500}}>
          Hello World 👋 — I'm
        </div>

        {/* Glitch Name */}
        <div className="a3" style={{marginBottom:18}}>
          <GlitchName text="Hritik Kumar" />
        </div>

        {/* Ornamental divider */}
        <div className="a4" style={{marginBottom:18,display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
          <div style={{height:1,width:64,background:"linear-gradient(90deg,transparent,rgba(6,182,212,0.4))",transformOrigin:"right",animation:"lineGrow 0.9s ease forwards",animationDelay:"0.65s",transform:"scaleX(0)"}}/>
          <svg width="18" height="18" viewBox="0 0 18 18" style={{flexShrink:0}}>
            <path d="M9 1 L17 9 L9 17 L1 9 Z" fill="none" stroke="rgba(6,182,212,0.7)" strokeWidth="1.2"/>
            <circle cx="9" cy="9" r="2.5" fill="#06b6d4" opacity="0.9"/>
          </svg>
          <div style={{height:1,width:64,background:"linear-gradient(90deg,rgba(168,85,247,0.4),transparent)",transformOrigin:"left",animation:"lineGrow 0.9s ease forwards",animationDelay:"0.65s",transform:"scaleX(0)"}}/>
        </div>

        {/* Typewriter */}
        <div className="a4" style={{marginBottom:34,minHeight:38}}>
          <span className="shimmer" style={{fontSize:"clamp(15px,3vw,21px)",fontWeight:600,letterSpacing:"0.01em"}}>
            {role}
          </span>
          <span className="blink-cur" style={{color:"#06b6d4",fontWeight:300,fontSize:"clamp(15px,3vw,21px)",marginLeft:1}}>|</span>
        </div>

        {/* Stack badges */}
        <div className="a5" style={{display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center",marginBottom:44}}>
          {STACK.map(tech => (
            <div
              key={tech.name}
              onMouseEnter={() => setHovered(tech.name)}
              onMouseLeave={() => setHovered(null)}
              style={{
                padding:"8px 20px",borderRadius:8,fontSize:13,fontWeight:600,
                letterSpacing:"0.04em",cursor:"default",transition:"all 0.2s ease",
                color: hovered===tech.name ? tech.color : "rgba(255,255,255,0.6)",
                background: hovered===tech.name ? `${tech.color}10` : "rgba(255,255,255,0.04)",
                border: `1px solid ${hovered===tech.name ? `${tech.color}45` : "rgba(255,255,255,0.08)"}`,
                boxShadow: hovered===tech.name ? `0 0 22px ${tech.color}1a` : "none",
                transform: hovered===tech.name ? "translateY(-2px) scale(1.04)" : "none",
              }}
            >
              {tech.name}
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="a6" style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",marginBottom:52}}>
          <button className="cta-primary">View My Work →</button>
          <button className="cta-secondary">Contact Me</button>
        </div>

        {/* Scroll indicator */}
        <div className="a7" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,color:"rgba(255,255,255,0.2)",fontSize:11,letterSpacing:"0.22em",textTransform:"uppercase"}}>
          <div style={{width:24,height:38,borderRadius:12,border:"1px solid rgba(255,255,255,0.1)",display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"5px 0"}}>
            <div style={{width:4,height:8,borderRadius:2,background:"linear-gradient(to bottom,#06b6d4,#a855f7)",animation:"scrollDot 2s ease-in-out infinite"}}/>
          </div>
          Scroll
        </div>
      </div>
    </>
  );
}