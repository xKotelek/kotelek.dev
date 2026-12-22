import Image from "next/image";
import { PROJECTS, asset } from "@/lib/projects";

const WORD = "xKotelek".split("");

const BUILD_ID = process.env.NEXT_PUBLIC_BUILD_ID || "dev";

export const MEMOJI = asset("/memoji.png");

const ASSETS = [
  ...new Set(
    PROJECTS.flatMap((p) => [p.icon, ...p.shots.map((s) => s.src), ...(p.phones ?? []).map((s) => s.src), ...(p.androidShots ?? []).map((s) => s.src)]).filter(Boolean)
  ),
];

export const INTRO_SCRIPT = `(function(){var d=document.documentElement,K="xk-build",B=${JSON.stringify(BUILD_ID)};try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{if(localStorage.getItem(K)===B)return}catch(e){}d.setAttribute("data-intro","play");var A=${JSON.stringify(ASSETS)},total=A.length+2,got=0,t0=Date.now(),fin=false,started=false;var p=function(v){d.style.setProperty("--intro-p",String(v))};var end=function(){if(fin)return;fin=true;p(100);try{localStorage.setItem(K,B)}catch(e){}var wait=Math.max(0,1000-(Date.now()-t0))+380;setTimeout(function(){d.setAttribute("data-intro","out");document.dispatchEvent(new Event("xk:intro"));setTimeout(function(){d.removeAttribute("data-intro");d.style.removeProperty("--intro-p")},1800)},wait)};var tick=function(){got++;p(Math.min(99,Math.round(got/total*100)));if(got>=total)end()};var load=function(){if(started)return;started=true;A.forEach(function(s){var i=new Image();i.onload=function(){(i.decode?i.decode():Promise.resolve()).then(tick,tick)};i.onerror=tick;i.src=s})};document.addEventListener("xk:ready",load,{once:true});addEventListener("load",function(){setTimeout(load,1500)});document.addEventListener("DOMContentLoaded",function(){var m=document.querySelector(".intro-mark img");if(!m||m.complete){tick();return}m.addEventListener("load",tick,{once:true});m.addEventListener("error",tick,{once:true})});(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(tick,tick);setTimeout(end,7000)}catch(e){d.removeAttribute("data-intro")}})();`;

export default function IntroLoader() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-inner">
        <div className="intro-mark">
          <Image src={MEMOJI} alt="" width={64} height={64} priority />
        </div>
        <div className="intro-word">
          {WORD.map((letter, i) => (
            <span key={i} style={{ "--i": i }}>
              {letter}
            </span>
          ))}
        </div>
        <div className="intro-bar">
          <span />
        </div>
        <div className="intro-meta">
          <span>Frontend &amp; Backend</span>
          <span className="intro-count" />
        </div>
      </div>
    </div>
  );
}
