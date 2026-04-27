import { useNavigate } from 'react-router-dom'
import { User, Mail, Phone, Briefcase, CalendarDays, ShieldCheck, Clock, LogOut } from 'lucide-react'

const css = `
  .tk-layout {
    display: grid;
    grid-template-columns: 210px 1fr;
    gap: 16px;
    align-items: start;
  }

  /* --- Badge button --- */
  .tk-badge-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 36px;
    padding: 0 16px;
    border-radius: 8px;
    border: none;
    background: var(--primary);
    color: white;
    font-size: 13px;
    font-weight: 700;
    cursor: default;
    font-family: 'Inter', sans-serif;
    margin-bottom: 16px;
  }

  /* --- Left card --- */
  .tk-left-card {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .tk-avatar-wrap {
    position: relative;
    margin-bottom: 4px;
  }

  .tk-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: var(--primary-light);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    font-weight: 800;
    color: var(--primary);
    border: 2px solid rgba(162,98,9,0.25);
  }

  .tk-online-dot {
    position: absolute;
    bottom: 4px;
    right: 4px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #01c147;
    border: 2px solid white;
  }

  .tk-name {
    font-size: 16px;
    font-weight: 700;
    color: #222;
  }

  .tk-role {
    font-size: 13px;
    color: #888;
    margin-top: -4px;
  }

  .tk-status-badge {
    display: flex;
    align-items: center;
    gap: 5px;
    height: 26px;
    padding: 0 12px;
    border-radius: 13px;
    background: rgba(1,193,71,0.12);
    font-size: 12px;
    font-weight: 600;
    color: #01c147;
    margin-top: 2px;
  }

  .tk-status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #01c147;
  }

  .tk-divider {
    width: 100%;
    height: 1px;
    background: rgba(0,0,0,0.08);
    margin: 6px 0;
  }

  .tk-stat-label {
    font-size: 12px;
    color: #999;
    font-weight: 500;
    align-self: flex-start;
  }

  .tk-stat-box {
    width: 100%;
    border: 1px solid rgba(0,0,0,0.1);
    border-radius: 8px;
    padding: 10px 14px;
    margin-bottom: 8px;
  }

  .tk-stat-box-label {
    font-size: 11px;
    color: #aaa;
    margin-bottom: 2px;
  }

  .tk-stat-number {
    font-size: 24px;
    font-weight: 800;
    color: #222;
    line-height: 1;
    margin-bottom: 2px;
  }

  .tk-stat-sub {
    font-size: 12px;
    color: #bbb;
  }

  .tk-stat-text {
    font-size: 15px;
    font-weight: 700;
    color: var(--primary);
  }

  /* --- Right column --- */
  .tk-right-col {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .tk-card {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    padding: 20px 22px;
  }

  /* Info rows */
  .tk-info-row {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid rgba(0,0,0,0.06);
  }

  .tk-info-row:last-child { border-bottom: none; }

  .tk-info-icon {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--primary-light);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary);
    flex-shrink: 0;
  }

  .tk-info-text { flex: 1; min-width: 0; }

  .tk-info-field-label {
    font-size: 10px;
    font-weight: 600;
    color: #bbb;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 2px;
  }

  .tk-info-value {
    font-size: 14px;
    font-weight: 600;
    color: #222;
  }

  /* Status card */
  .tk-status-title {
    font-size: 15px;
    font-weight: 700;
    color: #222;
    margin-bottom: 2px;
  }

  .tk-status-sub {
    font-size: 12px;
    color: #aaa;
    margin-bottom: 14px;
  }

  .tk-status-row {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
  }

  .tk-status-item {
    border-radius: 8px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .tk-status-item-label {
    font-size: 11px;
    font-weight: 600;
    color: white;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .tk-status-item-value {
    font-size: 12px;
    font-weight: 500;
    color: white;
    opacity: 0.85;
  }

  .tk-status-green  { background: #01c147; }
  .tk-status-orange { background: var(--primary); }
  .tk-status-gray   { background: #aaa; }

  /* Logout */
  .tk-logout-row {
    display: flex;
    justify-content: flex-end;
    margin-top: 4px;
  }

  .tk-logout-btn {
    display: flex;
    align-items: center;
    gap: 8px;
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

  .tk-logout-btn:hover { opacity: 0.88; }
`

