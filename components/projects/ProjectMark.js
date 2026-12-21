import Image from "next/image";

export default function ProjectMark({ project, size = 40, className = "" }) {
  const style = { width: size, height: size, borderRadius: Math.round(size * 0.3) };

  if (project.icon) {
    return (
      <span className={`project-mark ${className}`} style={style} aria-hidden="true">
        <Image
          src={project.icon}
          alt=""
          width={size * 2}
          height={size * 2}
          className="size-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`project-mark project-monogram ${className}`}
      style={{ ...style, fontSize: Math.round(size * 0.42) }}
      aria-hidden="true"
    >
      {project.monogram}
    </span>
  );
}
