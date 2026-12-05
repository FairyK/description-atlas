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

function RainbowDiagram() {
  const sun = { x: 44, y: 40 };
  const arc = { x: 192, y: 186 };
  const drop = { x: 160, y: 278, r: 48 };

  // 外红内紫：半径从大到小，颜色从红到紫
  const bandColors = ['#e4572e', '#f08a24', '#f2c84b', '#7fae6b', '#4fa3d9', '#4a6fc0', '#8b5fbf'];

  const sunRays = [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      deg,
      x1: sun.x + Math.cos(rad) * 18,
      y1: sun.y + Math.sin(rad) * 18,
      x2: sun.x + Math.cos(rad) * 24,
      y2: sun.y + Math.sin(rad) * 24
    };
  });

  // 从太阳射向空中水滴的平行光线
  const beams = [
    { x1: 68, y1: 48, x2: 107, y2: 76 },
    { x1: 62, y1: 58, x2: 101, y2: 86 },
    { x1: 56, y1: 68, x2: 95, y2: 96 }
  ];

  const airDrops = [
    { x: 124, y: 94, r: 4.5 },
    { x: 106, y: 120, r: 4 },
    { x: 146, y: 108, r: 3.5 }
  ];

  // 放大水滴里的光路：入射点 → 内壁反射点 → 出射点 → 出射光线
  const lightPaths = [
    {
      color: '#e4572e',
      marker: 'url(#rb-arrow-red)',
      inner: '135,237 204.6,259.4 171.5,324.2',
      x1: 171.5,
      y1: 324.2,
      x2: 148.8,
      y2: 349.5
    },
    {
      color: '#f2c84b',
      marker: 'url(#rb-arrow-yellow)',
      inner: '135,237 204.8,261 168.5,325.2',
      x1: 168.5,
      y1: 325.2,
      x2: 142.8,
      y2: 347.5
    },
    {
      color: '#8b5fbf',
      marker: 'url(#rb-arrow-violet)',
      inner: '135,237 205,262.5 165.5,325.9',
      x1: 165.5,
      y1: 325.9,
      x2: 137.3,
      y2: 344.9
    }
  ];

  return (
    <svg viewBox="0 0 320 360" width="100%" role="img" aria-label="彩虹成因示意图">
      <title>彩虹成因示意图</title>
      <defs>
        <marker id="rb-arrow-sun" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#d9822b" />
        </marker>
        <marker id="rb-arrow-red" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#e4572e" />
        </marker>
        <marker id="rb-arrow-yellow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#f2c84b" />
        </marker>
        <marker id="rb-arrow-violet" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#8b5fbf" />
        </marker>
        <marker id="rb-arrow-gaze" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#6b665c" />
        </marker>
      </defs>

      {/* 上半部分：太阳、阳光、空中的水滴、彩虹弧、观察者 */}
      <g>
        <line x1="14" y1="186" x2="306" y2="186" stroke="#3b6d11" strokeWidth="1" />

        <g>
          <circle cx={sun.x} cy={sun.y} r="14" fill="#f2c84b" stroke="#b8860b" strokeWidth="1" />
          {sunRays.map((ray) => (
            <line
              key={ray.deg}
              x1={ray.x1}
              y1={ray.y1}
              x2={ray.x2}
              y2={ray.y2}
              stroke="#b8860b"
              strokeWidth="1"
            />
          ))}
          {beams.map((beam) => (
            <line
              key={`${beam.x1}-${beam.y1}`}
              x1={beam.x1}
              y1={beam.y1}
              x2={beam.x2}
              y2={beam.y2}
              stroke="#d9822b"
              strokeWidth="1"
              markerEnd="url(#rb-arrow-sun)"
            />
          ))}
          <line x1="37" y1="56" x2="30" y2="76" stroke="#6b665c" strokeWidth="1" />
          <text x="14" y="88" fontSize="11" fill="#6b665c">阳光</text>
        </g>

        <g>
          {airDrops.map((item) => (
            <circle
              key={`${item.x}-${item.y}`}
              cx={item.x}
              cy={item.y}
              r={item.r}
              fill="#dcecf7"
              stroke="#3b6d11"
              strokeWidth="1"
            />
          ))}
          <line x1="124" y1="89" x2="124" y2="73" stroke="#6b665c" strokeWidth="1" />
          <text x="124" y="68" fontSize="11" fill="#6b665c" textAnchor="middle">水滴</text>
        </g>

        <g>
          {bandColors.map((color, index) => {
            const radius = 70 - index * 5;
            return (
              <path
                key={color}
                d={`M${arc.x - radius} ${arc.y} A${radius} ${radius} 0 0 1 ${arc.x + radius} ${arc.y}`}
                fill="none"
                stroke={color}
                strokeWidth="5"
              />
            );
          })}
          <line x1="192" y1="113" x2="192" y2="93" stroke="#6b665c" strokeWidth="1" />
          <text x="192" y="87" fontSize="11" fill="#6b665c" textAnchor="middle">红色外圈</text>
          <line x1="243" y1="135" x2="266" y2="124" stroke="#6b665c" strokeWidth="1" />
          <text x="270" y="127" fontSize="11" fill="#6b665c">弧线</text>
          <line x1="192" y1="149" x2="192" y2="158" stroke="#6b665c" strokeWidth="1" />
          <text x="192" y="170" fontSize="11" fill="#6b665c" textAnchor="middle">色带</text>
        </g>

        <g>
          <circle cx="64" cy="148" r="8" fill="#f3e3c3" stroke="#b8860b" strokeWidth="1" />
          <circle cx="68.5" cy="147" r="1.2" fill="#6b665c" />
          <rect x="58" y="157" width="12" height="19" rx="5" fill="#8fbf78" stroke="#3b6d11" strokeWidth="1" />
          <path d="M61 176 L58 186 M67 176 L70 186 M70 163 L80 159" fill="none" stroke="#3b6d11" strokeWidth="1" />
          <line
            x1="73"
            y1="146"
            x2="126"
            y2="150"
            stroke="#6b665c"
            strokeWidth="1"
            strokeDasharray="3 3"
            markerEnd="url(#rb-arrow-gaze)"
          />
          <line x1="64" y1="189" x2="64" y2="196" stroke="#6b665c" strokeWidth="1" />
          <text x="64" y="207" fontSize="11" fill="#6b665c" textAnchor="middle">观察者</text>
        </g>
      </g>

      <line x1="14" y1="214" x2="306" y2="214" stroke="#b8860b" strokeWidth="1" strokeDasharray="4 4" />

      {/* 下半部分：单颗水滴里的光路 */}
      <g>
        <circle cx={drop.x} cy={drop.y} r={drop.r} fill="#dcecf7" stroke="#3b6d11" strokeWidth="1" />
        <line x1="52" y1="237" x2="135" y2="237" stroke="#d9822b" strokeWidth="1" markerEnd="url(#rb-arrow-sun)" />
        {lightPaths.map((path) => (
          <g key={path.color}>
            <polyline points={path.inner} fill="none" stroke={path.color} strokeWidth="1" />
            <line
              x1={path.x1}
              y1={path.y1}
              x2={path.x2}
              y2={path.y2}
              stroke={path.color}
              strokeWidth="1"
              markerEnd={path.marker}
            />
          </g>
        ))}
        <line x1="75" y1="239" x2="75" y2="262" stroke="#6b665c" strokeWidth="1" />
        <text x="75" y="274" fontSize="11" fill="#6b665c" textAnchor="middle">阳光</text>
        <line x1="197" y1="245" x2="214" y2="229" stroke="#6b665c" strokeWidth="1" />
        <text x="218" y="232" fontSize="11" fill="#6b665c">水滴</text>
        <line x1="133" y1="348" x2="118" y2="340" stroke="#6b665c" strokeWidth="1" />
        <text x="114" y="342" fontSize="11" fill="#6b665c" textAnchor="end">色带</text>
      </g>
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

function JeansDiagram() {
  const beltLoops = [117, 138, 182, 203];
  const rivets = [
    { x: 130, y: 60 },
    { x: 107.5, y: 93 },
    { x: 190, y: 60 },
    { x: 212.5, y: 93 }
  ];
  const stitch = { fill: 'none', stroke: '#d9822b', strokeWidth: 1, strokeDasharray: '3 2' } as const;
  const outline = { stroke: '#2c3e5a', strokeWidth: 1 } as const;

  return (
    <svg viewBox="0 0 320 360" width="100%" role="img" aria-label="牛仔裤结构示意图">
      <title>牛仔裤结构示意图</title>

      {/* 裤身与裤腿 */}
      <g>
        <path
          d="M110 58 L210 58 L214 100 L214 328 L166 328 L166 176 Q166 152 160 150 Q154 152 154 176 L154 328 L106 328 L106 100 Z"
          fill="#4a6fa5"
          {...outline}
        />
      </g>

      {/* 裤腿与侧缝的缝线 */}
      <g {...stitch}>
        <line x1="110" y1="100" x2="110" y2="314" />
        <line x1="210" y1="100" x2="210" y2="314" />
        <line x1="150" y1="180" x2="150" y2="314" />
        <line x1="170" y1="180" x2="170" y2="314" />
      </g>

      {/* 腰头 */}
      <g>
        <rect x="110" y="40" width="100" height="18" fill="#3d5a80" {...outline} />
        <line x1="113" y1="44" x2="207" y2="44" {...stitch} />
        <line x1="113" y1="54" x2="207" y2="54" {...stitch} />
      </g>

      {/* 皮带袢 */}
      <g>
        {beltLoops.map((x) => (
          <rect key={x} x={x - 3} y="37" width="6" height="24" fill="#4a6fa5" {...outline} />
        ))}
      </g>

      {/* 门襟与纽扣 */}
      <g>
        <line x1="160" y1="58" x2="160" y2="150" {...outline} />
        <path d="M153 62 L153 116 Q153 130 159 133" {...stitch} />
        <circle cx="160" cy="49" r="3.5" fill="#b8860b" {...outline} />
      </g>

      {/* 前袋 */}
      <g>
        <path d="M110 58 L130 58 Q129 84 107.5 93 Z" fill="#3d5a80" {...outline} />
        <path d="M210 58 L190 58 Q191 84 212.5 93 Z" fill="#3d5a80" {...outline} />
        <path d="M133 61 Q132 86 112 95" {...stitch} />
        <path d="M187 61 Q188 86 208 95" {...stitch} />
      </g>

      {/* 铆钉 */}
      <g fill="#b8860b">
        {rivets.map((rivet) => (
          <circle key={`${rivet.x}-${rivet.y}`} cx={rivet.x} cy={rivet.y} r="2.2" />
        ))}
      </g>

      {/* 裤脚 */}
      <g>
        <rect x="106" y="314" width="48" height="14" fill="#3d5a80" {...outline} />
        <rect x="166" y="314" width="48" height="14" fill="#3d5a80" {...outline} />
        <line x1="108" y1="318" x2="152" y2="318" {...stitch} />
        <line x1="168" y1="318" x2="212" y2="318" {...stitch} />
      </g>

      {/* 标注 */}
      <g fontSize="12" fill="#6b665c">
        <g>
          <line x1="210" y1="49" x2="236" y2="49" stroke="#b8860b" strokeWidth="1" />
          <text x="240" y="53">腰头</text>
        </g>
        <g>
          <line x1="114" y1="49" x2="92" y2="49" stroke="#b8860b" strokeWidth="1" />
          <text x="88" y="53" textAnchor="end">皮带袢</text>
        </g>
        <g>
          <line x1="166" y1="104" x2="236" y2="104" stroke="#b8860b" strokeWidth="1" />
          <text x="240" y="108">门襟</text>
        </g>
        <g>
          <line x1="112" y1="88" x2="92" y2="88" stroke="#b8860b" strokeWidth="1" />
          <text x="88" y="92" textAnchor="end">前袋</text>
        </g>
        <g>
          <line x1="214" y1="220" x2="236" y2="220" stroke="#b8860b" strokeWidth="1" />
          <text x="240" y="224">裤腿</text>
        </g>
        <g>
          <line x1="106" y1="321" x2="92" y2="321" stroke="#b8860b" strokeWidth="1" />
          <text x="88" y="325" textAnchor="end">裤脚</text>
        </g>
      </g>
    </svg>
  );
}

const beeHair: Array<[number, number, number, number]> = [
  [96.2, 157.6, 98.4, 152],
  [101.8, 160.7, 105.4, 155.9],
  [126.2, 151, 125.3, 145.2],
  [134, 150, 134, 144],
  [141.8, 151, 143.3, 145.2],
  [149, 154, 151.5, 149.1],
  [155.2, 158.8, 159.1, 154.9],
  [160, 165, 164.3, 162.5],
  [180.8, 160.4, 178.8, 153.7],
  [197.6, 157.5, 197.2, 150.5],
  [216.2, 158.3, 217.2, 151.4],
  [234.2, 162.7, 236.5, 156.1],
  [249.6, 170, 253.4, 164.1],
  [255.7, 174.6, 260.3, 169.4]
];

const beeStripes: Array<[number, number]> = [
  [178, 9],
  [198, 9],
  [218, 9],
  [238, 9],
  [258, 14]
];

function BeeDiagram() {
  return (
    <svg viewBox="0 0 320 360" width="100%" role="img" aria-label="蜜蜂结构示意图">
      <title>蜜蜂结构示意图</title>
      <defs>
        <clipPath id="bee-abdomen-clip">
          <ellipse cx="212" cy="188" rx="54" ry="30" />
        </clipPath>
      </defs>

      <g stroke="#8a6a4a" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="126,205 116,220 110,240 104,252" />
        <polyline points="140,209 142,228 138,248 134,258" />
        <polyline points="154,206 168,224 184,244 198,252" />
      </g>

      <g fill="#f2c84b" fillOpacity="0.3" stroke="#b8860b" strokeWidth="1">
        <path d="M140 158 C160 136 196 126 222 130 C226 138 214 150 190 156 C170 160 152 160 140 158 Z" />
        <path d="M136 154 C150 110 200 84 244 88 C250 96 240 116 200 136 C176 148 152 154 136 154 Z" />
        <path d="M150 148 C176 120 206 102 232 96" fill="none" />
      </g>

      <g transform="rotate(8 212 188)">
        <ellipse cx="212" cy="188" rx="54" ry="30" fill="#f2c84b" />
        <g clipPath="url(#bee-abdomen-clip)" fill="none" stroke="#8a6a4a">
          {beeStripes.map(([x, width]) => (
            <path key={x} d={`M${x} 150 Q${x - 8} 188 ${x} 226`} strokeWidth={width} />
          ))}
        </g>
        <ellipse cx="212" cy="188" rx="54" ry="30" fill="none" stroke="#b8860b" strokeWidth="1" />
      </g>

      <g>
        <ellipse cx="134" cy="180" rx="30" ry="30" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
        <ellipse cx="88" cy="182" rx="24" ry="26" fill="#f2c84b" stroke="#b8860b" strokeWidth="1" />
        <ellipse cx="80" cy="176" rx="9" ry="13" fill="#8a6a4a" stroke="#b8860b" strokeWidth="1" />
      </g>

      <g stroke="#8a6a4a" strokeWidth="1" strokeLinecap="round">
        {beeHair.map(([x1, y1, x2, y2]) => (
          <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>

      <g stroke="#8a6a4a" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="120,205 106,222 98,244 90,258" />
        <polyline points="134,209 132,230 126,252 120,264" />
        <polyline points="148,207 160,228 176,248 190,258" />
      </g>

      <g stroke="#8a6a4a" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M82 162 C74 144 62 132 48 126" />
        <path d="M90 158 C86 140 76 126 64 118" />
        <circle cx="48" cy="126" r="2" fill="#8a6a4a" />
        <circle cx="64" cy="118" r="2" fill="#8a6a4a" />
      </g>

      <path d="M263 191 L288 203 L263 201 Z" fill="#8a6a4a" stroke="#b8860b" strokeWidth="1" />

      <g stroke="#6b665c" strokeWidth="1" fill="none">
        <line x1="44" y1="78" x2="50" y2="121" />
        <line x1="40" y1="230" x2="71" y2="184" />
        <line x1="112" y1="80" x2="112" y2="159" />
        <line x1="272" y1="80" x2="228" y2="96" />
        <line x1="272" y1="158" x2="262" y2="168" />
        <line x1="284" y1="230" x2="286" y2="208" />
      </g>

      <g fontSize="12" fill="#6b665c">
        <text x="16" y="72">触角</text>
        <text x="12" y="236">复眼</text>
        <text x="104" y="72">胸</text>
        <text x="266" y="72">翅</text>
        <text x="274" y="152">绒毛</text>
        <text x="276" y="242">螫针</text>
      </g>
    </svg>
  );
}

function EiffelDiagram() {
  const cx = 160;
  const baseTop = 300;
  const topY = 98;
  const ratio = (y: number) => (baseTop - y) / (baseTop - topY);
  const mix = (from: number, to: number, y: number) => from + (to - from) * ratio(y);
  const mirror = (x: number) => 2 * cx - x;

  // 左侧各条边在高度 y 处的 x，右侧由 mirror() 得到
  const outerEdge = (y: number) => mix(76, 150, y);
  const outerInner = (y: number) => mix(98, 155, y);
  const innerEdge = (y: number) => mix(112, 155, y);
  const innerInner = (y: number) => mix(127, 158, y);

  const legPoints = (edge: (y: number) => number, inner: (y: number) => number, flip: boolean) =>
    [
      [edge(baseTop), baseTop],
      [inner(baseTop), baseTop],
      [inner(topY), topY],
      [edge(topY), topY]
    ]
      .map(([x, y]) => `${flip ? mirror(x) : x},${y}`)
      .join(' ');

  const legs = [
    { key: 'outer-left', points: legPoints(outerEdge, outerInner, false) },
    { key: 'inner-left', points: legPoints(innerEdge, innerInner, false) },
    { key: 'inner-right', points: legPoints(innerEdge, innerInner, true) },
    { key: 'outer-right', points: legPoints(outerEdge, outerInner, true) }
  ];

  const baseBlocks = [
    { key: 'outer-left', x: 70, width: 32 },
    { key: 'inner-left', x: 108, width: 23 },
    { key: 'inner-right', x: mirror(131), width: 23 },
    { key: 'outer-right', x: mirror(102), width: 32 }
  ];

  const braces = [
    { key: 'upper', yBottom: 154, yTop: 98 },
    { key: 'middle', yBottom: 224, yTop: 162 }
  ];

  const archY = 292;
  const archLeft = Math.round(innerInner(archY));
  const archRight = mirror(archLeft);

  const platforms = [
    { key: 'first', y: 224, half: 64 },
    { key: 'second', y: 154, half: 38 },
    { key: 'third', y: 90, half: 16 }
  ];

  const rivetRows = [
    {
      key: 'outer',
      ys: [268, 246, 210, 190, 176, 140, 122, 108],
      center: (y: number) => (outerEdge(y) + outerInner(y)) / 2
    },
    { key: 'inner', ys: [278, 252, 204, 184], center: (y: number) => (innerEdge(y) + innerInner(y)) / 2 }
  ];

  const callouts = [
    { key: 'antenna', text: '天线', x1: cx - 2, y1: 36, x2: 48, y2: 36, textX: 44, textY: 40, anchor: 'end' },
    {
      key: 'rivet',
      text: '铆钉',
      x1: (outerEdge(190) + outerInner(190)) / 2 - 3,
      y1: 190,
      x2: 48,
      y2: 190,
      textX: 44,
      textY: 194,
      anchor: 'end'
    },
    { key: 'base', text: '塔基', x1: 70, y1: 304, x2: 48, y2: 304, textX: 44, textY: 308, anchor: 'end' },
    { key: 'platform', text: '平台', x1: cx + 38, y1: 158, x2: 272, y2: 158, textX: 276, textY: 162, anchor: 'start' },
    {
      key: 'leg',
      text: '斜腿',
      x1: Math.round(mirror(outerEdge(250))) + 1,
      y1: 250,
      x2: 272,
      y2: 250,
      textX: 276,
      textY: 254,
      anchor: 'start'
    },
    { key: 'arch', text: '拱门', x1: cx, y1: 262, x2: cx, y2: 340, textX: cx, textY: 351, anchor: 'middle' }
  ] as const;

  return (
    <svg viewBox="0 0 320 360" width="100%" role="img" aria-label="埃菲尔铁塔结构示意图">
      <title>埃菲尔铁塔结构示意图</title>

      {/* 地面 */}
      <g>
        <rect x="40" y="316" width="240" height="9" fill="#8fbf78" stroke="#3b6d11" strokeWidth="1" />
        <rect x="40" y="325" width="240" height="7" fill="#7fae6b" stroke="#3b6d11" strokeWidth="1" />
      </g>

      {/* 塔基：四块石砌塔基 */}
      <g>
        {baseBlocks.map((block) => (
          <g key={block.key}>
            <rect x={block.x} y="300" width={block.width} height="16" fill="#8a6a4a" stroke="#b8860b" strokeWidth="1" />
            <line x1={block.x} y1="308" x2={block.x + block.width} y2="308" stroke="#b8860b" strokeWidth="1" />
          </g>
        ))}
      </g>

      {/* 斜腿：四条向内收拢的铁腿与交叉拉杆 */}
      <g>
        {legs.map((leg) => (
          <polygon key={leg.key} points={leg.points} fill="#8a6a4a" stroke="#b8860b" strokeWidth="1" />
        ))}
        {braces.map((brace) => (
          <g key={brace.key} stroke="#b8860b" strokeWidth="1">
            <line
              x1={innerInner(brace.yBottom)}
              y1={brace.yBottom}
              x2={mirror(innerInner(brace.yTop))}
              y2={brace.yTop}
            />
            <line
              x1={mirror(innerInner(brace.yBottom))}
              y1={brace.yBottom}
              x2={innerInner(brace.yTop)}
              y2={brace.yTop}
            />
          </g>
        ))}
      </g>

      {/* 拱门：腿间的装饰拱 */}
      <g>
        <path
          d={`M${archLeft} ${archY} Q${cx} 200 ${archRight} ${archY} L${archRight - 6} ${archY} Q${cx} 224 ${archLeft + 6} ${archY} Z`}
          fill="#d9822b"
          stroke="#b8860b"
          strokeWidth="1"
        />
      </g>

      {/* 平台：三层观景平台 */}
      <g>
        {platforms.map((platform) => (
          <g key={platform.key}>
            <line
              x1={cx - platform.half}
              y1={platform.y - 3}
              x2={cx + platform.half}
              y2={platform.y - 3}
              stroke="#b8860b"
              strokeWidth="1"
            />
            <rect
              x={cx - platform.half}
              y={platform.y}
              width={platform.half * 2}
              height="8"
              fill="#d9822b"
              stroke="#b8860b"
              strokeWidth="1"
            />
          </g>
        ))}
      </g>

      {/* 铆钉：铁件上的小圆点 */}
      <g fill="#d9822b">
        {rivetRows.map((row) =>
          row.ys.map((y) => (
            <g key={`${row.key}${y}`}>
              <circle cx={row.center(y)} cy={y} r="1.5" />
              <circle cx={mirror(row.center(y))} cy={y} r="1.5" />
            </g>
          ))
        )}
      </g>

      {/* 天线：塔顶的细长天线 */}
      <g>
        <rect x={cx - 7} y="80" width="14" height="10" fill="#8a6a4a" stroke="#b8860b" strokeWidth="1" />
        <g stroke="#8a6a4a" strokeWidth="1">
          <line x1={cx} y1="80" x2={cx} y2="28" />
          <line x1={cx - 6} y1="48" x2={cx + 6} y2="48" />
          <line x1={cx - 4} y1="62" x2={cx + 4} y2="62" />
        </g>
        <circle cx={cx} cy="26" r="2" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
      </g>

      {/* 引线与中文标签 */}
      <g stroke="#6b665c" strokeWidth="1">
        {callouts.map((callout) => (
          <line key={callout.key} x1={callout.x1} y1={callout.y1} x2={callout.x2} y2={callout.y2} />
        ))}
      </g>
      <g fontSize="12" fill="#6b665c">
        {callouts.map((callout) => (
          <text key={callout.key} x={callout.textX} y={callout.textY} textAnchor={callout.anchor}>
            {callout.text}
          </text>
        ))}
      </g>
    </svg>
  );
}

function PrinceDiagram() {
  const relation = { fill: 'none', stroke: '#b8860b', strokeWidth: 1, strokeDasharray: '3 3' } as const;
  const leader = { stroke: '#6b665c', strokeWidth: 1 } as const;

  return (
    <svg viewBox="0 0 320 360" width="100%" role="img" aria-label="《小王子》要素关系示意图">
      <title>《小王子》要素关系示意图</title>

      {/* 沙漠：两层起伏的沙丘 */}
      <g>
        <path
          d="M0 264 C30 256 60 248 90 248 C120 248 145 262 170 264 C200 266 235 250 265 252 C290 254 305 258 320 262 L320 360 L0 360 Z"
          fill="#f2c84b"
          stroke="#b8860b"
          strokeWidth="1"
        />
        <path
          d="M0 304 C40 294 80 290 120 294 C160 298 200 292 240 294 C275 296 300 300 320 304 L320 360 L0 360 Z"
          fill="#8a6a4a"
          stroke="#b8860b"
          strokeWidth="1"
        />
      </g>

      {/* 小行星：圆形星球与环形坑 */}
      <g>
        <circle cx="150" cy="160" r="45" fill="#f2c84b" stroke="#b8860b" strokeWidth="1" />
        <circle cx="134" cy="176" r="7" fill="none" stroke="#b8860b" strokeWidth="1" />
        <circle cx="164" cy="188" r="5" fill="none" stroke="#b8860b" strokeWidth="1" />
        <circle cx="174" cy="152" r="4" fill="none" stroke="#b8860b" strokeWidth="1" />
      </g>

      {/* 玫瑰：花头、茎与两片叶 */}
      <g>
        <path d="M126 122 C124 112 120 104 116 98" fill="none" stroke="#3b6d11" strokeWidth="1" />
        <path
          d="M124 114 C117 112 112 116 110 121 C116 122 121 120 124 114 Z"
          fill="#8fbf78"
          stroke="#3b6d11"
          strokeWidth="1"
        />
        <path
          d="M123 108 C129 104 135 106 137 111 C132 113 127 112 123 108 Z"
          fill="#8fbf78"
          stroke="#3b6d11"
          strokeWidth="1"
        />
        <circle cx="114" cy="91" r="8" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
        <path d="M110 91 C110 87 118 87 118 91 C118 94 113 95 112 92" fill="none" stroke="#b8860b" strokeWidth="1" />
      </g>

      {/* 小王子：金发、绿衣、围巾 */}
      <g>
        <path d="M151 116 L153 98 C153 94 167 94 167 98 L169 116 Z" fill="#8fbf78" stroke="#3b6d11" strokeWidth="1" />
        <path
          d="M152 97 C157 100 163 100 168 97 L168 100 C163 103 157 103 152 100 Z"
          fill="#d9822b"
          stroke="#b8860b"
          strokeWidth="1"
        />
        <circle cx="160" cy="88" r="9" fill="#f2c84b" stroke="#b8860b" strokeWidth="1" />
        <path d="M154 82 L156 76 L160 80 L164 76 L166 82" fill="none" stroke="#b8860b" strokeWidth="1" />
      </g>

      {/* 狐狸：尖耳、尖吻、蓬松尾巴 */}
      <g>
        <path d="M278 246 C292 250 304 240 300 224 C294 234 286 238 276 240 Z" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
        <path d="M300 224 C303 232 300 240 294 244 C296 236 297 230 300 224 Z" fill="#f2c84b" stroke="#b8860b" strokeWidth="1" />
        <ellipse cx="268" cy="243" rx="14" ry="13" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
        <rect x="258" y="249" width="5" height="7" rx="2" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
        <rect x="272" y="249" width="5" height="7" rx="2" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
        <circle cx="250" cy="228" r="10" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
        <path d="M242 232 L230 238 L244 242 Z" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
        <path d="M243 222 L245 208 L252 219 Z" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
        <path d="M252 219 L259 207 L261 221 Z" fill="#d9822b" stroke="#b8860b" strokeWidth="1" />
      </g>

      {/* 飞行员：戴飞行帽的叙述者 */}
      <g>
        <path d="M197 294 L199 262 C199 257 213 257 213 262 L215 294 Z" fill="#8a6a4a" stroke="#b8860b" strokeWidth="1" />
        <circle cx="206" cy="249" r="9" fill="#f2c84b" stroke="#b8860b" strokeWidth="1" />
        <path d="M197 246 C197 238 215 238 215 246 Z" fill="#8a6a4a" stroke="#b8860b" strokeWidth="1" />
        <path d="M215 246 L221 247" fill="none" stroke="#b8860b" strokeWidth="1" />
      </g>

      {/* 关系连线：飞行员—小王子、狐狸—小王子、小王子—玫瑰、小王子—小行星、飞行员—沙漠、狐狸—沙漠 */}
      <g {...relation}>
        <path d="M205 238 Q218 150 171 106" />
        <path d="M242 214 Q246 150 169 98" />
        <path d="M150 104 L124 93" />
        <path d="M160 119 L160 136" />
        <path d="M206 296 L206 314" />
        <path d="M268 258 L268 276" />
      </g>

      {/* 引线 */}
      <g {...leader}>
        <line x1="160" y1="78" x2="160" y2="64" />
        <line x1="106" y1="85" x2="90" y2="69" />
        <line x1="104" y1="160" x2="72" y2="160" />
        <line x1="258" y1="207" x2="267" y2="197" />
        <line x1="176" y1="250" x2="196" y2="250" />
        <line x1="60" y1="296" x2="60" y2="278" />
      </g>

      {/* 中文标签 */}
      <g fontSize="11" fill="#6b665c">
        <text x="160" y="58" textAnchor="middle">小王子</text>
        <text x="86" y="66" textAnchor="end">玫瑰</text>
        <text x="68" y="164" textAnchor="end">小行星</text>
        <text x="270" y="194">狐狸</text>
        <text x="172" y="248" textAnchor="end">飞行员</text>
        <text x="60" y="274" textAnchor="middle">沙漠</text>
      </g>
    </svg>
  );
}

export function ItemDiagram({ itemId, fallback }: { itemId: string; fallback: string }) {
  if (itemId === 'rainbow') return <RainbowDiagram />;

  if (itemId === 'prince') {
    return (
      <div className="diagram">
        <PrinceDiagram />
      </div>
    );
  }

  if (itemId === 'eiffel') {
    return <EiffelDiagram />;
  }

  if (itemId === 'jeans') {
    return (
      <div className="diagram">
        <JeansDiagram />
      </div>
    );
  }

  if (itemId === 'corn') {
    return (
      <div className="diagram">
        <CornStructureDiagram />
        <CornGrowthDiagram />
      </div>
    );
  }

  if (itemId === 'bee') {
    return (
      <div className="diagram">
        <BeeDiagram />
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
