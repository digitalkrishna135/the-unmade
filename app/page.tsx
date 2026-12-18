"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, AudioLines, Menu, Plus, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArtifactScene from "@/components/experience/ArtifactScene";

const artifacts = [
  { id: "001", name: "The Afterclock", type: "TEMPORAL OBJECT", note: "A clock that remembers what hasn't happened yet.", year: "∞ / 01" },
  { id: "002", name: "Soft Architecture", type: "IMPOSSIBLE STRUCTURE", note: "A building held up by the idea of falling.", year: "∞ / 02" },
  { id: "003", name: "The Other Mirror", type: "IDENTITY DEVICE", note: "Reflects the version of you that took the other road.", year: "∞ / 03" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const [active, setActive] = useState("threshold");
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [dreamForm, setDreamForm] = useState("ORGANIC");
  const [dreamMaterial, setDreamMaterial] = useState("OXIDE");
  const [dreamMade, setDreamMade] = useState(false);
  const [selectedArtifact, setSelectedArtifact] = useState<(typeof artifacts)[number] | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".section-pad").forEach((section) => {
        gsap.fromTo(section.children, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 78%" } });
      });
      gsap.fromTo(".hero-title-wrap", { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 1.15, delay: 0.15, ease: "power3.out" });
    });
    const move = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", move);
    const sections = ["threshold", "hall", "anatomy", "dream", "archive"];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { threshold: 0.45 });
    sections.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => { window.removeEventListener("mousemove", move); observer.disconnect(); motion.revert(); };
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <div className="cursor-orbit" style={{ transform: `translate3d(${cursor.x - 12}px, ${cursor.y - 12}px, 0)` }} />
      <header className="topbar">
        <a className="wordmark" href="#threshold">THE UNMADE<span>®</span></a>
        <div className="top-meta"><span>INDEPENDENT REALITY STUDIO</span><span>EST. OUTSIDE TIME</span></div>
        <div className="top-actions">
          <button className="sound-button" onClick={() => setSound(!sound)} aria-label="Toggle sound"><AudioLines size={15} /> {sound ? "SOUND ON" : "SOUND OFF"}</button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      {menuOpen && <nav className="menu-panel">
        <span className="eyebrow">NAVIGATE THE UNREAL</span>
        {[["threshold","THE THRESHOLD"],["hall","HALL OF ALMOSTS"],["anatomy","ANATOMY ROOM"],["dream","DREAM PRESS"],["archive","THE ARCHIVE"]].map(([id,label]) => <button key={id} onClick={() => scrollTo(id)}>{label}<ArrowUpRight size={18}/></button>)}
      </nav>}

      <section className="hero" id="threshold" ref={heroRef}>
        <div className="hero-index"><span>FIG. 000</span><span>AN EXHIBITION OF UNREALITIES</span></div>
        <div className="hero-center">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <ArtifactScene />
          <span className="floating-label label-left">OBJECT / 00—X</span>
          <span className="floating-label label-right">EXISTENCE: UNCONFIRMED</span>
          <span className="floating-label label-bottom">MOVE THROUGH THE UNKNOWN ↗</span>
        </div>
        <div className="hero-title-wrap">
          <p className="eyebrow">A MUSEUM OF THINGS THAT NEVER EXISTED</p>
          <h1>THE<br/><em>UNMADE</em><sup>®</sup></h1>
          <div className="hero-foot"><p>Somewhere between what is<br/>and what could have been.</p><button className="circle-link" onClick={() => scrollTo("hall")} aria-label="Enter the exhibition"><ArrowDownRight size={24}/></button><span>SCROLL TO DISBELIEVE</span></div>
        </div>
        <div className="side-note">NO. 001 — 999<br/>A STUDY IN ALTERNATE EXISTENCE</div>
      </section>

      <section className="manifesto section-pad">
        <span className="eyebrow">01 / A NOTE FROM THE VOID</span>
        <p>Reality is only one draft.<br/><span>We collect the others.</span></p>
        <div className="manifesto-bottom"><span>THINGS THAT ALMOST WERE.</span><span>THINGS THAT NEVER COULD BE.</span><span>THINGS THAT STILL MIGHT.</span></div>
      </section>

      <section className="hall section-pad" id="hall">
        <div className="section-heading"><div><span className="eyebrow">02 / THE COLLECTION</span><h2>Hall of <em>Almosts.</em></h2></div><span className="section-count">03 OBJECTS /  ∞ POSSIBILITIES</span></div>
        <div className="artifact-grid">{artifacts.map((item, i) => <article className={`artifact-card card-${i + 1}`} key={item.id}>
          <div className="artifact-visual"><span className="artifact-number">({item.id})</span><div className={`specimen specimen-${i + 1}`}><div className="specimen-shape" /><div className="specimen-shadow" /></div><span className="visual-caption">UNSTABLE FORM / DO NOT DEFINE</span><button className="inspect-button" aria-label={`Inspect ${item.name}`} onClick={() => setSelectedArtifact(item)}><Plus size={18}/></button></div>
          <div className="artifact-info"><div><span className="eyebrow">{item.type}</span><h3>{item.name}</h3><p>{item.note}</p></div><span className="artifact-year">{item.year}</span></div>
        </article>)}</div>
      </section>

      <section className="anatomy section-pad" id="anatomy">
        <div className="anatomy-copy"><span className="eyebrow">03 / ANATOMY ROOM</span><h2>Look closer.<br/><em>It gets stranger.</em></h2><p>Every impossible thing has a logic. It just hasn't agreed to ours.</p><button className="text-link" onClick={() => scrollTo("dream")}>ENTER THE LABORATORY <ArrowUpRight size={16}/></button></div>
        <div className="anatomy-object"><div className="anatomy-ring ring-a"/><div className="anatomy-ring ring-b"/><div className="anatomy-ring ring-c"/><div className="anatomy-prism"><span>?</span></div><span className="annotation annotation-a">01 / FORM</span><span className="annotation annotation-b">02 / MEMORY</span><span className="annotation annotation-c">03 / MATTER</span></div>
      </section>

      <section className="dream section-pad" id="dream">
        <div className="dream-top"><span className="eyebrow">04 / DREAM PRESS</span><span className="live-dot">● INTERACTIVE EXPERIMENT</span></div>
        <div className="dream-content"><h2>Make something<br/><em>that shouldn't.</em></h2><p>A small machine for the things<br/>you cannot explain.</p><div className="dream-controls">
          <label>FORM<select value={dreamForm} onChange={(event) => { setDreamForm(event.target.value); setDreamMade(false); }}><option>ORGANIC</option><option>CRYSTAL</option><option>VOID</option></select></label>
          <label>MATTER<select value={dreamMaterial} onChange={(event) => { setDreamMaterial(event.target.value); setDreamMade(false); }}><option>OXIDE</option><option>CHROME</option><option>ACID</option></select></label>
          <button className="dream-button" onClick={() => setDreamMade(true)}>GENERATE SPECIMEN <ArrowUpRight size={18}/></button>
          {dreamMade && <span className="dream-result">SPECIMEN GENERATED / {dreamForm} × {dreamMaterial}</span>}
        </div></div>
        <div className="dream-shape"><div className={`liquid-orb form-${dreamForm.toLowerCase()} matter-${dreamMaterial.toLowerCase()}`}/><div className="orb-ring orb-ring-1"/><div className="orb-ring orb-ring-2"/><span>YOUR IDEA<br/>GOES HERE</span></div>
        <span className="dream-coordinate">X: UNKNOWN / Y: UNDEFINED / Z: MAYBE</span>
      </section>

      <section className="archive section-pad" id="archive">
        <div className="archive-top"><span className="eyebrow">05 / THE ARCHIVE</span><span>DOCUMENTING THE UNDOCUMENTED SINCE NEVER</span></div>
        <h2>Not everything<br/>needs to <em>exist.</em></h2>
        <div className="archive-bottom"><p>Some things are better left<br/>beautifully unfinished.</p><a href="mailto:hello@theunmade.world">LEAVE A TRACE <ArrowUpRight size={17}/></a></div>
      </section>

      {selectedArtifact && <div className="artifact-modal" role="dialog" aria-modal="true" aria-label={selectedArtifact.name}><div className="artifact-modal-card"><button className="modal-close" onClick={() => setSelectedArtifact(null)} aria-label="Close"><X /></button><span className="eyebrow">ARCHIVE RECORD / {selectedArtifact.id}</span><h2>{selectedArtifact.name}</h2><p>{selectedArtifact.note}</p><span className="modal-stamp">EXISTENCE: UNCONFIRMED</span></div></div>}
      <footer><a className="wordmark" href="#threshold">THE UNMADE<span>®</span></a><span>AN UNREALITY BY DESIGN.</span><span>© 2026 / OUTSIDE OF TIME</span><button onClick={() => scrollTo("threshold")}>BACK TO THE BEGINNING ↑</button></footer>
      <div className="progress-rail"><span className={active === "threshold" ? "active" : ""}/><span className={active === "hall" ? "active" : ""}/><span className={active === "anatomy" ? "active" : ""}/><span className={active === "dream" ? "active" : ""}/><span className={active === "archive" ? "active" : ""}/></div>
    </main>
  );
}
