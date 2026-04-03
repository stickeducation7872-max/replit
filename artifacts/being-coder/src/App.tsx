import { useEffect, useRef, useState, useCallback } from "react";
import "./index.css";

/* ─── DATA ──────────────────────────────────── */
const COURSES = [
  { id:1,  title:"Full Stack Web Development",    desc:"HTML, CSS, JS, React, Node.js & MongoDB. Build 10+ real-world projects from scratch.",  price:1499, mrp:3999, tag:"web",    emoji:"🌐", color:["#1e3a8a","#3b82f6","#93c5fd"] },
  { id:2,  title:"Python for AI & Data Science",  desc:"NumPy, Pandas, Scikit-learn, TensorFlow. From zero to production ML models.",            price:1299, mrp:3499, tag:"ai",     emoji:"🐍", color:["#4c1d95","#7c3aed","#c4b5fd"] },
  { id:3,  title:"UI/UX Design Masterclass",      desc:"Figma, wireframes, prototyping, design systems. Create apps people love to use.",        price:999,  mrp:2999, tag:"design",  emoji:"🎨", color:["#831843","#db2777","#f9a8d4"] },
  { id:4,  title:"Machine Learning A–Z",          desc:"Regression, SVM, clustering, neural nets. Hands-on with real datasets every week.",      price:1799, mrp:4499, tag:"ai",     emoji:"🤖", color:["#064e3b","#059669","#6ee7b7"] },
  { id:5,  title:"React & Next.js Complete",      desc:"Hooks, Context, Redux, SSR, SSG. Ship production-grade React apps confidently.",         price:0,    mrp:2499, tag:"web",    emoji:"⚛️", color:["#0c4a6e","#0ea5e9","#7dd3fc"] },
  { id:6,  title:"Graphic Design Bootcamp",       desc:"Canva + Photoshop. Logos, social kits, brand identities — client-ready results.",        price:499,  mrp:1999, tag:"design",  emoji:"🖌️", color:["#78350f","#d97706","#fcd34d"] },
  { id:7,  title:"JavaScript Zero to Hero",       desc:"Closures, async/await, DOM, APIs, ES2024. No fluff — just deep, real-world JS.",         price:0,    mrp:2199, tag:"web",    emoji:"⚡", color:["#713f12","#ca8a04","#fde68a"] },
  { id:8,  title:"Deep Learning & Transformers",  desc:"CNN, RNN, LSTM, Attention. Fine-tune LLMs with TensorFlow & PyTorch. Production-ready.", price:2199, mrp:5499, tag:"ai",     emoji:"🧠", color:["#3b0764","#9333ea","#d8b4fe"] },
  { id:9,  title:"DevOps & Cloud Engineering",    desc:"Docker, K8s, CI/CD, AWS. Go from dev to infrastructure — deploy like a senior engineer.",price:1599, mrp:4199, tag:"devops",  emoji:"☁️", color:["#1e3a8a","#2563eb","#93c5fd"] },
  { id:10, title:"Ethical Hacking & Security",    desc:"Penetration testing, network security, bug bounty basics. Learn to hack ethically.",     price:1299, mrp:3299, tag:"devops",  emoji:"🔐", color:["#7f1d1d","#dc2626","#fca5a5"] },
];

const FREE = [
  { emoji:"🏗️", title:"HTML & CSS Fundamentals",     desc:"12 lessons · 4 hrs · Beginner"    },
  { emoji:"🐙", title:"Git & GitHub for Beginners",  desc:"8 lessons · 2.5 hrs · Beginner"  },
  { emoji:"🐧", title:"Linux Command Line Basics",   desc:"10 lessons · 3 hrs · Beginner"   },
  { emoji:"🐍", title:"Python Crash Course",         desc:"15 lessons · 5 hrs · Beginner"   },
  { emoji:"🗄️", title:"SQL for Beginners",           desc:"10 lessons · 3.5 hrs · Beginner" },
  { emoji:"🤖", title:"Prompt Engineering 101",      desc:"6 lessons · 2 hrs · All Levels"  },
  { emoji:"🎤", title:"Public Speaking & Soft Skills",desc:"8 lessons · 2.5 hrs · All Levels"},
  { emoji:"🎨", title:"Figma Crash Course",          desc:"12 lessons · 4 hrs · Beginner"   },
];