const INFO_ROWS = [
  { Icon: User,        label: 'HỌ VÀ TÊN',       value: 'Tomas' },
  { Icon: Mail,        label: 'ĐỊA CHỈ EMAIL',    value: 'Tomas@gmail.com' },
  { Icon: Phone,       label: 'SỐ ĐIỆN THOẠI',    value: '+ 84 123 345 567' },
  { Icon: Briefcase,   label: 'PHÒNG BAN',         value: 'Phòng Kinh Doanh' },
  { Icon: CalendarDays,label: 'Ngày đăng ký',     value: '15 tháng 3, 2023' },
]

export default function TaiKhoan() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('rememberMe')
    navigate('/login', { replace: true })
  }

  return (
    <>
      <style>{css}</style>

      <button className="tk-badge-btn">
        <User size={15} strokeWidth={1.8} />
        Thông tin tài khoản
      </button>

      <div className="tk-layout">
        {/* Left: Profile card */}
        <div className="tk-left-card">
          <div className="tk-avatar-wrap">
            <div className="tk-avatar">T</div>
            <div className="tk-online-dot" />
          </div>
          <p className="tk-name">Tomas</p>
          <p className="tk-role">Nhân viên kinh doanh</p>
          <div className="tk-status-badge">
            <div className="tk-status-dot" />
            Đang hoạt động
          </div>

          <div className="tk-divider" />
          <p className="tk-stat-label">Thống kê</p>

          <div className="tk-stat-box">
            <p className="tk-stat-box-label">Ngày tham gia</p>
            <p className="tk-stat-number">1123</p>
            <p className="tk-stat-sub">ngày trước</p>
          </div>

          <div className="tk-stat-box" style={{ marginBottom: 0 }}>
            <p className="tk-stat-box-label">Phòng ban</p>
            <p className="tk-stat-text">Phòng Kinh Doanh</p>
          </div>
        </div>

        {/* Right: info + status */}
        <div className="tk-right-col">
          {/* Info card */}
          <div className="tk-card">
            {INFO_ROWS.map(({ Icon, label, value }) => (
              <div key={label} className="tk-info-row">
                <div className="tk-info-icon">
                  <Icon size={15} strokeWidth={1.8} />
                </div>
                <div className="tk-info-text">
                  <p className="tk-info-field-label">{label}</p>
                  <p className="tk-info-value">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Status card */}
          <div className="tk-card">
            <p className="tk-status-title">Trạng thái tài khoản</p>
            <p className="tk-status-sub">Thông tin bảo mật và xác thực</p>
            <div className="tk-status-row">
              <div className="tk-status-item tk-status-green">
                <div className="tk-status-item-label">
                  <Clock size={12} strokeWidth={2} />
                  Email xác thực
                </div>
                <p className="tk-status-item-value">Đã xác minh</p>
              </div>
              <div className="tk-status-item tk-status-orange">
                <div className="tk-status-item-label">
                  <ShieldCheck size={12} strokeWidth={2} />
                  Bảo mật
                </div>
                <p className="tk-status-item-value">Đã kích hoạt</p>
              </div>
              <div className="tk-status-item tk-status-gray">
                <div className="tk-status-item-label">
                  <Clock size={12} strokeWidth={2} />
                  Lần đăng nhập
                </div>
                <p className="tk-status-item-value">Hôm nay, 08:00</p>
              </div>
            </div>
          </div>

          {/* Logout */}
          <div className="tk-logout-row">
            <button className="tk-logout-btn" onClick={handleLogout}>
              <LogOut size={16} strokeWidth={1.8} />
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
