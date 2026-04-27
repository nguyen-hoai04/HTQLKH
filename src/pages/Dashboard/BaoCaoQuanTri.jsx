import { useState } from 'react'
import { Search, ChevronDown, Users, DollarSign } from 'lucide-react'

const css = `
  .bcqt-wrap {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .bcqt-toolbar {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .bcqt-time-filter {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 36px;
    padding: 0 12px;
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    color: #333;
    background: white;
    cursor: pointer;
    white-space: nowrap;
    min-width: 120px;
    user-select: none;
    transition: border-color 0.2s;
  }

  .bcqt-time-filter:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .bcqt-search-box {
    flex: 1;
    height: 36px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 12px;
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    background: white;
    transition: border-color 0.2s;
  }

  .bcqt-search-box:focus-within {
    border-color: var(--primary);
  }

  .bcqt-search-box input {
    border: none;
    outline: none;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    background: transparent;
    flex: 1;
  }

  .bcqt-search-box input::placeholder {
    color: rgba(0, 0, 0, 0.3);
  }

  /* Gauge grid */
  .bcqt-gauges-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .bcqt-gauge-card {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    padding: 20px 16px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .bcqt-gauge-title {
    font-size: 15px;
    font-weight: 700;
    text-align: center;
    margin-bottom: 4px;
  }

  .bcqt-gauge-svg-wrap {
    position: relative;
    width: 190px;
    height: 190px;
  }

  .bcqt-gauge-svg {
    width: 100%;
    height: 100%;
  }

  .bcqt-gauge-center {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -48%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
  }

  .bcqt-gauge-icon {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 2px;
  }

  .bcqt-gauge-value {
    font-size: 24px;
    font-weight: 800;
    color: #222;
    line-height: 1;
  }

  .bcqt-gauge-sub {
    font-size: 13px;
    color: #999;
    font-weight: 400;
  }

  /* Bottom row */
  .bcqt-bottom-row {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 16px;
  }

  .bcqt-card {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    padding: 20px;
  }

  .bcqt-card-title {
    font-size: 16px;
    font-weight: 700;
    color: #222;
    text-align: center;
    margin-bottom: 14px;
  }

  /* Bar chart */
  .bcqt-legend {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin-bottom: 16px;
    font-size: 13px;
    color: #555;
  }

  .bcqt-legend-item {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .bcqt-legend-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .bcqt-chart-inner {
    display: flex;
    gap: 8px;
    align-items: stretch;
  }

  .bcqt-y-axis {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-end;
    padding-bottom: 24px;
    min-width: 36px;
  }

  .bcqt-y-axis span {
    font-size: 12px;
    color: #999;
    font-weight: 500;
  }

  .bcqt-bars-area {
    flex: 1;
    position: relative;
    display: flex;
    flex-direction: column;
  }

  .bcqt-grid-lines {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    pointer-events: none;
  }

  .bcqt-grid-line {
    width: 100%;
    height: 1px;
    border-top: 1px dashed rgba(0, 0, 0, 0.1);
  }

  .bcqt-bar-groups {
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    flex: 1;
    height: 180px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    padding: 0 8px;
  }

  .bcqt-bar-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    flex: 1;
  }

  .bcqt-bar-pair {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 160px;
    width: 100%;
    justify-content: center;
  }

  .bcqt-bar {
    width: 22px;
    border-radius: 4px 4px 0 0;
    transition: opacity 0.2s;
  }

  .bcqt-bar:hover { opacity: 0.8; }

  .bcqt-bar-blue { background: #3b82f6; }
  .bcqt-bar-orange { background: #f97316; }

  .bcqt-bar-label {
    font-size: 13px;
    color: #666;
    font-weight: 500;
    padding-top: 6px;
  }

  /* KPI */
  .bcqt-kpi-list {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .bcqt-kpi-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    font-size: 14px;
  }

  .bcqt-kpi-item:last-child {
    border-bottom: none;
  }

  .bcqt-kpi-label {
    color: #444;
    font-weight: 500;
  }

  .bcqt-kpi-value {
    font-size: 16px;
    font-weight: 700;
  }
`

const GAUGES = [
  {
    title: 'Khách hàng đang liên hệ',
    titleColor: '#3b82f6',
    value: '454',
    sub: 'Excellent',
    percent: 65,
    color: '#3b82f6',
    iconBg: 'rgba(59,130,246,0.12)',
    type: 'person',
  },
  {
    title: 'Khách hàng đã chuyển đổi',
    titleColor: '#ef4444',
    value: '454',
    sub: 'Excellent',
    percent: 48,
    color: '#ef4444',
    iconBg: 'rgba(239,68,68,0.12)',
    type: 'person',
  },
  {
    title: 'Doanh thu đạt được',
    titleColor: '#01c147',
    value: '5 Tỷ',
    sub: 'Excellent',
    percent: 88,
    color: '#01c147',
    iconBg: 'rgba(1,193,71,0.12)',
    type: 'dollar',
  },
]

const CHART_DATA = [
  { q: 'Q1', ds: 72, hh: 22 },
  { q: 'Q2', ds: 88, hh: 12 },
  { q: 'Q3', ds: 65, hh: 20 },
  { q: 'Q4', ds: 82, hh: 16 },
]