const NOTES = [
  { title:"Engineering Mathematics I",      cat:"btech", sem:"Sem 1", size:"4.2 MB", icon:"fa-solid fa-square-root-variable" },
  { title:"Engineering Mathematics II",     cat:"btech", sem:"Sem 2", size:"3.8 MB", icon:"fa-solid fa-square-root-variable" },
  { title:"Basic Electronics & Circuits",   cat:"ece",   sem:"Sem 2", size:"6.1 MB", icon:"fa-solid fa-plug" },
  { title:"Digital Electronics",            cat:"ece",   sem:"Sem 3", size:"5.4 MB", icon:"fa-solid fa-microchip" },
  { title:"Signals & Systems",              cat:"ece",   sem:"Sem 4", size:"7.2 MB", icon:"fa-solid fa-wave-square" },
  { title:"Communication Systems",          cat:"ece",   sem:"Sem 5", size:"5.9 MB", icon:"fa-solid fa-tower-broadcast" },
  { title:"Data Structures & Algorithms",   cat:"cse",   sem:"Sem 3", size:"8.3 MB", icon:"fa-solid fa-sitemap" },
  { title:"Operating Systems",              cat:"cse",   sem:"Sem 4", size:"6.7 MB", icon:"fa-solid fa-terminal" },
  { title:"Database Management Systems",    cat:"cse",   sem:"Sem 4", size:"5.1 MB", icon:"fa-solid fa-database" },
  { title:"Computer Networks",              cat:"cse",   sem:"Sem 5", size:"6.4 MB", icon:"fa-solid fa-network-wired" },
  { title:"Engineering Mechanics",          cat:"mech",  sem:"Sem 1", size:"4.8 MB", icon:"fa-solid fa-gear" },
  { title:"Thermodynamics",                 cat:"mech",  sem:"Sem 3", size:"5.5 MB", icon:"fa-solid fa-fire" },
  { title:"Fluid Mechanics",                cat:"civil", sem:"Sem 3", size:"5.0 MB", icon:"fa-solid fa-droplet" },
  { title:"Structural Analysis",            cat:"civil", sem:"Sem 4", size:"7.0 MB", icon:"fa-solid fa-building" },
  { title:"Soil Mechanics",                 cat:"civil", sem:"Sem 5", size:"6.3 MB", icon:"fa-solid fa-mountain" },
];

const CONTACTS = [
  { cls:"tg", icon:"fa-brands fa-telegram",  name:"Telegram",  sub:"@beingcodermain",         tag:"Fastest support",   href:"https://t.me/beingcodermain" },
  { cls:"wa", icon:"fa-brands fa-whatsapp",  name:"WhatsApp",  sub:"+91 81160 36665",        tag:"General queries",   href:"https://wa.me/918116036665" },
  { cls:"ig", icon:"fa-brands fa-instagram", name:"Instagram", sub:"@being.codera",           tag:"Updates & reels",   href:"https://www.instagram.com/being.codera" },
  { cls:"em", icon:"fa-solid fa-envelope",   name:"Email",     sub:"bhulgfhh543@gmail.com",    tag:"Formal requests",   href:"mailto:bhulgfhh543@gmail.com" },
];

const NOTIFICATIONS = [
  { name:"Priya M.", course:"Full Stack Web Dev" },
  { name:"Rahul K.", course:"Python for AI" },
  { name:"Sneha T.", course:"UI/UX Masterclass" },
  { name:"Arjun V.", course:"Machine Learning A-Z" },
  { name:"Riya P.",  course:"React & Next.js" },
];

const PHRASES = [
  "Build Real Projects.",
  "Land ₹8L+ Jobs.",
  "Master AI & ML.",
  "Ship to Production.",
  "Become a Developer.",
  "Create Startups.",
];

/* ─── Typewriter Hook ───────────────────────── */
function useTypewriter() {
  const [text, setText] = useState("");
  const state = useRef({ pIdx: 0, cIdx: 0, deleting: false });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const { pIdx, cIdx, deleting } = state.current;
      const phrase = PHRASES[pIdx];
      if (!deleting) {
        const next = cIdx + 1;
        setText(phrase.slice(0, next));
        if (next === phrase.length) {
          state.current.deleting = true;
          timer = setTimeout(tick, 2200);
        } else {
          state.current.cIdx = next;
          timer = setTimeout(tick, 72);
        }
      } else {
        const next = cIdx - 1;
        setText(phrase.slice(0, next));
        if (next === 0) {
          state.current.deleting = false;
          state.current.cIdx = 0;
          state.current.pIdx = (pIdx + 1) % PHRASES.length;
          timer = setTimeout(tick, 350);
        } else {
          state.current.cIdx = next;
          timer = setTimeout(tick, 40);
        }
      }
    }
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);

  return text;
}

