import { useState } from 'react'
import { Search, ChevronDown, Phone, Mail, FileText, CheckCircle, User } from 'lucide-react'
import { kanhBanHangData } from '../../data/mockData'

const css = `
  .qtbh-wrap {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .qtbh-toolbar {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .qtbh-time-filter {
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

  .qtbh-time-filter:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .qtbh-search-box {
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

  .qtbh-search-box:focus-within {
    border-color: var(--primary);
  }

  .qtbh-search-box input {
    border: none;
    outline: none;
    font-size: 14px;
    font-weight: 400;
    font-family: 'Inter', sans-serif;
    color: #333;
    background: transparent;
    flex: 1;
  }

  .qtbh-search-box input::placeholder {
    color: rgba(0, 0, 0, 0.3);
  }

  .qtbh-board {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    min-width: 0;
  }

  .qtbh-column {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }

  .qtbh-status-badge {
    height: 38px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 700;
    box-shadow: var(--shadow-sm);
    letter-spacing: 0.2px;
  }

  .qtbh-stat-card {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    padding: 14px 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
  }

  .qtbh-stat-circle {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    font-weight: 600;
    color: white;
  }

  .qtbh-stat-label {
    font-size: 15px;
    font-weight: 600;
    color: black;
    text-align: center;
  }

  .qtbh-stat-change {
    font-size: 14px;
    font-style: italic;
    font-weight: 500;
    text-align: center;
  }

  .qtbh-action-row {
    display: flex;
    gap: 12px;
    justify-content: center;
    margin-top: 4px;
  }

  .qtbh-action-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    color: #666;
  }

  .qtbh-action-item span {
    font-size: 15px;
    font-weight: 600;
    color: black;
  }

  .qtbh-customer-list {
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: var(--shadow-sm);
  }

  .qtbh-customer-card {
    padding: 12px 16px;
  }

  .qtbh-c-name {
    font-size: 15px;
    font-weight: 700;
    color: black;
    margin-bottom: 3px;
  }

  .qtbh-c-person {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.7);
    margin-bottom: 2px;
  }

  .qtbh-c-revenue {
    font-size: 14px;
    font-weight: 700;
    color: rgba(0, 0, 0, 0.85);
    margin-bottom: 2px;
  }

  .qtbh-c-email {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.7);
    margin-bottom: 4px;
  }

  .qtbh-c-meta {
    font-size: 12px;
    color: rgba(0, 0, 0, 0.6);
    display: flex;
    gap: 10px;
  }

  .qtbh-divider {
    height: 1px;
    background: rgba(0, 0, 0, 0.12);
    margin: 0 16px;
  }
`

const COLUMNS = [
  {
    key: 'tiemNang',
    label: 'Tiềm năng',
    badgeBg: 'rgba(239,68,68,0.3)',
    badgeColor: '#ef4444',
    cardBg: 'rgba(239,68,68,0.15)',
    circleBg: '#ef4444',
    changeColor: 'rgba(239,68,68,0.8)',
  },
  {
    key: 'dangLienHe',
    label: 'Đang liên hệ',
    badgeBg: 'rgba(1,193,71,0.3)',
    badgeColor: '#01c147',
    cardBg: 'rgba(1,193,71,0.15)',
    circleBg: '#01c147',
    changeColor: '#01c147',
  },
  {
    key: 'daChuyenDoi',
    label: 'Đã chuyển đổi',
    badgeBg: 'rgba(215,142,59,0.3)',
    badgeColor: '#d78e3b',
    cardBg: 'rgba(162,98,9,0.15)',
    circleBg: '#d78e3b',
    changeColor: '#a26209',
  },
  {
    key: 'phatSinhGiaoDich',
    label: 'Phát sinh giao dịch',
    badgeBg: 'rgba(78,115,246,0.3)',
    badgeColor: '#3b82f6',
    cardBg: 'rgba(114,179,255,0.15)',
    circleBg: '#3b82f6',
    changeColor: '#a26209',
  },
]

export default function QuyTrinhBanHang() {
  const [search, setSearch] = useState('')

  return (
    <>
      <style>{css}</style>
      <div className="qtbh-wrap">
        {/* Toolbar */}
        <div className="qtbh-toolbar">
          <div className="qtbh-time-filter">
            <span>Thời gian</span>
            <ChevronDown size={20} />
          </div>
          <div className="qtbh-search-box">
            <Search size={24} strokeWidth={1.5} style={{ color: 'rgba(0,0,0,0.4)', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Tìm kiếm theo danh mục, tên...."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Kanban Board */}
        <div className="qtbh-board">
          {COLUMNS.map(col => {
            const data = kanhBanHangData[col.key]
            return (
              <div key={col.key} className="qtbh-column">
                {/* Status Badge */}
                <div
                  className="qtbh-status-badge"
                  style={{ background: col.badgeBg, color: col.badgeColor }}
                >
                  {col.label}
                </div>

                {/* Stat Card */}
                <div className="qtbh-stat-card">
                  <div
                    className="qtbh-stat-circle"
                    style={{ background: col.circleBg }}
                  >
                    {data.count}
                  </div>
                  <p className="qtbh-stat-label">Doanh thu ước tính</p>
                  <p className="qtbh-stat-change" style={{ color: col.changeColor }}>
                    {data.changeText}
                  </p>
                  <div className="qtbh-action-row">
                    {[
                      { Icon: Phone,       count: data.phone       },
                      { Icon: Mail,        count: data.mail        },
                      { Icon: FileText,    count: data.fileMinus   },
                      { Icon: CheckCircle, count: data.checkCircle },
                    ].map(({ Icon, count }, i) => (
                      <div key={i} className="qtbh-action-item">
                        <Icon size={22} strokeWidth={1.5} />
                        <span>{count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer List */}
                <div
                  className="qtbh-customer-list"
                  style={{ background: col.cardBg }}
                >
                  {data.customers.slice(0, 2).map((c, i) => (
                    <div key={c.id}>
                      <div className="qtbh-customer-card">
                        <p className="qtbh-c-name">{c.name}</p>
                        <div className="qtbh-c-person">
                          <User size={16} strokeWidth={1.5} />
                          <span>{c.person}</span>
                        </div>
                        <p className="qtbh-c-revenue">{c.revenue}</p>
                        <p className="qtbh-c-email">{c.email}</p>
                        <div className="qtbh-c-meta">
                          <span>{c.assignee}</span>
                          <span>{c.date}</span>
                          <span>{c.time}</span>
                        </div>
                      </div>
                      {i < Math.min(data.customers.length, 2) - 1 && (
                        <div className="qtbh-divider" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
