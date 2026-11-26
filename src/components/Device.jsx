export default function Device({ src, alt, mobile = false }) {
  return <div className={mobile ? "phone-frame" : "laptop-frame"}>
    <div className="device-screen">
      <img src={src} alt={alt} loading="lazy" width={mobile ? 390 : 1440} height={mobile ? 844 : 900} />
    </div>
    {!mobile && <div className="laptop-base" aria-hidden="true" />}
  </div>;
}
