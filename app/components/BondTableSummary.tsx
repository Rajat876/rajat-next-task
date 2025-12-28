type Bond = {
  id: number;
  name: string;
  rating: string;
  coupon: number; // numeric percentage, e.g. 7.5
  maturity: string;
};

function BarChart({ data }: { data: Bond[] }) {
  const values = data.map((d) => d.coupon);
  const max = Math.max(...values, 10);
  const viewWidth = 640;
  const viewHeight = 260;
  const padding = 44;
  const chartWidth = viewWidth - padding * 2;
  const chartHeight = viewHeight - padding * 2;
  const palette = ['#4f46e5', '#06b6d4', '#f97316', '#10b981', '#ef4444'];

  return (
    <div className="w-full overflow-hidden">
      <svg
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        className="w-full h-56"
        role="img"
        aria-label="Bond coupon comparison chart"
      >
        <defs>
          {data.map((d, i) => (
            <linearGradient id={`g${d.id}`} key={d.id} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={palette[i % palette.length]} stopOpacity="0.95" />
              <stop offset="100%" stopColor={palette[i % palette.length]} stopOpacity="0.65" />
            </linearGradient>
          ))}
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.08" />
          </filter>
        </defs>

        <title>Bond coupon comparison</title>

        {/* Y axis grid lines and labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const y = padding + chartHeight - t * chartHeight;
          const label = Math.round((t * max) * 10) / 10;
          return (
            <g key={i}>
              <line
                x1={padding}
                x2={padding + chartWidth}
                y1={y}
                y2={y}
                stroke="#eef2ff"
                strokeWidth={1}
              />
              <text x={12} y={y + 4} fontSize={11} fill="#6b7280">
                {label}%
              </text>
            </g>
          );
        })}

        {/* Bars with gradient, rounded corners, and badges */}
        {data.map((d, i) => {
          const xStep = chartWidth / data.length;
          const barWidth = Math.max(28, xStep * 0.58);
          const x = padding + i * xStep + (xStep - barWidth) / 2;
          const barHeight = (d.coupon / max) * chartHeight;
          const y = padding + chartHeight - barHeight;
          const color = palette[i % palette.length];
          return (
            <g key={d.id} filter="url(#softShadow)">
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx={10}
                fill={`url(#g${d.id})`}
                aria-label={`${d.name}: ${d.coupon}%`}
              >
                <title>{`${d.name}: ${d.coupon}%`}</title>
              </rect>

              {/* value badge */}
              <g>
                <rect
                  x={x + barWidth / 2 - 26}
                  y={y - 30}
                  width={52}
                  height={22}
                  rx={12}
                  fill="#ffffff"
                  stroke={color}
                  strokeWidth={0.8}
                />
                <text
                  x={x + barWidth / 2}
                  y={y - 14}
                  fontSize={12}
                  fill="#111827"
                  textAnchor="middle"
                >
                  {d.coupon}%
                </text>
              </g>

              <text
                x={x + barWidth / 2}
                y={padding + chartHeight + 18}
                fontSize={12}
                fill="#374151"
                textAnchor="middle"
              >
                {d.name}
              </text>
            </g>
          );
        })}

        {/* X-axis line */}
        <line
          x1={padding}
          x2={padding + chartWidth}
          y1={padding + chartHeight}
          y2={padding + chartHeight}
          stroke="#e6e9f2"
        />
      </svg>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap gap-3 items-center">
        {data.map((d, i) => (
          <div key={`l-${d.id}`} className="flex items-center space-x-2">
            <span
              className="inline-block w-3 h-3 rounded-full"
              style={{ background: `linear-gradient(180deg, ${palette[i % palette.length]} 0%, rgba(0,0,0,0.0) 100%)` }}
            />
            <span className="text-sm text-gray-600">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BondTableSummary() {
  const data: Bond[] = [
    { id: 1, name: 'HDFC', rating: 'AAA', coupon: 7.5, maturity: '2026' },
    { id: 2, name: 'ICICI', rating: 'AA', coupon: 6.8, maturity: '2027' },
    { id: 3, name: 'Axis', rating: 'AAA', coupon: 7.2, maturity: '2025' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Bond Coupon Comparison</h3>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex flex-col lg:flex-row lg:justify-between gap-6 align-items-center px-2">
            <div className="flex-shrink-0 flex items-center justify-center">
              <DonutChart
                value={data.reduce((s, d) => s + d.coupon, 0) / data.length}
                total={10}
                label="Avg Coupon"
                color="#4f46e5"
              />
            </div>

            <div className="flex-1">
              <BarChart data={data} />
            </div>

            <div className="flex-shrink-0 flex items-center justify-center">
              <DonutChart
                value={(data.filter((d) => d.rating === 'AAA').length / data.length) * 100}
                total={100}
                label="AAA Share"
                color="#10b981"
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <table className="w-full border-collapse bg-white rounded-md overflow-hidden shadow-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="border p-2 text-left">Bond Name</th>
              <th className="border p-2 text-left">Rating</th>
              <th className="border p-2 text-left">Coupon</th>
              <th className="border p-2 text-left">Maturity</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="border p-2">{row.name}</td>
                <td className="border p-2">{row.rating}</td>
                <td className="border p-2">{row.coupon}%</td>
                <td className="border p-2">{row.maturity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DonutChart({ value, total, label, color }: { value: number; total: number; label: string; color: string }) {
  const size = 120;
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(100, Math.round((value / total) * 10000) / 100));
  const dash = (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={`d-${label.replace(/\s+/g, '')}`} x1="0" x2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color} stopOpacity="0.7" />
          </linearGradient>
        </defs>

        <g transform={`translate(${center}, ${center})`}>
          <circle r={radius} fill="transparent" stroke="#f3f4f6" strokeWidth={stroke} />
          <circle
            r={radius}
            fill="transparent"
            stroke={`url(#d-${label.replace(/\s+/g, '')})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference - dash}`}
            transform="rotate(-90)"
          />
          <text x="0" y="-4" fontSize={18} fill="#111827" textAnchor="middle" fontWeight={600}>
            {pct}%
          </text>
          <text x="0" y="14" fontSize={12} fill="#6b7280" textAnchor="middle">
            {label}
          </text>
        </g>
      </svg>
    </div>
  );
}