import { useState, useRef, useEffect } from 'react'
import { Search, ChevronDown, Plus } from 'lucide-react'

const css = `
  .pv-wrap {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .pv-toolbar {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .pv-time-filter {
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

  .pv-time-filter:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .pv-search-box {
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

  .pv-search-box:focus-within {
    border-color: var(--primary);
  }

  .pv-search-box input {
    border: none;
    outline: none;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    background: transparent;
    flex: 1;
  }

  .pv-search-box input::placeholder {
    color: rgba(0, 0, 0, 0.3);
  }

  .pv-table-container {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
  }

  .pv-table {
    width: 100%;
    border-collapse: collapse;
  }

  .pv-table thead tr th {
    background: var(--primary);
    color: white;
    padding: 12px 16px;
    text-align: left;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    border-right: 1px solid rgba(255, 255, 255, 0.2);
  }

  .pv-table thead tr th:last-child {
    border-right: none;
  }

  .pv-table tbody tr td {
    padding: 14px 16px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
    border-right: 1px solid rgba(0, 0, 0, 0.08);
    vertical-align: top;
    font-size: 14px;
    color: #333;
  }

  .pv-table tbody tr td:last-child {
    border-right: none;
  }

  .pv-table tbody tr:last-child td {
    border-bottom: none;
  }

  .pv-stt {
    text-align: center !important;
    font-weight: 600;
    vertical-align: middle !important;
  }

  .pv-mo-ta-title {
    font-size: 14px;
    font-weight: 600;
    color: #222;
    margin-bottom: 6px;
  }

  .pv-mo-ta-bullets {
    list-style: disc;
    padding-left: 18px;
    margin-bottom: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .pv-mo-ta-bullets li {
    font-size: 13px;
    color: #444;
  }

  .pv-mo-ta-dates {
    font-size: 12px;
    color: rgba(0, 0, 0, 0.5);
    display: flex;
    gap: 20px;
    margin-top: 4px;
  }

  .pv-mid-cell {
    vertical-align: middle !important;
  }

  /* Dropdown */
  .pv-dd-wrap {
    position: relative;
    width: 100%;
  }

  .pv-dropdown-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    height: 36px;
    padding: 0 12px;
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    color: #555;
    background: white;
    cursor: pointer;
    width: 100%;
    font-family: 'Inter', sans-serif;
    transition: border-color 0.2s;
  }

  .pv-dropdown-btn:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .pv-dropdown-btn.open {
    border-color: var(--primary);
    color: var(--primary);
  }

  .pv-dd-menu {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    z-index: 100;
    overflow: hidden;
  }

  .pv-dd-item {
    padding: 9px 14px;
    font-size: 13px;
    font-weight: 500;
    color: #333;
    cursor: pointer;
    transition: background 0.15s;
  }

  .pv-dd-item:hover {
    background: var(--primary-light);
    color: var(--primary);
  }

  .pv-dd-item.selected {
    background: rgba(162, 98, 9, 0.08);
    color: var(--primary);
    font-weight: 600;
  }

  /* Status badges */
  .pv-badge-green {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 36px;
    padding: 0 12px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    background: rgba(1, 193, 71, 0.15);
    color: #01c147;
    width: 100%;
  }

  .pv-badge-red {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 36px;
    padding: 0 12px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    background: rgba(239, 68, 68, 0.15);
    color: #ef4444;
    width: 100%;
  }
`

const ASSIGNEE_OPTIONS = ['Mai Anh', 'Lê Trang']
const STATUS_OPTIONS = [
  { value: 'hoan-thanh',    label: 'Hoàn thành'     },
  { value: 'dang-thuc-hien', label: 'Đang thực hiện' },
]

