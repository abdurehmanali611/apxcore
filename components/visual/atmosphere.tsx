export function Atmosphere() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="mesh-grid absolute inset-0 opacity-50" />
      <div className="orb orb-blue" />
      <div className="orb orb-amber" />
      <div className="orb orb-cyan" />
      <div className="orb orb-violet" />
    </div>
  );
}
