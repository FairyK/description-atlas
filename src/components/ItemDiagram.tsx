function CornStructureDiagram() {
  const rows = Array.from({ length: 12 }, (_, index) => 105 + index * 17);
  const columns = [143, 160, 177];

  return (
    <svg viewBox="0 0 320 360" width="100%" role="img" aria-label="玉米结构示意图">
      <title>玉米结构示意图</title>
      <rect x="150" y="300" width="20" height="50" rx="6" fill="#7fae6b" stroke="#3b6d11" strokeWidth="1" />
      <path d="M160 305 C110 280 70 210 80 110 C105 170 140 250 160 305 Z" fill="#8fbf78" stroke="#3b6d11" strokeWidth="1" />
      <path d="M160 305 C190 280 230 210 220 110 C195 170 160 250 160 305 Z" fill="#8fbf78" stroke="#3b6d11" strokeWidth="1" />
      <rect x="125" y="90" width="70" height="215" rx="35" fill="#f2c84b" stroke="#b8860b" strokeWidth="1" />
      {rows.map((y) => (
        <line key={`r${y}`} x1="127" y1={y} x2="193" y2={y} stroke="#c8961e" strokeWidth="1" />
      ))}
      {columns.map((x) => (
        <line key={`c${x}`} x1={x} y1="95" x2={x} y2="300" stroke="#c8961e" strokeWidth="1" />
      ))}
      <path d="M160 92 C150 60 130 45 112 38" fill="none" stroke="#d9822b" strokeWidth="2" />
      <path d="M160 92 C168 55 190 40 210 34" fill="none" stroke="#d9822b" strokeWidth="2" />
      <path d="M160 92 C158 60 155 40 150 24" fill="none" stroke="#d9822b" strokeWidth="2" />
    </svg>
  );
}

function CornGrowthDiagram() {
  const xs = [60, 190, 320, 450, 580];
  const heights = [0, 40, 90, 140, 170];

  return (
    <svg viewBox="0 0 640 220" width="100%" role="img" aria-label="玉米生长过程示意图">
      <title>玉米生长过程示意图</title>
      {xs.map((x, index) => {
        const height = heights[index];
        const top = 188 - height;
        return (
          <g key={x}>
            <ellipse cx={x} cy={190} rx={38} ry={12} fill="#8a6a4a" />
            {index === 0 && (
              <ellipse cx={x} cy={182} rx={10} ry={7} fill="#f2c84b" stroke="#b8860b" strokeWidth="1" />
            )}
            {index > 0 && (
              <>
                <line x1={x} y1={188} x2={x} y2={top} stroke="#3b6d11" strokeWidth="3" />
                <path
                  d={`M${x} ${188 - height * 0.5} C${x - 25} ${180 - height * 0.5} ${x - 30} ${170 - height * 0.5} ${x - 34} ${160 - height * 0.5}`}
                  fill="none"
                  stroke="#3b6d11"
                  strokeWidth="2"
                />
                <path
                  d={`M${x} ${188 - height * 0.7} C${x + 25} ${178 - height * 0.7} ${x + 30} ${168 - height * 0.7} ${x + 34} ${158 - height * 0.7}`}
                  fill="none"
                  stroke="#3b6d11"
                  strokeWidth="2"
                />
                {index >= 3 && (
                  <path
                    d={`M${x} ${top} L${x - 9} ${top - 10} M${x} ${top} L${x + 9} ${top - 10}`}
                    fill="none"
                    stroke="#d9822b"
                    strokeWidth="2"
                  />
                )}
                {index === 4 && (
                  <ellipse cx={x + 11} cy={150} rx={9} ry={18} fill="#f2c84b" stroke="#b8860b" strokeWidth="1" />
                )}
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function ItemDiagram({ itemId, fallback }: { itemId: string; fallback: string }) {
  if (itemId === 'corn') {
    return (
      <div className="diagram">
        <CornStructureDiagram />
        <CornGrowthDiagram />
      </div>
    );
  }

  return (
    <div
      style={{
        background: 'var(--primary-soft)',
        border: '0.5px solid var(--line)',
        borderRadius: 'var(--radius)',
        minHeight: 160,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--primary)',
        padding: 12,
        textAlign: 'center'
      }}
    >
      {fallback}
    </div>
  );
}
