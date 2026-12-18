"use client";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Compass, Fingerprint, Menu, Plus, Sparkles, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArtifactScene from "@/components/experience/ArtifactScene";

const artifacts = [
 {id:"001",name:"The Afterclock",type:"TIME / MEMORY",note:"A clock that remembers what hasn't happened yet.",detail:"It doesn't count seconds. It collects moments that haven't arrived — the conversation you haven't had, the train you almost missed, the version of tomorrow that keeps trying to happen.",material:"Liquid copper · borrowed seconds",className:"afterclock"},
 {id:"002",name:"Soft Architecture",type:"SPACE / GRAVITY",note:"A building held up by the idea of falling.",detail:"A structure with no foundations. Its rooms drift around a central absence, rearranging themselves whenever someone remembers a different way home.",material:"Memory foam · impossible concrete",className:"architecture"},
 {id:"003",name:"The Other Mirror",type:"IDENTITY / REFLECTION",note:"Reflects the version of you that took the other road.",detail:"The glass stays dark until you stop looking for yourself. Then it shows a life that is not yours, but somehow remembers you.",material:"Black glass · parallel light",className:"mirror"}
];
const paths = [
 {number:"01",title:"Explore the impossible",text:"Meet objects that should not exist. Every one has a story, a logic and a secret.",icon:Compass,target:"collection"},
 {number:"02",title:"Make the unmakeable",text:"Remix strange forms and materials. Give an impossible idea a shape of its own.",icon:Sparkles,target:"dream-press"},
 {number:"03",title:"Leave something behind",text:"Add your thought to an ever-growing archive of things that almost were.",icon:Fingerprint,target:"transmission"}
];

