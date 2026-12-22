import "@/components/devices/devices.css";

function IosStatusBar({ time }) {
  return (
    <div className="dv-sb dv-sb-ios" aria-hidden="true">
      <span className="dv-sb-side">
        <span className="dv-sb-time">{time}</span>
      </span>
      <span className="dv-sb-side">
        <i className="dv-ic dv-ic-ios-signal dv-ico-signal" />
        <i className="dv-ic dv-ic-ios-wifi dv-ico-wifi" />
        <i className="dv-ic dv-ic-ios-battery dv-ico-battery" />
      </span>
    </div>
  );
}

function AndroidStatusBar({ time }) {
  return (
    <div className="dv-sb dv-sb-android" aria-hidden="true">
      <span className="dv-sb-time">{time}</span>
      <span className="dv-sb-icons">
        <i className="dv-ic dv-ic-and-wifi dv-ico-awifi" />
        <i className="dv-ic dv-ic-and-signal dv-ico-asignal" />
        <i className="dv-ic dv-ic-and-battery dv-ico-abattery" />
        <span className="dv-sb-pct">82%</span>
      </span>
    </div>
  );
}

export function IPhone({ children, overlay = null, time = "9:41", light = false, bare = false, className = "", style }) {
  return (
    <div className={`dv ${className}`} data-os="ios" style={style}>
      <span className="dv-key dv-key-l dv-k1" />
      <span className="dv-key dv-key-l dv-k2" />
      <span className="dv-key dv-key-l dv-k3" />
      <span className="dv-key dv-key-r dv-k4" />
      <span className="dv-key dv-key-r dv-k5" />
      <div className="dv-body">
        <div className="dv-screen" data-light={light || undefined}>
          {children}
          {!bare && <IosStatusBar time={time} />}
          {overlay}
          {!bare && <span className="dv-home" />}
        </div>
        <span className="dv-island" />
      </div>
    </div>
  );
}

export function Pixel({ children, overlay = null, time = "12:30", bare = false, className = "", style }) {
  return (
    <div className={`dv ${className}`} data-os="android" style={style}>
      <span className="dv-key dv-key-r dv-k1" />
      <span className="dv-key dv-key-r dv-k2" />
      <div className="dv-body">
        <div className="dv-screen">
          {children}
          {!bare && <AndroidStatusBar time={time} />}
          {overlay}
          {!bare && <span className="dv-home" />}
        </div>
        <span className="dv-hole" />
      </div>
    </div>
  );
}
