export function ArmorHudBackdrop() {
  // Zero-JS pure CSS static atmospheric layer — zero scroll repaint overhead
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="nano-hex-bg absolute inset-0 opacity-65" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 45% at 50% 42%, rgba(200,220,232,0.045) 0%, transparent 70%), radial-gradient(50% 40% at 85% 88%, rgba(16,185,129,0.065) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
