import { useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bell, Search, MessageSquare, CheckCheck } from 'lucide-react'

const NOTIFS = [
  { id: 1, title: 'Cập nhật hợp đồng',   sub: 'Hợp đồng #HD123 chưa được cập nhật thông tin', date: '10/04/2026' },
  { id: 2, title: 'Báo cáo tháng',        sub: 'Báo cáo doanh thu tháng 3 đã được tạo',        date: '10/04/2026' },
  { id: 3, title: 'Cuộc họp team CSKH',   sub: 'Sáng mai 11/04/2026 - 9h00',                   date: '10/04/2026' },
  { id: 4, title: 'Cập nhật hợp đồng',   sub: 'Hợp đồng #HD123 chưa được cập nhật thông tin', date: '10/04/2026' },
  { id: 5, title: 'Báo cáo tháng',        sub: 'Báo cáo doanh thu tháng 3 đã được tạo',        date: '10/04/2026' },
  { id: 6, title: 'Cuộc họp team CSKH',   sub: 'Sáng mai 11/04/2026 - 9h00',                   date: '10/04/2026' },
]

const css = `
  .header {
    height: var(--header-height);
    background: var(--white);
    display: flex;
    align-items: center;
    padding: 0 24px;
    gap: 16px;
    flex-shrink: 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
  }

  .header-left { flex: 1; min-width: 0; }

  .header-title {
    font-size: 22px;
    font-weight: 800;
    color: var(--primary);
    white-space: nowrap;
    line-height: 1.2;
  }

  .header-subtitle {
    font-size: 12px;
    font-weight: 400;
    color: rgba(0,0,0,0.45);
    white-space: nowrap;
    margin-top: 1px;
  }

  .header-search-box {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--bg);
    border-radius: 8px;
    height: 38px;
    padding: 0 14px;
    width: 340px;
    min-width: 200px;
    flex-shrink: 0;
    transition: box-shadow 0.2s;
  }

  .header-search-box:focus-within {
    box-shadow: 0 0 0 2px rgba(162,98,9,0.2);
  }

  .header-search-box input {
    border: none;
    background: transparent;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    outline: none;
    flex: 1;
    min-width: 0;
  }

  .header-search-box input::placeholder { color: rgba(0,0,0,0.3); }
  .header-search-icon { color: rgba(0,0,0,0.35); flex-shrink: 0; }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
  }

  .header-icon-btn {
    width: 34px;
    height: 34px;
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    border-radius: 8px;
    transition: background 0.2s, color 0.2s;
    position: relative;
  }

  .header-icon-btn:hover {
    background: var(--bg);
    color: var(--primary);
  }

  .header-divider {
    width: 1px;
    height: 24px;
    background: rgba(0,0,0,0.1);
    margin: 0 6px;
    flex-shrink: 0;
  }

  .header-user {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 8px;
    transition: background 0.2s;
  }

  .header-user:hover { background: var(--bg); }

  .header-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--primary-light);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 13px;
    color: var(--primary);
    border: 1.5px solid rgba(162,98,9,0.3);
    flex-shrink: 0;
  }

  .header-username {
    font-size: 13px;
    font-weight: 600;
    color: #222;
  }

  /* Notif wrap */
  .header-notif-wrap {
    position: relative;
  }

  /* Notification dropdown */
  .notif-dropdown {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    width: 320px;
    background: white;
    border-radius: 14px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.16);
    z-index: 500;
    overflow: hidden;
    max-height: 480px;
    display: flex;
    flex-direction: column;
  }

  .notif-header {
    padding: 18px 20px 10px;
    flex-shrink: 0;
  }

  .notif-title {
    font-size: 22px;
    font-weight: 800;
    color: var(--primary);
    margin-bottom: 10px;
  }

  .notif-tabs {
    display: flex;
    gap: 8px;
  }

  .notif-tab {
    height: 28px;
    padding: 0 14px;
    border-radius: 14px;
    border: 1px solid rgba(0,0,0,0.15);
    background: white;
    font-size: 13px;
    font-weight: 500;
    color: #555;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: all 0.15s;
  }

  .notif-tab.active {
    background: rgba(162,98,9,0.1);
    border-color: var(--primary);
    color: var(--primary);
    font-weight: 600;
  }

  .notif-list {
    overflow-y: auto;
    flex: 1;
  }

  .notif-item {
    padding: 12px 20px;
    border-top: 1px solid rgba(0,0,0,0.07);
  }

  .notif-item-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 3px;
  }

  .notif-item-title {
    font-size: 14px;
    font-weight: 700;
    color: #111;
  }

  .notif-item-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    flex-shrink: 0;
  }

  .notif-item-date {
    font-size: 12px;
    color: #aaa;
    white-space: nowrap;
  }

  .notif-item-sub {
    font-size: 13px;
    color: #777;
    line-height: 1.4;
  }
`

