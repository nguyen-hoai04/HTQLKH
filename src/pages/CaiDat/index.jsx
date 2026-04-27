import { useState } from 'react'
import { Monitor, MapPin, Mail, Phone, Globe, Clock, Database, ShieldCheck, Box, Info } from 'lucide-react'

const css = `
  /* 2-panel layout */
  .cd-layout {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 16px;
    align-items: start;
  }

  /* Left panel */
  .cd-left-panel {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
  }

  .cd-panel-title {
    font-size: 14px;
    font-weight: 700;
    color: #333;
    padding: 16px 16px 12px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
  }

  .cd-menu-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 13px 16px;
    cursor: pointer;
    border-left: 3px solid transparent;
    transition: background 0.15s, border-color 0.15s;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  }

  .cd-menu-item:last-child {
    border-bottom: none;
  }

  .cd-menu-item:hover {
    background: rgba(162, 98, 9, 0.04);
  }

  .cd-menu-item.active {
    border-left-color: var(--primary);
    background: rgba(162, 98, 9, 0.04);
  }

  .cd-menu-icon-box {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: rgba(162, 98, 9, 0.12);
    color: var(--primary);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .cd-menu-text {
    flex: 1;
    min-width: 0;
  }

  .cd-menu-label {
    font-size: 13px;
    font-weight: 600;
    color: #333;
    margin-bottom: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cd-menu-item.active .cd-menu-label {
    color: var(--primary);
  }

  .cd-menu-sub {
    font-size: 11px;
    color: #999;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Right panel */
  .cd-right-panel {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    padding: 24px 28px;
  }

  .cd-content-title {
    font-size: 18px;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 4px;
  }

  .cd-content-sub {
    font-size: 13px;
    color: #888;
    margin-bottom: 22px;
  }

  /* Field with icon label */
  .cd-field {
    margin-bottom: 16px;
  }

  .cd-field-label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
    color: #555;
    margin-bottom: 7px;
  }

  .cd-field-label svg {
    color: var(--primary);
    flex-shrink: 0;
  }

  .cd-input {
    width: 100%;
    height: 40px;
    padding: 0 13px;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    outline: none;
    color: #333;
    background: white;
    box-sizing: border-box;
    transition: border-color 0.2s;
  }

  .cd-input:focus {
    border-color: var(--primary);
  }

  .cd-two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .cd-updated-text {
    font-size: 12px;
    color: #aaa;
    margin-top: -6px;
    margin-bottom: 18px;
  }

  /* Save button row */
  .cd-btn-row {
    display: flex;
    justify-content: flex-end;
    margin-top: 4px;
  }

  .cd-btn-save {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 40px;
    padding: 0 20px;
    border: none;
    border-radius: 8px;
    background: var(--primary);
    font-size: 14px;
    font-weight: 700;
    color: white;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: opacity 0.2s;
  }

  .cd-btn-save:hover { opacity: 0.88; }

  /* Language toggle */
  .cd-lang-row {
    display: flex;
    gap: 12px;
    margin-top: 8px;
    margin-bottom: 24px;
  }

  .cd-lang-btn {
    flex: 1;
    height: 42px;
    border: 1.5px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    color: #555;
    background: white;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: border-color 0.2s, color 0.2s;
  }

  .cd-lang-btn:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .cd-lang-btn.active {
    border-color: var(--primary);
    color: var(--primary);
    font-weight: 700;
    background: rgba(162, 98, 9, 0.05);
  }

  /* Backup card */
  .cd-backup-card {
    background: rgba(162, 98, 9, 0.08);
    border-radius: 10px;
    padding: 20px 20px 18px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    margin-bottom: 22px;
  }

  .cd-backup-top {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    width: 100%;
  }

  .cd-backup-icon-box {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: rgba(162, 98, 9, 0.15);
    color: var(--primary);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .cd-backup-info {
    flex: 1;
    min-width: 0;
  }

  .cd-backup-title {
    font-size: 14px;
    font-weight: 700;
    color: #222;
    margin-bottom: 4px;
  }

  .cd-backup-desc {
    font-size: 12px;
    color: #777;
    line-height: 1.5;
  }

  .cd-backup-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 38px;
    padding: 0 22px;
    border: none;
    border-radius: 8px;
    background: var(--primary);
    font-size: 13px;
    font-weight: 700;
    color: white;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    white-space: nowrap;
    transition: opacity 0.2s;
  }

  .cd-backup-btn:hover { opacity: 0.88; }

  /* History section */
  .cd-history-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;
    color: #444;
    margin-bottom: 16px;
  }

  .cd-history-title svg {
    color: var(--primary);
  }

  .cd-empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px;
    color: rgba(162, 98, 9, 0.3);
    gap: 10px;
  }

  .cd-empty-text {
    font-size: 13px;
    color: #bbb;
    font-weight: 500;
  }
`

const MENU = [
  {
    key: 'he-thong',
    label: 'Thông tin hệ thống',
    sub: 'Tên, địa chỉ, email liên hệ',
    Icon: Info,
  },
  {
    key: 'ngon-ngu',
    label: 'Cấu hình ngôn ngữ',
    sub: 'Ngôn ngữ hiển thị theo giao...',
    Icon: Box,
  },
  {
    key: 'sao-luu',
    label: 'Sao lưu dữ liệu',
    sub: 'Tạo và quản lý bản sao lưu',
    Icon: Database,
  },
]