export default function Home(){
 const [menuOpen,setMenuOpen]=useState(false);
 const [active,setActive]=useState("threshold");
 const [selectedArtifact,setSelectedArtifact]=useState<(typeof artifacts)[number]|null>(null);
 const [dreamForm,setDreamForm]=useState("LIVING");
 const [dreamMaterial,setDreamMaterial]=useState("MERCURY");
 const [dreamMood,setDreamMood]=useState(62);
 const [dreamMade,setDreamMade]=useState(false);
 const [idea,setIdea]=useState("");
 const [submitted,setSubmitted]=useState(false);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const motion=gsap.matchMedia();
  motion.add("(prefers-reduced-motion: no-preference)",()=>{
   gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el=>gsap.fromTo(el,{y:44,opacity:0},{y:0,opacity:1,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 86%"}}));
   gsap.fromTo(".hero-copy > *",{y:34,opacity:0},{y:0,opacity:1,duration:1.1,stagger:.1,delay:.15,ease:"power3.out"});
  });
  const sections=["threshold","collection","how-it-works","dream-press","transmission"];
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id)}),{threshold:.35});
  sections.forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el)});
  return()=>{observer.disconnect();motion.revert()};
 },[]);
 const go=(id:string)=>{setMenuOpen(false);document.getElementById(id)?.scrollIntoView({behavior:"smooth"})};
 return <main className="unmade">
  <div className="grain" aria-hidden="true"/>
  <header className="topbar">
   <a className="wordmark" href="#threshold">THE UNMADE<span>®</span></a>
   <div className="top-center-label"><span className="status-pulse"/> AN INTERACTIVE MUSEUM OF IMPOSSIBLE THINGS</div>
   <div className="top-actions"><span className="top-edition">EDITION 001 / 2026</span><button className="menu-button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button></div>
  </header>
  {menuOpen&&<nav className="menu-panel"><span className="eyebrow">CHOOSE YOUR WAY IN</span>{[["collection","EXPLORE OBJECTS"],["how-it-works","WHAT IS THIS PLACE?"],["dream-press","CREATE SOMETHING"],["transmission","LEAVE A TRACE"]].map(([id,label])=><button key={id} onClick={()=>go(id)}>{label}<ArrowUpRight size={18}/></button>)}</nav>}
  <section className="hero" id="threshold">
   <div className="hero-kicker"><span>WELCOME TO THE OTHER SIDE OF REALITY</span><span>SCROLL TO ENTER ↓</span></div>
   <div className="hero-stage"><div className="hero-grid-glow"/><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="hero-orbit orbit-c"/><ArtifactScene/><div className="hero-coordinate coordinate-a">SPECIMEN 001<br/>MATTER: UNSTABLE</div><div className="hero-coordinate coordinate-b">FIG. 01 — ∞<br/>NOT FOUND IN NATURE</div><div className="hero-stage-bottom"><span>DRAG YOUR CURIOSITY AROUND</span><span>01 / 05</span></div></div>
   <div className="hero-copy"><div className="hero-label"><span className="label-line"/> A MUSEUM OF THINGS THAT NEVER EXISTED</div><h1>WHAT IF<br/>THE WORLD<br/><em>WENT OTHERWISE?</em></h1><div className="hero-description-row"><p>Step inside a collection of impossible inventions, alternate realities and ideas that never made it into our world. <strong>Look closer. Play with the impossible. Make something new.</strong></p><button className="primary-cta" onClick={()=>go("collection")}>ENTER THE COLLECTION <ArrowDownRight size={18}/></button></div></div>
   <div className="hero-bottom-line"><span>NOT A STORE. NOT A GAME. A DIFFERENT KIND OF MUSEUM.</span><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span></div>
  </section>
  <div className="ticker" aria-hidden="true"><div className="ticker-track"><span>THINGS THAT ALMOST WERE</span><b>✳</b><span>THINGS THAT NEVER COULD BE</span><b>✳</b><span>THINGS THAT STILL MIGHT</span><b>✳</b><span>THINGS THAT ALMOST WERE</span><b>✳</b></div></div>
  <section className="intro-section section-pad" id="how-it-works">
   <div className="section-overline" data-reveal><span>01 / FIRST, WHAT IS THIS?</span><span>GOOD QUESTION.</span></div>
   <div className="intro-layout"><h2 data-reveal>Reality is just<br/>one version of<br/><em>the story.</em></h2><div className="intro-copy" data-reveal><span className="intro-symbol">↘</span><p>THE UNMADE is a fictional museum for ideas that escaped reality. We invent objects from alternate worlds — then let you explore how they look, what they do, and why they might exist.</p><p>Some are beautiful. Some are strange. All of them begin with one question:</p><strong>“What if this was real?”</strong></div></div>
   <div className="three-paths">{paths.map(path=>{const Icon=path.icon;return <button className="path-card" key={path.number} onClick={()=>go(path.target)} data-reveal><span className="path-number">{path.number} / YOUR NEXT MOVE</span><Icon className="path-icon" size={25}/><h3>{path.title}</h3><p>{path.text}</p><span className="path-arrow"><ArrowUpRight size={18}/></span></button>})}</div>
  </section>
  <section className="collection-section section-pad" id="collection">
   <div className="section-overline" data-reveal><span>02 / THE COLLECTION</span><span>THREE OBJECTS. INFINITE QUESTIONS.</span></div>
   <div className="collection-heading" data-reveal><h2>Welcome to the<br/><em>almost-real.</em></h2><p>These aren't products. They're fragments from worlds that never happened. Choose one to open its file.</p></div>
   <div className="collection-grid">{artifacts.map(item=><article className="collection-card" key={item.id} data-reveal><button className={"collection-art "+item.className} onClick={()=>setSelectedArtifact(item)} aria-label={"Explore "+item.name}><span className="art-index">UNMADE OBJECT / {item.id}</span><div className="art-stage"><div className="art-halo"/><div className="art-object"><i/><i/><i/></div><div className="art-orbit"/></div><span className="art-discover">INSPECT OBJECT <ArrowUpRight size={15}/></span></button><div className="collection-card-info"><div><span className="eyebrow">{item.type}</span><h3>{item.name}</h3><p>{item.note}</p></div><button className="card-open" onClick={()=>setSelectedArtifact(item)} aria-label={"Open "+item.name}><Plus size={20}/></button></div></article>)}</div>
  </section>
  <section className="manifesto-section"><div className="manifesto-art"><div className="manifesto-orbit"/><div className="manifesto-orb"/></div><div className="manifesto-copy" data-reveal><span className="eyebrow">A SMALL THOUGHT FROM THE VOID</span><p>“The things we can imagine are often more interesting than the things we can touch.”</p><span>— THE UNMADE MANIFESTO / 0001</span></div></section>
  <section className="dream-section section-pad" id="dream-press">
   <div className="section-overline" data-reveal><span>03 / THE DREAM PRESS</span><span>YOUR TURN TO MAKE SOMETHING</span></div>
   <div className="dream-layout"><div className="dream-copy" data-reveal><span className="dream-tag"><Sparkles size={14}/> EXPERIMENT 001 / INTERACTIVE</span><h2>Give the<br/>impossible<br/><em>a shape.</em></h2><p>Choose a form. Choose what it's made of. Change its energy. Watch your idea become a specimen from another reality.</p>
    <div className="dream-fields"><label>01 — FORM<select value={dreamForm} onChange={e=>{setDreamForm(e.target.value);setDreamMade(false)}}><option>LIVING</option><option>GEOMETRIC</option><option>LIQUID</option><option>VOID</option></select></label><label>02 — MATTER<select value={dreamMaterial} onChange={e=>{setDreamMaterial(e.target.value);setDreamMade(false)}}><option>MERCURY</option><option>OBSIDIAN</option><option>EMBER</option><option>ACID GLASS</option></select></label><label className="energy-control">03 — STRANGENESS <span>{dreamMood}%</span><input type="range" min="10" max="100" value={dreamMood} onChange={e=>{setDreamMood(Number(e.target.value));setDreamMade(false)}}/></label><button className="primary-cta dream-generate" onClick={()=>setDreamMade(true)}>{dreamMade?"SPECIMEN RE-MADE":"GENERATE MY SPECIMEN"} <Sparkles size={17}/></button>{dreamMade&&<p className="generated-note">SPECIMEN CREATED / {dreamForm} × {dreamMaterial} / STRANGENESS {dreamMood}%</p>}</div>
   </div><div className={"dream-preview "+(dreamMade?"is-made":"")} data-reveal><div className="preview-grid"/><div className={"preview-specimen form-"+dreamForm.toLowerCase().replace(" ","-")+" matter-"+dreamMaterial.toLowerCase().replace(" ","-")} style={{"--strange":dreamMood/100} as React.CSSProperties}><div className="preview-core"/><div className="preview-wire wire-one"/><div className="preview-wire wire-two"/><div className="preview-shard shard-one"/><div className="preview-shard shard-two"/></div><div className="preview-crosshair crosshair-a"/><div className="preview-crosshair crosshair-b"/><span className="preview-label label-top">LIVE SPECIMEN / {dreamMade?"GENERATED":"AWAITING INPUT"}</span><span className="preview-label label-bottom">X: 04.91 / Y: ∞ / Z: MAYBE</span><span className="preview-big-number">00{dreamMade?"2":"1"}</span></div></div>
  </section>
  <section className="transmission-section section-pad" id="transmission"><div className="transmission-orb"/><div className="transmission-content" data-reveal><span className="eyebrow">04 / A MESSAGE TO THE UNREAL</span><h2>Got an idea<br/>that doesn't<br/><em>belong here?</em></h2><p>Good. Tell us about it. The archive has room for one more impossible thing.</p><form onSubmit={e=>{e.preventDefault();if(idea.trim())setSubmitted(true)}}><input aria-label="Your impossible idea" placeholder="I imagined a world where..." value={idea} onChange={e=>{setIdea(e.target.value);setSubmitted(false)}} maxLength={160}/><button type="submit" aria-label="Submit your idea"><ArrowUpRight size={20}/></button></form>{submitted&&<span className="submission-note">YOUR IDEA HAS BEEN ADDED TO THIS SESSION'S IMAGINATION. ✳</span>}</div></section>
  {selectedArtifact&&<div className="artifact-modal" role="dialog" aria-modal="true" aria-label={selectedArtifact.name} onClick={()=>setSelectedArtifact(null)}><div className="artifact-modal-card" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelectedArtifact(null)} aria-label="Close"><X/></button><span className="eyebrow">UNMADE OBJECT / FILE {selectedArtifact.id}</span><div className={"modal-visual "+selectedArtifact.className}><div className="modal-visual-glow"/><ArtifactScene/><span className="modal-visual-index">FIG. {selectedArtifact.id} / MATTER IN MOTION</span><span className="modal-visual-hint">MOVE POINTER TO DISTURB THE OBJECT ↗</span></div><div className="modal-details"><span className="eyebrow">{selectedArtifact.type}</span><h2>{selectedArtifact.name}</h2><p className="modal-lead">{selectedArtifact.note}</p><p>{selectedArtifact.detail}</p><div className="modal-material"><span>COMPOSITION</span><strong>{selectedArtifact.material}</strong></div><span className="modal-stamp">EXISTENCE: UNCONFIRMED / FILE OPEN</span><button className="modal-explore-next" onClick={()=>{const current=artifacts.findIndex(item=>item.id===selectedArtifact.id);setSelectedArtifact(artifacts[(current+1)%artifacts.length])}}>INSPECT NEXT SPECIMEN ↗</button></div></div></div>}
  <footer className="site-footer"><a className="wordmark" href="#threshold">THE UNMADE<span>®</span></a><span>AN INTERACTIVE MUSEUM OF IMPOSSIBLE THINGS.</span><button onClick={()=>go("threshold")}>BACK TO THE BEGINNING ↑</button><span>© 2026 / OUTSIDE OF TIME</span></footer>
  <div className="progress-rail">{["threshold","how-it-works","collection","dream-press","transmission"].map(id=><button key={id} className={active===id?"active":""} onClick={()=>go(id)} aria-label={"Go to "+id}/>)}</div>
 </main>
}