interface WatermarkOverlayProps {
  userName: string;
  userEmail: string;
}

export function WatermarkOverlay({ userName, userEmail }: WatermarkOverlayProps) {
  const date = new Date().toISOString().slice(0, 10);
  const text = `${userName}  ·  ${userEmail}  ·  AlgoQuest  ·  ${date}`;

  // Repeat the text enough times to tile the whole area
  const tiles = Array.from({ length: 24 });

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      style={{ zIndex: 10 }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-[-50%] flex flex-wrap content-start gap-x-12 gap-y-10 p-4"
        style={{ transform: "rotate(-25deg)" }}
      >
        {tiles.map((_, i) => (
          <span
            key={i}
            className="text-white/[0.18] dark:text-white/[0.22] text-[11px] font-medium tracking-wide whitespace-nowrap"
            style={{ userSelect: "none", WebkitUserSelect: "none" }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