const KPI_ITEMS = [
  { label: 'Khách hàng mới',         value: 100, color: '#222'    },
  { label: 'Khách hàng liên hệ',     value: 156, color: '#d78e3b' },
  { label: 'Khách hàng cũ quay lại', value: 56,  color: '#ef4444' },
  { label: 'Khách hàng chuyển đổi',  value: 95,  color: '#01c147' },
]

function CircleGauge({ gauge }) {
  const r = 62
  const cx = 80
  const cy = 80
  const circum = 2 * Math.PI * r
  const totalArc = (270 / 360) * circum
  const filledArc = (gauge.percent / 100) * totalArc

  const endAngleDeg = 135 + (gauge.percent / 100) * 270
  const endAngleRad = (endAngleDeg * Math.PI) / 180
  const dotX = cx + r * Math.cos(endAngleRad)
  const dotY = cy + r * Math.sin(endAngleRad)

  return (
    <div className="bcqt-gauge-card">
      <p className="bcqt-gauge-title" style={{ color: gauge.titleColor }}>{gauge.title}</p>
      <div className="bcqt-gauge-svg-wrap">
        <svg viewBox="0 0 160 160" className="bcqt-gauge-svg">
          {/* Track */}
          <circle
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="9"
            strokeDasharray={`${totalArc} ${circum}`}
            strokeLinecap="round"
            transform={`rotate(135, ${cx}, ${cy})`}
          />
          {/* Progress arc */}
          <circle
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={gauge.color}
            strokeWidth="9"
            strokeDasharray={`${filledArc} ${circum}`}
            strokeLinecap="round"
            transform={`rotate(135, ${cx}, ${cy})`}
          />
          {/* End dot */}
          <circle cx={dotX} cy={dotY} r={6} fill={gauge.color} />
        </svg>

        {/* Center content */}
        <div className="bcqt-gauge-center">
          <div
            className="bcqt-gauge-icon"
            style={{ background: gauge.iconBg, color: gauge.color }}
          >
            {gauge.type === 'person'
              ? <Users size={22} strokeWidth={1.5} />
              : <DollarSign size={22} strokeWidth={1.5} />
            }
          </div>
          <p className="bcqt-gauge-value">{gauge.value}</p>
          <p className="bcqt-gauge-sub">{gauge.sub}</p>
        </div>
      </div>
    </div>
  )
}

function BarChart() {
  const max = 100
  return (
    <div>
      <div className="bcqt-legend">
        <div className="bcqt-legend-item">
          <div className="bcqt-legend-dot" style={{ background: '#3b82f6' }} />
          <span>Doanh số</span>
        </div>
        <div className="bcqt-legend-item">
          <div className="bcqt-legend-dot" style={{ background: '#f97316' }} />
          <span>Hoa hồng</span>
        </div>
      </div>

      <div className="bcqt-chart-inner">
        {/* Y-axis */}
        <div className="bcqt-y-axis">
          <span>$50</span>
          <span>$50</span>
          <span>$50</span>
        </div>

        {/* Bars + grid */}
        <div className="bcqt-bars-area">
          <div className="bcqt-grid-lines">
            <div className="bcqt-grid-line" />
            <div className="bcqt-grid-line" />
            <div className="bcqt-grid-line" />
          </div>
          <div className="bcqt-bar-groups">
            {CHART_DATA.map(d => (
              <div key={d.q} className="bcqt-bar-group">
                <div className="bcqt-bar-pair">
                  <div
                    className="bcqt-bar bcqt-bar-blue"
                    style={{ height: `${(d.ds / max) * 100}%` }}
                  />
                  <div
                    className="bcqt-bar bcqt-bar-orange"
                    style={{ height: `${(d.hh / max) * 100}%` }}
                  />
                </div>
                <span className="bcqt-bar-label">{d.q}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BaoCaoQuanTri() {
  const [search, setSearch] = useState('')

  return (
    <>
      <style>{css}</style>
      <div className="bcqt-wrap">
        {/* Toolbar */}
        <div className="bcqt-toolbar">
          <div className="bcqt-time-filter">
            <span>Thời gian</span>
            <ChevronDown size={16} />
          </div>
          <div className="bcqt-search-box">
            <Search size={20} strokeWidth={1.5} style={{ color: 'rgba(0,0,0,0.4)', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Tìm kiếm theo danh mục, tên...."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* 3 Gauge Cards */}
        <div className="bcqt-gauges-grid">
          {GAUGES.map(g => <CircleGauge key={g.title} gauge={g} />)}
        </div>

        {/* Bottom: Bar Chart + KPI */}
        <div className="bcqt-bottom-row">
          <div className="bcqt-card">
            <h3 className="bcqt-card-title">Doanh số & Hoa hồng</h3>
            <BarChart />
          </div>

          <div className="bcqt-card">
            <h3 className="bcqt-card-title">Thống kê KPI khách hàng</h3>
            <div className="bcqt-kpi-list">
              {KPI_ITEMS.map(item => (
                <div key={item.label} className="bcqt-kpi-item">
                  <span className="bcqt-kpi-label">{item.label}</span>
                  <span className="bcqt-kpi-value" style={{ color: item.color }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
