import { useState } from 'react'
import { TrendingUp, List, BarChart2 } from 'lucide-react'
import QuyTrinhBanHang from './QuyTrinhBanHang'
import PhanViec from './PhanViec'
import BaoCaoQuanTri from './BaoCaoQuanTri'

const css = `
  .dashboard-wrap {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .dashboard-tabs {
    display: flex;
    gap: 16px;
    flex-shrink: 0;
  }

  .dashboard-tab-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 40px;
    padding: 0 18px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    font-family: 'Inter', sans-serif;
    cursor: pointer;
    border: none;
    box-shadow: var(--shadow-sm);
    transition: all 0.2s;
    white-space: nowrap;
  }

  .dashboard-tab-btn.tab-active {
    background: var(--primary);
    color: white;
  }

  .dashboard-tab-btn.tab-inactive {
    background: var(--white);
    color: #3f2902;
  }

  .dashboard-tab-btn.tab-inactive:hover {
    background: var(--primary-light);
    color: var(--primary);
  }
`

const TABS = [
  { key: 'quy-trinh', label: 'Quy trình bán hàng', icon: TrendingUp },
  { key: 'phan-viec', label: 'Phân việc',           icon: List       },
  { key: 'bao-cao',   label: 'Báo cáo quản trị',    icon: BarChart2  },
]

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('quy-trinh')

  return (
    <>
      <style>{css}</style>
      <div className="dashboard-wrap">
        {/* Tab Buttons */}
        <div className="dashboard-tabs">
          {TABS.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.key
            return (
              <button
                key={tab.key}
                className={`dashboard-tab-btn ${isActive ? 'tab-active' : 'tab-inactive'}`}
                onClick={() => setActiveTab(tab.key)}
              >
                <Icon size={22} strokeWidth={1.5} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {activeTab === 'quy-trinh' && <QuyTrinhBanHang />}
        {activeTab === 'phan-viec' && <PhanViec />}
        {activeTab === 'bao-cao'   && <BaoCaoQuanTri />}
      </div>
    </>
  )
}
