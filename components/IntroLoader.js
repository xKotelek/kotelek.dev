import Image from "next/image";

const WORD = "xKotelek".split("");

export const INTRO_SCRIPT = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.setAttribute("data-intro","play");var done=function(){d.removeAttribute("data-intro")};document.addEventListener("animationend",function h(e){if(e.animationName==="intro-out"){document.removeEventListener("animationend",h);setTimeout(done,1000)}});setTimeout(done,9000)}catch(e){}})();`;

export default function IntroLoader() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-inner">
        <div className="intro-mark">
          <Image src="/memoji.png" alt="" width={128} height={128} priority />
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