function Dropdown({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const label = value
    ? (typeof value === 'string' ? value : options.find(o => o.value === value)?.label)
    : placeholder

  return (
    <div className="pv-dd-wrap" ref={ref}>
      <button
        className={`pv-dropdown-btn${open ? ' open' : ''}`}
        onClick={() => setOpen(o => !o)}
      >
        <span>{label}</span>
        <ChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>
      {open && (
        <div className="pv-dd-menu">
          {options.map((opt, i) => {
            const optVal = typeof opt === 'string' ? opt : opt.value
            const optLabel = typeof opt === 'string' ? opt : opt.label
            const isSelected = value === optVal
            return (
              <div
                key={i}
                className={`pv-dd-item${isSelected ? ' selected' : ''}`}
                onClick={() => { onChange(optVal); setOpen(false) }}
              >
                {optLabel}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function StatusDisplay({ status, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  if (!status) {
    return (
      <div className="pv-dd-wrap" ref={ref}>
        <button
          className={`pv-dropdown-btn${open ? ' open' : ''}`}
          onClick={() => setOpen(o => !o)}
        >
          <span>Trạng thái</span>
          <ChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
        </button>
        {open && (
          <div className="pv-dd-menu">
            {STATUS_OPTIONS.map(opt => (
              <div
                key={opt.value}
                className="pv-dd-item"
                onClick={() => { onChange(opt.value); setOpen(false) }}
              >
                {opt.label}
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (status === 'hoan-thanh') {
    return (
      <div className="pv-dd-wrap" ref={ref}>
        <div className="pv-badge-green" style={{ cursor: 'pointer' }} onClick={() => setOpen(o => !o)}>
          Hoàn thành
        </div>
        {open && (
          <div className="pv-dd-menu">
            {STATUS_OPTIONS.map(opt => (
              <div
                key={opt.value}
                className={`pv-dd-item${status === opt.value ? ' selected' : ''}`}
                onClick={() => { onChange(opt.value); setOpen(false) }}
              >
                {opt.label}
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (status === 'dang-thuc-hien') {
    return (
      <div className="pv-dd-wrap" ref={ref}>
        <div className="pv-badge-red" style={{ cursor: 'pointer' }} onClick={() => setOpen(o => !o)}>
          Đang thực hiện
        </div>
        {open && (
          <div className="pv-dd-menu">
            {STATUS_OPTIONS.map(opt => (
              <div
                key={opt.value}
                className={`pv-dd-item${status === opt.value ? ' selected' : ''}`}
                onClick={() => { onChange(opt.value); setOpen(false) }}
              >
                {opt.label}
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return null
}

const INITIAL_TASKS = [
  {
    id: 1,
    title: 'Tư vấn sản phẩm/dịch vụ cho khách hàng',
    khachHang: 'Nguyễn T',
    email: 'NT@gmail.com',
    trangThaiKH: 'Chưa liên hệ',
    canLam: 'Gọi điện tư vấn và ghi lại ý kiến của khách',
    ngayBatDau: '08/02/2003',
    ngayKetThuc: '12/02/2003',
    phuTrach: null,
    trangThai: null,
  },
  {
    id: 2,
    title: 'Gửi email giới thiệu sản phẩm',
    khachHang: 'Nguyễn T',
    email: 'NT@gmail.com',
    trangThaiKH: 'Chưa liên hệ',
    canLam: 'Gửi email giới thiệu sản phẩm, theo dõi phản hồi từ khách hàng',
    ngayBatDau: '08/02/2003',
    ngayKetThuc: '12/02/2003',
    phuTrach: 'Mai Anh',
    trangThai: 'hoan-thanh',
  },
  {
    id: 3,
    title: 'Hẹn gặp trực tiếp để trao đổi về sản phẩm',
    khachHang: 'Nguyễn T',
    email: 'NT@gmail.com',
    trangThaiKH: 'Chưa liên hệ',
    canLam: 'Liên hệ gặp mặt trực tiếp, thảo luận về sản phẩm',
    ngayBatDau: '08/02/2003',
    ngayKetThuc: '12/02/2003',
    phuTrach: 'Lê Trang',
    trangThai: 'dang-thuc-hien',
  },
]

export default function PhanViec() {
  const [search, setSearch] = useState('')
  const [tasks, setTasks] = useState(INITIAL_TASKS)

  const updateTask = (id, field, value) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, [field]: value } : t))
  }

  const filtered = tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <style>{css}</style>
      <div className="pv-wrap">
        {/* Toolbar */}
        <div className="pv-toolbar">
          <div className="pv-time-filter">
            <span>Thời gian</span>
            <ChevronDown size={16} />
          </div>
          <div className="pv-search-box">
            <Search size={20} strokeWidth={1.5} style={{ color: 'rgba(0,0,0,0.4)', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Tìm kiếm theo danh mục, tên...."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="btn-primary">
            <Plus size={18} />
            Tạo mới
          </button>
        </div>

        {/* Table */}
        <div className="pv-table-container">
          <table className="pv-table">
            <thead>
              <tr>
                <th style={{ width: 56, textAlign: 'center' }}>STT</th>
                <th>Mô tả</th>
                <th style={{ width: 170 }}>Người phụ trách</th>
                <th style={{ width: 170 }}>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((task, i) => (
                <tr key={task.id}>
                  <td className="pv-stt">{i + 1}</td>
                  <td>
                    <p className="pv-mo-ta-title">{task.title}</p>
                    <ul className="pv-mo-ta-bullets">
                      <li>Tên khách hàng : {task.khachHang}</li>
                      <li>Email : {task.email}</li>
                      <li>Trạng thái : {task.trangThaiKH}</li>
                      <li>Cần làm : {task.canLam}</li>
                    </ul>
                    <div className="pv-mo-ta-dates">
                      <span>Ngày bắt đầu : {task.ngayBatDau}</span>
                      <span>Ngày kết thúc : {task.ngayKetThuc}</span>
                    </div>
                  </td>
                  <td className="pv-mid-cell">
                    <Dropdown
                      value={task.phuTrach}
                      onChange={val => updateTask(task.id, 'phuTrach', val)}
                      options={ASSIGNEE_OPTIONS}
                      placeholder="Chọn"
                    />
                  </td>
                  <td className="pv-mid-cell">
                    <StatusDisplay
                      status={task.trangThai}
                      onChange={val => updateTask(task.id, 'trangThai', val)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