/* ─── Mesh Canvas ───────────────────────────── */
function MeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0;
    let animId: number;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const hues = ["79,142,247", "34,211,238", "167,139,250", "52,211,153"];
    const nodes = Array.from({ length: 80 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - .5) * .4,
      vy: (Math.random() - .5) * .4,
      r: Math.random() * 2 + .5,
      a: Math.random() * .5 + .1,
      c: hues[Math.floor(Math.random() * hues.length)],
    }));

    const CONN_DIST = 130;
    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < CONN_DIST) {
            const alpha = (1 - dist / CONN_DIST) * 0.12;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(79,142,247,${alpha})`;
            ctx.lineWidth = .7;
            ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.c},${n.a})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${n.c},.6)`;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      animId = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} id="meshCanvas" />;
}

/* ─── Cursor Glow ───────────────────────────── */
function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const glow = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const dot = dotRef.current;
    const glowEl = glowRef.current;
    if (!dot || !glowEl) return;

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
    };
    const onLeave = () => { glowEl.style.opacity = "0"; dot.style.opacity = "0"; };
    const onEnter = () => { glowEl.style.opacity = "1"; dot.style.opacity = "1"; };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    let animId: number;
    const animate = () => {
      glow.current.x += (mouse.current.x - glow.current.x) * 0.1;
      glow.current.y += (mouse.current.y - glow.current.y) * 0.1;
      glowEl.style.left = glow.current.x + "px";
      glowEl.style.top = glow.current.y + "px";
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div className="cursor-glow" ref={glowRef} />
      <div className="cursor-dot" ref={dotRef} />
    </>
  );
}