const PAGE_META = {
  '/dashboard':    { title: 'Trang chủ',  subtitle: 'Chào mừng bạn đến với hệ thống quản lý TECHDECOR' },
  '/khach-hang':   { title: 'Khách hàng', subtitle: 'Quản lý danh sách khách hàng' },
  '/san-pham':     { title: 'Sản phẩm',   subtitle: 'Quản lý sản phẩm và danh mục' },
  '/hop-dong':     { title: 'Hợp đồng',   subtitle: 'Quản lý hợp đồng' },
  '/nhan-vien':    { title: 'Nhân viên',  subtitle: 'Quản lý nhân viên' },
  '/cai-dat':      { title: 'Cài đặt',    subtitle: 'Cài đặt hệ thống' },
  '/tai-khoan':    { title: 'Tài khoản',  subtitle: 'Chào mừng bạn đến với hệ thống quản lý TECHDECOR' },
}

export default function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const rootPath = '/' + pathname.split('/')[1]
  const meta = PAGE_META[rootPath] || { title: 'TECHDECOR', subtitle: '' }

  const [notifOpen, setNotifOpen] = useState(false)
  const [notifTab, setNotifTab] = useState('all')
  const notifRef = useRef(null)

  useEffect(() => {
    function handler(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <>
      <style>{css}</style>
      <header className="header">
        <div className="header-left">
          <h1 className="header-title">{meta.title}</h1>
          <p className="header-subtitle">{meta.subtitle}</p>
        </div>

        <div className="header-search-box">
          <Search size={16} strokeWidth={1.8} className="header-search-icon" />
          <input type="text" placeholder="Tìm kiếm..." />
        </div>

        <div className="header-actions">
          {/* Bell with notification dropdown */}
          <div className="header-notif-wrap" ref={notifRef}>
            <button
              className="header-icon-btn"
              onClick={() => setNotifOpen(o => !o)}
            >
              <Bell size={18} strokeWidth={1.8} />
            </button>

            {notifOpen && (
              <div className="notif-dropdown">
                <div className="notif-header">
                  <p className="notif-title">Thông báo</p>
                  <div className="notif-tabs">
                    <button
                      className={`notif-tab${notifTab === 'all' ? ' active' : ''}`}
                      onClick={() => setNotifTab('all')}
                    >
                      Tất cả
                    </button>
                    <button
                      className={`notif-tab${notifTab === 'unread' ? ' active' : ''}`}
                      onClick={() => setNotifTab('unread')}
                    >
                      Chưa đọc
                    </button>
                  </div>
                </div>
                <div className="notif-list">
                  {NOTIFS.map(n => (
                    <div key={n.id} className="notif-item">
                      <div className="notif-item-top">
                        <span className="notif-item-title">{n.title}</span>
                        <div className="notif-item-right">
                          <span className="notif-item-date">{n.date}</span>
                          <CheckCheck size={14} strokeWidth={2} style={{ color: '#01c147' }} />
                        </div>
                      </div>
                      <p className="notif-item-sub">{n.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Chat */}
          <button
            className="header-icon-btn"
            onClick={() => navigate('/tro-chuyen')}
          >
            <MessageSquare size={18} strokeWidth={1.8} />
          </button>

          <div className="header-divider" />

          {/* User */}
          <div className="header-user" onClick={() => navigate('/tai-khoan')}>
            <div className="header-avatar">T</div>
            <span className="header-username">Tomas</span>
          </div>
        </div>
      </header>
    </>
  )
}
