interface BorderBeamProps {
  className?: string;
}

export function BorderBeam({ className = '' }: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
      style={{
        padding: '1px',
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }}
    >
      <div className="border-beam-spinner absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_275deg,rgba(153,27,27,0.65)_308deg,rgba(226,175,86,0.9)_334deg,rgba(255,247,230,0.95)_352deg,transparent_360deg)]" />
    </div>
  );
}