/* ─── Reveal Observer ───────────────────────── */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });

    const els = document.querySelectorAll(".reveal-up, .reveal-right");
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ─── Navbar ─────────────────────────────────── */
function Navbar({ onSection }: { onSection: (id: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = ["home","courses","free-courses","notes","enroll","contact"];
      const sy = window.scrollY + 80;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (sy >= el.offsetTop && sy < el.offsetTop + el.offsetHeight) {
          setActive(id);
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id:"home", label:"Home" },
    { id:"courses", label:"Courses" },
    { id:"free-courses", label:"Free" },
    { id:"notes", label:"Notes" },
    { id:"enroll", label:"Enroll" },
    { id:"contact", label:"Contact" },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior:"smooth" });
    setMenuOpen(false);
    setActive(id);
    onSection(id);
  };

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
      <div className="nav-inner">
        <a href="#home" className="nav-logo" onClick={e => { e.preventDefault(); scrollTo("home"); }}>
          <div className="logo-glass"><i className="fa-solid fa-code" /></div>
          <span>Being<strong>Coder</strong></span>
        </a>
        <ul className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">
          {links.map(l => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={`nav-link${active === l.id ? " active" : ""}`}
                onClick={e => { e.preventDefault(); scrollTo(l.id); }}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button
            className={`hamburger${menuOpen ? " open" : ""}`}
            id="hamburger"
            onClick={() => setMenuOpen(v => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ─── Hero ───────────────────────────────────── */
function Hero({ onEnroll }: { onEnroll: (id: number) => void }) {
  const typeText = useTypewriter();
  const [notifIdx, setNotifIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setNotifIdx(i => (i + 1) % NOTIFICATIONS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior:"smooth" });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <div className="hero-pill glass-pill reveal-up" style={{"--d":"0s"} as React.CSSProperties}>
          <span className="pill-dot" />
          India's #1 Coding Platform · 15K+ Students
        </div>
        <h1 className="hero-h1 reveal-up" style={{"--d":".1s"} as React.CSSProperties}>
          Master Skills That<br/>
          <span className="gradient-text">{typeText}</span>
        </h1>
        <p className="hero-para reveal-up" style={{"--d":".2s"} as React.CSSProperties}>
          Learn real-world coding, development & high-income skills. Hands-on projects. Expert mentors. Zero fluff.
        </p>
        <div className="hero-btns reveal-up" style={{"--d":".3s"} as React.CSSProperties}>
          <a href="#courses" className="btn-glass-primary" onClick={e => { e.preventDefault(); scrollTo("courses"); }}>
            <i className="fa-solid fa-rocket" /> Explore Courses
          </a>
          <a href="#free-courses" className="btn-glass-ghost" onClick={e => { e.preventDefault(); scrollTo("free-courses"); }}>
            <i className="fa-solid fa-play-circle" /> Start Free
          </a>
        </div>
        <div className="hero-stats reveal-up" style={{"--d":".4s"} as React.CSSProperties}>
          <div className="hstat-glass">
            <div className="hstat-num">15K<span>+</span></div>
            <div className="hstat-lbl">Students</div>
          </div>
          <div className="hstat-sep" />
          <div className="hstat-glass">
            <div className="hstat-num">250<span>+</span></div>
            <div className="hstat-lbl">Courses</div>
          </div>
          <div className="hstat-sep" />
          <div className="hstat-glass">
            <div className="hstat-num">4.9<span>★</span></div>
            <div className="hstat-lbl">Rating</div>
          </div>
          <div className="hstat-sep" />
          <div className="hstat-glass">
            <div className="hstat-num">100<span>%</span></div>
            <div className="hstat-lbl">Certified</div>
          </div>
        </div>
      </div>

      <div className="hero-right reveal-right" style={{"--d":".2s"} as React.CSSProperties}>
        <div className="hero-glass-card">
          <div className="hcard-glow" />
          <div className="hcard-header">
            <div className="hcard-avatar"><i className="fa-solid fa-terminal" /></div>
            <div>
              <div className="hcard-title">Full Stack Dev</div>
              <div className="hcard-sub">Live Batch · 48 Hrs</div>
            </div>
            <div className="hcard-badge">LIVE</div>
          </div>
          <div className="hcard-code">
            <span className="code-line"><span className="kw">const</span> <span className="var">skill</span> = <span className="str">"fullstack"</span>;</span>
            <span className="code-line"><span className="kw">const</span> <span className="var">salary</span> = <span className="num">₹8L+</span>;</span>
            <span className="code-line"><span className="fn">beingCoder</span>(<span className="var">skill</span>) <span className="cm">// ✓</span></span>
          </div>
          <div className="hcard-progress">
            <div className="prog-label"><span>Course Progress</span><span>72%</span></div>
            <div className="prog-bar"><div className="prog-fill" style={{width:"72%"}} /></div>
          </div>
          <div className="hcard-students">
            <div className="student-avatars">
              <div className="s-av" style={{background:"linear-gradient(135deg,#667eea,#764ba2)"}}>R</div>
              <div className="s-av" style={{background:"linear-gradient(135deg,#f093fb,#f5576c)"}}>A</div>
              <div className="s-av" style={{background:"linear-gradient(135deg,#4facfe,#00f2fe)"}}>K</div>
              <div className="s-av" style={{background:"linear-gradient(135deg,#43e97b,#38f9d7)"}}>S</div>
            </div>
            <span>+1.2K enrolled this week</span>
          </div>
        </div>

        <div className="float-orb orb-python"><i className="fa-brands fa-python" /><span>Python</span></div>
        <div className="float-orb orb-react"><i className="fa-brands fa-react" /><span>React</span></div>
        <div className="float-orb orb-js"><i className="fa-brands fa-js" /><span>JS</span></div>
        <div className="float-orb orb-db"><i className="fa-solid fa-database" /><span>SQL</span></div>
        <div className="float-orb orb-node"><i className="fa-brands fa-node-js" /><span>Node</span></div>

        <div className="hero-notif">
          <div className="notif-icon"><i className="fa-solid fa-bolt" /></div>
          <div>
            <div className="notif-title">{NOTIFICATIONS[notifIdx].name} just enrolled</div>
            <div className="notif-sub">{NOTIFICATIONS[notifIdx].course}</div>
          </div>
        </div>
      </div>

      <div className="scroll-hint">
        <div className="scroll-icon" />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}

/* ─── Courses ─────────────────────────────────── */
function Courses({ onEnroll }: { onEnroll: (id: number) => void }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = COURSES.filter(c => {
    const matchF = filter === "all" || (filter === "free" && c.price === 0) || (filter === "paid" && c.price > 0) || c.tag === filter;
    const q = search.toLowerCase();
    const matchS = c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q);
    return matchF && matchS;
  });

  const chips = [
    { key:"all", label:"All" }, { key:"free", label:"Free" }, { key:"paid", label:"Premium" },
    { key:"web", label:"Web Dev" }, { key:"ai", label:"AI / ML" }, { key:"design", label:"Design" }, { key:"devops", label:"DevOps" },
  ];

  return (
    <section id="courses" className="section">
      <div className="section-divider" />
      <div className="container">
        <div className="sec-head reveal-up">
          <div className="sec-chip glass-chip"><i className="fa-solid fa-layer-group" /> Premium Courses</div>
          <h2 className="sec-title">Build Skills. <span className="gradient-text">Earn More.</span></h2>
          <p className="sec-sub">Industry-aligned courses built by engineers who have been in the trenches</p>
        </div>
        <div className="ctrl-bar reveal-up">
          <div className="glass-search">
            <i className="fa-solid fa-magnifying-glass" />
            <input type="text" placeholder="Search courses, skills, topics…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="chips-row">
            {chips.map(c => (
              <button key={c.key} className={`chip${filter === c.key ? " active" : ""}`} onClick={() => setFilter(c.key)}>{c.label}</button>
            ))}
          </div>
        </div>
        <div className="courses-grid" id="coursesGrid">
          {filtered.length === 0 ? (
            <p style={{gridColumn:"1/-1",textAlign:"center",color:"rgba(248,250,255,.3)",padding:"3rem",fontSize:".9rem"}}>
              No courses match your search. Try a different keyword.
            </p>
          ) : filtered.map((c, i) => {
            const free = c.price === 0;
            const off = Math.round((1 - c.price / c.mrp) * 100);
            const [c1, c2, c3] = c.color;
            return (
              <div key={c.id} className="ccard reveal-up" style={{"--d":`${i * 0.06}s`} as React.CSSProperties}>
                <div className="ccard-thumb">
                  <div className="ccard-thumb-bg" style={{background:`linear-gradient(135deg,${c1}88,${c2}55,${c3}33)`}} />
                  <div className="ccard-thumb-emoji">{c.emoji}</div>
                </div>
                <div className="ccard-body">
                  <div className="ccard-meta">
                    <span className="ctag">{c.tag}</span>
                    {!free && <span className="coff-badge">{off}% OFF</span>}
                  </div>
                  <h3 className="ccard-title">{c.title}</h3>
                  <p className="ccard-desc">{c.desc}</p>
                  <div className="ccard-info">
                    <span><i className="fa-solid fa-clock" style={{color:c2}} /> {c.price === 0 ? "4–60" : Math.round(c.price / 30)} hrs</span>
                    <span><i className="fa-solid fa-users" style={{color:c3}} /> {(Math.floor(Math.random() * 40 + 10) / 10).toFixed(1)}K enrolled</span>
                  </div>
                </div>
                <div className="ccard-foot">
                  <div>
                    {free
                      ? <span className="price-free">FREE</span>
                      : <><span className="price-paid">₹{c.price.toLocaleString("en-IN")}</span><span className="price-strike">₹{c.mrp.toLocaleString("en-IN")}</span></>
                    }
                  </div>
                  {free
                    ? <a href="#free-courses" className="btn-watch"><i className="fa-solid fa-play" /> Watch</a>
                    : <button className="btn-enroll" onClick={() => onEnroll(c.id)}><i className="fa-solid fa-bolt" /> Enroll Now</button>
                  }
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Free Courses ──────────────────────────── */
function FreeCourses() {
  return (
    <section id="free-courses" className="section">
      <div className="section-divider" />
      <div className="container">
        <div className="sec-head reveal-up">
          <div className="sec-chip glass-chip green-chip"><i className="fa-solid fa-gift" /> 100% Free · No Card Needed</div>
          <h2 className="sec-title">Start Learning <span className="gradient-text-green">Today</span></h2>
          <p className="sec-sub">Zero cost. Zero barrier. Just open and learn.</p>
        </div>
        <div className="free-grid" id="freeGrid">
          {FREE.map((c, i) => (
            <div key={i} className="free-item reveal-up" style={{"--d":`${i * 0.05}s`} as React.CSSProperties}>
              <div className="free-icon-glass">{c.emoji}</div>
              <div className="free-info">
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
              <div className="free-actions">
                <a href="#" className="btn-watch btn-sm" style={{padding:".38rem .8rem",fontSize:".75rem"}}><i className="fa-solid fa-play" /> Watch</a>
                <a href="#" className="btn-dl" download title="Download"><i className="fa-solid fa-download" /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Tutorial Modal ─────────────────────────── */
function TutorialModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [onClose]);

  const steps = [
    { icon:"fa-brands fa-telegram", color:"var(--tg)",  num:"1", title:"Join Telegram Channel", desc:'Click "Join on Telegram" and join @beingcodermain using the button or QR code below.' },
    { icon:"fa-solid fa-paper-plane", color:"var(--blue-bright)", num:"2", title:'Send "ENROLL" Message', desc:'In the Telegram chat, type and send the word ENROLL to get your course access activated.' },
    { icon:"fa-solid fa-folder-open", color:"var(--cyan)", num:"3", title:"Access Your Videos", desc:"Once approved, you'll find all video lectures pinned in the channel. Tap any to watch instantly." },
    { icon:"fa-solid fa-download", color:"var(--green)", num:"4", title:"Download Notes & PDFs", desc:"All PDFs from the University Notes section are freely downloadable — no login required." },
  ];

  return (
    <div className="modal-bg open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="glass-modal tutorial-modal" style={{maxWidth:"520px"}}>
        <button className="modal-x" onClick={onClose}><i className="fa-solid fa-xmark" /></button>
        <div className="tutorial-header">
          <div className="tutorial-icon"><i className="fa-solid fa-circle-play" /></div>
          <h3 className="em-title" style={{marginBottom:".3rem"}}>How to Access Videos</h3>
          <p className="em-sub">Follow these simple steps to unlock all course content</p>
        </div>
        <div className="tutorial-steps">
          {steps.map((s, i) => (
            <div key={i} className="tutorial-step">
              <div className="tutorial-step-icon" style={{background:`linear-gradient(135deg,${s.color}33,${s.color}11)`,border:`1px solid ${s.color}44`,color:s.color}}>
                <i className={s.icon} />
              </div>
              <div className="tutorial-step-body">
                <div className="tutorial-step-title"><span className="tutorial-step-num">{s.num}</span>{s.title}</div>
                <div className="tutorial-step-desc">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{marginTop:"1.5rem",display:"flex",flexDirection:"column",gap:".7rem"}}>
          <a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer" className="btn-tg-primary" style={{width:"100%",justifyContent:"center",display:"flex"}}>
            <i className="fa-brands fa-telegram" /> Join @beingcodermain
          </a>
          <div style={{textAlign:"center"}}>
            <a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer" style={{display:"inline-block"}}>
              <img src="/tg-qr.jpeg" alt="Telegram QR" style={{width:"120px",borderRadius:"12px",border:"1px solid rgba(255,255,255,.12)"}} />
            </a>
            <div style={{fontSize:".72rem",color:"var(--t3)",marginTop:".4rem"}}>Scan QR to open Telegram</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Notes ─────────────────────────────────── */
function Notes() {
  const [cat, setCat] = useState("all");
  const [showTutorial, setShowTutorial] = useState(false);
  const filtered = cat === "all" ? NOTES : NOTES.filter(n => n.cat === cat);
  const tabs = [
    { key:"all", label:"All" }, { key:"btech", label:"B.Tech" }, { key:"ece", label:"ECE" },
    { key:"cse", label:"CSE" }, { key:"mech", label:"Mechanical" }, { key:"civil", label:"Civil" },
  ];
  return (
    <section id="notes" className="section">
      <div className="section-divider" />
      {showTutorial && <TutorialModal onClose={() => setShowTutorial(false)} />}
      <div className="container">
        <div className="sec-head reveal-up">
          <div className="sec-chip glass-chip blue-chip"><i className="fa-solid fa-graduation-cap" /> Academia</div>
          <h2 className="sec-title">University <span className="gradient-text-cyan">Notes</span></h2>
          <p className="sec-sub">Exam-ready PDFs curated & verified for engineering students</p>
        </div>
        <div className="tutorial-banner reveal-up" onClick={() => setShowTutorial(true)}>
          <div className="tutorial-banner-left">
            <div className="tutorial-banner-icon"><i className="fa-solid fa-circle-play" /></div>
            <div>
              <div className="tutorial-banner-title">How to Access Videos & Notes?</div>
              <div className="tutorial-banner-sub">Watch our quick guide — learn how to unlock all course content in 3 simple steps</div>
            </div>
          </div>
          <div className="tutorial-banner-btn"><i className="fa-solid fa-play" /> Watch Tutorial</div>
        </div>
        <div className="notes-tabs reveal-up">
          {tabs.map(t => (
            <button key={t.key} className={`ntab${cat === t.key ? " active" : ""}`} onClick={() => setCat(t.key)}>{t.label}</button>
          ))}
        </div>
        <div className="notes-grid" id="notesGrid">
          {filtered.map((n, i) => (
            <div key={i} className="note-card reveal-up" style={{"--d":`${i * 0.05}s`} as React.CSSProperties}>
              <div className="note-head">
                <div className="note-icon-glass"><i className={n.icon} /></div>
                <div>
                  <div className="note-title">{n.title}</div>
                  <div className="note-sem">{n.sem}</div>
                </div>
              </div>
              <div className="note-foot">
                <span className="note-badge">{n.cat.toUpperCase()}</span>
                <span className="note-size"><i className="fa-solid fa-file-pdf" /> {n.size}</span>
              </div>
              <a href="#" className="btn-pdf" download><i className="fa-solid fa-download" /> Download PDF</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Enroll ─────────────────────────────────── */
function Enroll() {
  return (
    <section id="enroll" className="section">
      <div className="section-divider" />
      <div className="container">
        <div className="enroll-glass reveal-up">
          <div className="enroll-glow-1" />
          <div className="enroll-glow-2" />
          <div className="enroll-inner">
            <div className="enroll-icon-wrap">
              <div className="enroll-icon"><i className="fa-brands fa-telegram" /></div>
            </div>
            <div className="enroll-text">
              <div className="sec-chip glass-chip" style={{marginBottom:"1rem"}}><i className="fa-solid fa-bolt" /> Instant Access</div>
              <h2 className="sec-title" style={{marginBottom:".75rem"}}>
                Enroll Now via <span className="gradient-text-tg">Telegram</span>
              </h2>
              <p className="enroll-sub">Get instant access to your course through our Telegram community. No complicated checkout. Direct support from our team.</p>
              <div className="trust-pills">
                <span className="trust-pill"><i className="fa-solid fa-bolt" /> Instant Access</span>
                <span className="trust-pill"><i className="fa-solid fa-headset" /> Direct Support</span>
                <span className="trust-pill"><i className="fa-solid fa-users" /> Trusted by 1000+ Students</span>
              </div>
              <div className="enroll-btns-qr-row">
                <div>
                  <div className="enroll-btns">
                    <a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer" className="btn-tg-primary">
                      <i className="fa-brands fa-telegram" /> Join on Telegram
                    </a>
                    <a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer" className="btn-tg-handle">@beingcodermain</a>
                  </div>
                  <div className="enroll-note">
                    <i className="fa-solid fa-circle-info" />
                    After joining, message <strong>"ENROLL"</strong> to get your course access instantly.
                  </div>
                </div>
                <a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer" className="enroll-qr-card">
                  <img src="/tg-qr.jpeg" alt="Telegram QR Code @beingcodermain" className="enroll-qr-img" />
                  <div className="enroll-qr-label">
                    <i className="fa-solid fa-qrcode" /> Scan to Join
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ─────────────────────────────────── */
function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-divider" />
      <div className="container">
        <div className="sec-head reveal-up">
          <div className="sec-chip glass-chip"><i className="fa-solid fa-headset" /> Get In Touch</div>
          <h2 className="sec-title">We Reply <span className="gradient-text">Instantly</span></h2>
          <p className="sec-sub">Reach us on any platform — usually within minutes</p>
        </div>
        <div className="contact-grid" id="contactGrid">
          {CONTACTS.map(c => (
            <a key={c.name} href={c.href} target="_blank" rel="noreferrer" className={`ccontact ${c.cls}`}>
              <div className="cicon-glass"><i className={c.icon} /></div>
              <div className="cinfo">
                <h3>{c.name}</h3>
                <p>{c.sub}</p>
                <span className="ctag-lbl">{c.tag}</span>
              </div>
              <i className="fa-solid fa-arrow-right carrow" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────── */
function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior:"smooth" });
  };
  return (
    <footer className="footer glass-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-glass sm"><i className="fa-solid fa-code" /></div>
              <span>Being<strong>Coder</strong></span>
            </div>
            <p>Empowering India's next generation of tech talent through accessible, project-driven education.</p>
            <div className="f-socials">
              <a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer" className="fsoc"><i className="fa-brands fa-telegram" /></a>
              <a href="https://wa.me/918116036665" target="_blank" rel="noreferrer" className="fsoc"><i className="fa-brands fa-whatsapp" /></a>
              <a href="https://www.instagram.com/being.codera" target="_blank" rel="noreferrer" className="fsoc"><i className="fa-brands fa-instagram" /></a>
              <a href="https://youtube.com/@beingcoder" target="_blank" rel="noreferrer" className="fsoc"><i className="fa-brands fa-youtube" /></a>
              <a href="https://github.com/beingcoder" target="_blank" rel="noreferrer" className="fsoc"><i className="fa-brands fa-github" /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><a href="#courses" onClick={e => { e.preventDefault(); scrollTo("courses"); }}>All Courses</a></li>
              <li><a href="#free-courses" onClick={e => { e.preventDefault(); scrollTo("free-courses"); }}>Free Courses</a></li>
              <li><a href="#notes" onClick={e => { e.preventDefault(); scrollTo("notes"); }}>University Notes</a></li>
              <li><a href="#enroll" onClick={e => { e.preventDefault(); scrollTo("enroll"); }}>Enroll via Telegram</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="#courses" onClick={e => { e.preventDefault(); scrollTo("courses"); }}>Web Development</a></li>
              <li><a href="#courses" onClick={e => { e.preventDefault(); scrollTo("courses"); }}>AI & Machine Learning</a></li>
              <li><a href="#courses" onClick={e => { e.preventDefault(); scrollTo("courses"); }}>UI/UX Design</a></li>
              <li><a href="#courses" onClick={e => { e.preventDefault(); scrollTo("courses"); }}>DevOps & Cloud</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#contact" onClick={e => { e.preventDefault(); scrollTo("contact"); }}>Contact Us</a></li>
              <li><a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer">Telegram Support</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Refund Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 <strong>Being Coder</strong>. All rights reserved.</p>
          <p>Made with <i className="fa-solid fa-heart" style={{color:"#f43f5e"}} /> in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  );
}

/* ─── Enroll Modal ──────────────────────────── */
function EnrollModal({ courseId, onClose }: { courseId: number | null; onClose: () => void }) {
  const course = COURSES.find(c => c.id === courseId);
  useEffect(() => {
    if (courseId !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [courseId]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className={`modal-bg${courseId !== null ? " open" : ""}`} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="glass-modal enroll-modal">
        <button className="modal-x" onClick={onClose}><i className="fa-solid fa-xmark" /></button>
        <div className="em-glow" />
        <div className="em-icon"><i className="fa-brands fa-telegram" /></div>
        <h3 className="em-title">Enroll in <span>{course ? `"${course.title}"` : "this Course"}</span></h3>
        <p className="em-sub">Get instant access through Telegram — no payment hassle, direct support.</p>
        <div className="em-steps">
          <div className="em-step"><div className="em-step-num">1</div><div>Click "Join on Telegram" below</div></div>
          <div className="em-step"><div className="em-step-num">2</div><div>Message <strong>"ENROLL"</strong> in the chat</div></div>
          <div className="em-step"><div className="em-step-num">3</div><div>Get instant course access</div></div>
        </div>
        <a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer" className="btn-tg-primary" style={{width:"100%",justifyContent:"center",display:"flex"}}>
          <i className="fa-brands fa-telegram" /> Join on Telegram
        </a>
        <a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer" className="em-handle">@beingcodermain</a>
        <div className="em-trust">
          <span><i className="fa-solid fa-bolt" /> Instant Access</span>
          <span><i className="fa-solid fa-headset" /> Direct Support</span>
          <span><i className="fa-solid fa-users" /> 1000+ Students</span>
        </div>
      </div>
    </div>
  );
}

/* ─── App ─────────────────────────────────────── */
export default function App() {
  const [enrollCourseId, setEnrollCourseId] = useState<number | null>(null);
  useReveal();

  const handleEnroll = useCallback((id: number) => setEnrollCourseId(id), []);
  const handleCloseEnroll = useCallback(() => setEnrollCourseId(null), []);

  return (
    <>
      {/* Animated Background */}
      <div className="bg-system" aria-hidden="true">
        <MeshCanvas />
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
        <div className="blob blob-5" />
        <div className="noise-overlay" />
      </div>

      <CursorGlow />

      <Navbar onSection={() => {}} />

      <main>
        <Hero onEnroll={handleEnroll} />
        <Courses onEnroll={handleEnroll} />
        <FreeCourses />
        <Notes />
        <Enroll />
        <Contact />
      </main>

      <Footer />

      {/* Floating Telegram Button */}
      <a href="https://t.me/beingcodermain" target="_blank" rel="noreferrer" className="float-tg-btn" title="Chat on Telegram">
        <i className="fa-brands fa-telegram" />
        <span className="float-tg-pulse" />
      </a>

      <EnrollModal courseId={enrollCourseId} onClose={handleCloseEnroll} />
    </>
  );
}
