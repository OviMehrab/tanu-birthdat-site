export function FairyLightsBackdrop() {
  const strands = [8, 18, 28, 38, 50, 62, 72, 82, 92];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-[#2E2017] via-[#3F2B1D] to-[#211610]"
    >
      {/* Warm cove lighting wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,211,126,0.28),transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_65%,rgba(218,142,84,0.16),transparent_60%)]" />

      {/* Vertical fairy light curtains */}
      <div className="absolute inset-x-0 top-0 h-72 flex justify-between px-4 sm:px-14 opacity-80">
        {strands.map((pos, idx) => (
          <div
            key={pos}
            className="relative flex flex-col items-center justify-between h-full"
            style={{ width: '2px' }}
          >
            <div className="w-px h-full bg-gradient-to-b from-amber-200/35 via-amber-200/20 to-transparent" />
            {[0, 1, 2, 3].map((bulb) => (
              <span
                key={bulb}
                className="animate-twinkle absolute w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_12px_rgba(253,224,132,0.9)]"
                style={{
                  top: `${16 + bulb * 22 + (idx % 2) * 5}%`,
                  animationDelay: `${(idx * 0.35 + bulb * 0.45).toFixed(2)}s`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
