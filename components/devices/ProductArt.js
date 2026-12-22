import "@/components/devices/devices.css";

export default function ProductArt({ index = 0, className = "" }) {
  return <span className={`dv-art dv-art-${index % 4} ${className}`} aria-hidden="true" />;
}