/* ---- Screen 1: Thông tin hệ thống ---- */
function HeThong() {
  const [f, setF] = useState({
    tenHT: 'Hệ thống TECHDECOR',
    diaChi: '301 Nguyễn Tri Phương, Đà Nẵng',
    email: 'Admin@gmail.com',
    sdt: '1234567890',
  })
  const set = (k) => (e) => setF(p => ({ ...p, [k]: e.target.value }))

  return (
    <div>
      <p className="cd-content-title">Thông tin hệ thống</p>
      <p className="cd-content-sub">Cập nhật thông tin cơ bản của hệ thống hiển thị cho người dùng</p>

      <div className="cd-field">
        <div className="cd-field-label">
          <Monitor size={15} strokeWidth={1.8} />
          Tên hệ thống
        </div>
        <input className="cd-input" value={f.tenHT} onChange={set('tenHT')} />
      </div>

      <div className="cd-field">
        <div className="cd-field-label">
          <MapPin size={15} strokeWidth={1.8} />
          Địa chỉ liên hệ
        </div>
        <input className="cd-input" value={f.diaChi} onChange={set('diaChi')} />
      </div>

      <div className="cd-two-col cd-field">
        <div>
          <div className="cd-field-label">
            <Mail size={15} strokeWidth={1.8} />
            Email liên hệ
          </div>
          <input className="cd-input" value={f.email} onChange={set('email')} />
        </div>
        <div>
          <div className="cd-field-label">
            <Phone size={15} strokeWidth={1.8} />
            Số điện thoại
          </div>
          <input className="cd-input" value={f.sdt} onChange={set('sdt')} />
        </div>
      </div>

      <p className="cd-updated-text">Cập nhật lần cuối : 15:00 11/04/2025</p>

      <div className="cd-btn-row">
        <button className="cd-btn-save">
          <ShieldCheck size={16} strokeWidth={1.8} />
          Lưu thay đổi
        </button>
      </div>
    </div>
  )
}

/* ---- Screen 2: Cấu hình ngôn ngữ ---- */
function NgonNgu() {
  const [lang, setLang] = useState('vi')

  return (
    <div>
      <p className="cd-content-title">Cấu hình ngôn ngữ</p>
      <p className="cd-content-sub">Chọn ngôn ngữ cho hệ thống từ danh sách ngôn ngữ được hỗ trợ</p>

      <div className="cd-field-label" style={{ marginBottom: 10 }}>
        <Globe size={15} strokeWidth={1.8} color="var(--primary)" />
        Ngôn ngữ hiển thị
      </div>

      <div className="cd-lang-row">
        <button
          className={`cd-lang-btn${lang === 'vi' ? ' active' : ''}`}
          onClick={() => setLang('vi')}
        >
          VN - Tiếng Việt
        </button>
        <button
          className={`cd-lang-btn${lang === 'en' ? ' active' : ''}`}
          onClick={() => setLang('en')}
        >
          US - Tiếng Anh
        </button>
      </div>

      <div className="cd-btn-row">
        <button className="cd-btn-save">
          <ShieldCheck size={16} strokeWidth={1.8} />
          Xác nhận
        </button>
      </div>
    </div>
  )
}

/* ---- Screen 3: Sao lưu dữ liệu ---- */
function SaoLuu() {
  return (
    <div>
      <p className="cd-content-title">Sao lưu dữ liệu</p>
      <p className="cd-content-sub">Tạo bản sao lưu toàn bộ giữ liệu hệ thống để đảm bảo an toàn thông tin</p>

      {/* Backup card */}
      <div className="cd-backup-card">
        <div className="cd-backup-top">
          <div className="cd-backup-icon-box">
            <Database size={20} strokeWidth={1.5} />
          </div>
          <div className="cd-backup-info">
            <p className="cd-backup-title">Sao lưu thủ công</p>
            <p className="cd-backup-desc">
              Nhấn nút bên dưới để tạo bản sao lưu ngay lập tức. Dữ liệu sẽ được lưu trữ an toàn trên hệ thống
            </p>
          </div>
        </div>
        <button className="cd-backup-btn">
          <ShieldCheck size={15} strokeWidth={1.8} />
          Lưu thay đổi
        </button>
      </div>

      {/* History */}
      <div className="cd-history-title">
        <Clock size={16} strokeWidth={1.8} />
        Lịch sử sao lưu
      </div>
      <div className="cd-empty-state">
        <Database size={52} strokeWidth={1} />
        <p className="cd-empty-text">Chưa có lịch sử sao lưu nào</p>
      </div>
    </div>
  )
}

/* ---- Main ---- */
export default function CaiDat() {
  const [active, setActive] = useState('he-thong')

  return (
    <>
      <style>{css}</style>
      <div className="cd-layout">
        {/* Left panel */}
        <div className="cd-left-panel">
          <p className="cd-panel-title">Tùy chọn cài đặt</p>
          {MENU.map(item => (
            <div
              key={item.key}
              className={`cd-menu-item${active === item.key ? ' active' : ''}`}
              onClick={() => setActive(item.key)}
            >
              <div className="cd-menu-icon-box">
                <item.Icon size={17} strokeWidth={1.8} />
              </div>
              <div className="cd-menu-text">
                <p className="cd-menu-label">{item.label}</p>
                <p className="cd-menu-sub">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right panel */}
        <div className="cd-right-panel">
          {active === 'he-thong' && <HeThong />}
          {active === 'ngon-ngu' && <NgonNgu />}
          {active === 'sao-luu'  && <SaoLuu />}
        </div>
      </div>
    </>
  )
}
