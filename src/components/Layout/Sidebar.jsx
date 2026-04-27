import { NavLink } from 'react-router-dom'
import { Home, Users, BookOpen, FileText, User, Lock } from 'lucide-react'

const css = `
  .sidebar {
    width: var(--sidebar-width);
    min-width: var(--sidebar-width);
    height: 100vh;
    background: var(--white);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    z-index: 10;
    box-shadow: 2px 0 8px rgba(0,0,0,0.06);
  }

  .sidebar-logo {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 20px 16px 16px;
    flex-shrink: 0;
    border-bottom: 1px solid rgba(162,98,9,0.1);
    margin-bottom: 8px;
  }

  .sidebar-logo-text {
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    font-size: 20px;
    color: var(--primary);
    line-height: 1;
    white-space: nowrap;
    letter-spacing: 0.5px;
  }

  .sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 0 10px 16px;
    overflow-y: auto;
    flex: 1;
  }

  .sidebar-nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 46px;
    padding: 0 14px;
    border-radius: 8px;
    color: var(--text-secondary);
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    transition: background 0.15s, color 0.15s;
    white-space: nowrap;
  }

  .sidebar-nav-item:hover {
    background: var(--primary-light);
    color: var(--primary);
  }

  .sidebar-nav-item.active {
    background: var(--primary-light);
    color: var(--primary);
    font-weight: 600;
  }

  .sidebar-nav-item .nav-label {
    flex: 1;
  }
`

const NAV_ITEMS = [
  { path: '/dashboard',  icon: Home,     label: 'Trang chủ'  },
  { path: '/khach-hang', icon: Users,    label: 'Khách hàng' },
  { path: '/san-pham',   icon: BookOpen, label: 'Sản phẩm'   },
  { path: '/hop-dong',   icon: FileText, label: 'Hợp đồng'   },
  { path: '/nhan-vien',  icon: User,     label: 'Nhân viên'  },
  { path: '/cai-dat',    icon: Lock,     label: 'Cài đặt'    },
]

export default function Sidebar() {
  return (
    <>
      <style>{css}</style>
      <aside className="sidebar">
        {/* Logo */}
        <div className="sidebar-logo">
          <svg width="28" height="28" viewBox="0 0 45 43" fill="none">
            <rect x="2" y="2" width="41" height="39" rx="4" stroke="#a26209" strokeWidth="3" fill="none" />
            <path d="M10 14h25M10 21h25M10 28h16" stroke="#a26209" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="sidebar-logo-text">TECHDECOR</span>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ path, icon: Icon, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `sidebar-nav-item${isActive ? ' active' : ''}`
              }
            >
              <Icon size={20} strokeWidth={1.8} />
              <span className="nav-label">{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}
