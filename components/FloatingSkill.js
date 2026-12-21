import Image from "next/image";

export default function FloatingSkill({ label, icon, angle, delay, delayOut = 0 }) {
  return (
    <li
      className="skill-orbit"
      style={{
        "--angle": `${angle}deg`,
        "--d": `${delay}ms`,
        "--d-out": `${delayOut}ms`,
      }}
    >
      <div className="skill-position">
        <div className="skill-counter-spin">
          <div className="skill-chip">
            <Image src={icon} width={16} height={16} alt="" />
            <span>{label}</span>
          </div>
        </div>
      </div>
    </li>
  );
}
