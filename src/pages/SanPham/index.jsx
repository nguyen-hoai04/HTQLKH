import { useState } from 'react'
import { Package, Grid3x3 } from 'lucide-react'
import DanhMuc from './DanhMuc'
import SanPhamList from './SanPhamList'

const css = `
  .sp-tabs-wrap {
    display: flex;
    gap: 16px;
    margin-bottom: 20px;
    flex-shrink: 0;
  }

  .sp-tab-btn {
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

  .sp-tab-btn.sp-tab-active {
    background: var(--primary);
    color: white;
  }

  .sp-tab-btn.sp-tab-inactive {
    background: var(--white);
    color: #3f2902;
  }

  .sp-tab-btn.sp-tab-inactive:hover {
    background: var(--primary-light);
    color: var(--primary);
  }
`

const TABS = [
  { key: 'danh-muc', label: 'Danh mục', icon: Grid3x3 },
  { key: 'san-pham', label: 'Sản phẩm', icon: Package },
]

export default function SanPham() {
  const [tab, setTab] = useState('danh-muc')

  return (
    <>
      <style>{css}</style>
      <div>
        <div className="sp-tabs-wrap">
          {TABS.map(t => {
            const Icon = t.icon
            const isActive = tab === t.key
            return (
              <button
                key={t.key}
                className={`sp-tab-btn ${isActive ? 'sp-tab-active' : 'sp-tab-inactive'}`}
                onClick={() => setTab(t.key)}
              >
                <Icon size={20} strokeWidth={1.5} />
                {t.label}
              </button>
            )
          })}
        </div>
        {tab === 'danh-muc' && <DanhMuc />}
        {tab === 'san-pham' && <SanPhamList />}
      </div>
    </>
  )
}
