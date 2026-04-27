import { useState } from 'react'
import { Search, Plus, Pencil, UserX, CheckCircle, X, ChevronDown } from 'lucide-react'

const css = `
  .nv-wrap {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  /* Toolbar */
  .nv-toolbar {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .nv-search-box {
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

  .nv-search-box:focus-within {
    border-color: var(--primary);
  }

  .nv-search-box input {
    border: none;
    outline: none;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    background: transparent;
    flex: 1;
  }

  .nv-search-box input::placeholder {
    color: rgba(0, 0, 0, 0.3);
  }

  /* Table */
  .nv-table-wrap {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
  }

  .nv-table {
    width: 100%;
    border-collapse: collapse;
  }

  .nv-table thead tr th {
    background: var(--primary);
    color: white;
    padding: 12px 16px;
    text-align: left;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
  }

  .nv-table tbody tr {
    cursor: pointer;
    transition: background 0.15s;
  }

  .nv-table tbody tr:hover {
    background: rgba(162, 98, 9, 0.06);
  }

  .nv-table tbody tr td {
    padding: 13px 16px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    font-size: 14px;
    color: #333;
  }

  .nv-table tbody tr:last-child td {
    border-bottom: none;
  }

  /* Modal overlay */
  .nv-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .nv-modal {
    background: white;
    border-radius: 12px;
    width: 480px;
    max-width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
  }

  .nv-modal-sm {
    width: 360px;
  }

  .nv-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 22px 0;
  }

  .nv-modal-title {
    font-size: 20px;
    font-weight: 800;
    color: #222;
  }

  .nv-modal-close {
    background: none;
    border: none;
    cursor: pointer;
    color: #888;
    display: flex;
    align-items: center;
    border-radius: 4px;
    padding: 2px;
    transition: color 0.2s;
  }

  .nv-modal-close:hover { color: #222; }

  .nv-modal-body {
    padding: 14px 22px 22px;
  }

  /* Badge row */
  .nv-badge-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 10px 0 14px;
  }

  .nv-section-badge {
    height: 32px;
    padding: 0 14px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    font-size: 13px;
    font-weight: 700;
    background: rgba(162, 98, 9, 0.15);
    color: var(--primary);
    white-space: nowrap;
  }

  .nv-icon-btn {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.2s;
  }

  .nv-icon-btn:hover { opacity: 0.8; }
  .nv-icon-btn-green { background: rgba(1, 193, 71, 0.15); color: #01c147; }
  .nv-icon-btn-red   { background: rgba(239, 68, 68, 0.15); color: #ef4444; }

  /* Time filter in badge row */
  .nv-time-filter {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 12px;
    border: 1px solid rgba(0, 0, 0, 0.18);
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    color: #555;
    background: white;
    cursor: pointer;
    white-space: nowrap;
    user-select: none;
    margin-left: auto;
  }

  /* 2-col field grid (create form) */
  .nv-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 12px;
  }

  /* 3-col field grid (detail) */
  .nv-grid-3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;
    margin-bottom: 12px;
  }

  /* 2-col stat grid */
  .nv-stat-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 4px;
  }

  /* Field: label + input/box */
  .nv-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .nv-field-label {
    font-size: 13px;
    color: #444;
    font-weight: 400;
  }

  .nv-field-box {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    padding: 9px 12px;
    font-size: 14px;
    color: #333;
    min-height: 38px;
  }

  .nv-field-input {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    padding: 9px 12px;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    outline: none;
    width: 100%;
    box-sizing: border-box;
    transition: border-color 0.2s;
    min-height: 38px;
  }

  .nv-field-input:focus {
    border-color: var(--primary);
  }

  .nv-field-select {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    padding: 0 12px;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    outline: none;
    width: 100%;
    box-sizing: border-box;
    height: 38px;
    background: white;
    cursor: pointer;
    transition: border-color 0.2s;
  }

  .nv-field-select:focus {
    border-color: var(--primary);
  }

  /* Stat number box */
  .nv-stat-box {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    padding: 9px 12px;
    font-size: 14px;
    color: #333;
    font-weight: 500;
    min-height: 38px;
  }

  /* Modal actions */
  .nv-modal-actions {
    display: flex;
    gap: 12px;
    margin-top: 18px;
    justify-content: center;
  }

  .nv-btn-cancel,
  .nv-btn-confirm {
    flex: 1;
    height: 42px;
    border: 1.5px solid var(--primary);
    border-radius: 8px;
    background: white;
    font-size: 15px;
    font-weight: 700;
    color: var(--primary);
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: all 0.2s;
  }

  .nv-btn-cancel:hover,
  .nv-btn-confirm:hover {
    background: var(--primary);
    color: white;
  }

  .nv-btn-close {
    height: 38px;
    padding: 0 20px;
    border: 1.5px solid var(--primary);
    border-radius: 8px;
    background: white;
    font-size: 14px;
    font-weight: 600;
    color: var(--primary);
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: all 0.2s;
  }

  .nv-btn-close:hover {
    background: var(--primary);
    color: white;
  }

  /* Delete */
  .nv-delete-body {
    padding: 32px 28px;
    text-align: center;
  }

  .nv-delete-title {
    font-size: 18px;
    font-weight: 700;
    color: #222;
    margin-bottom: 24px;
  }

  /* Success */
  .nv-success-body {
    padding: 36px 28px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .nv-success-circle {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    background: rgba(162, 98, 9, 0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary);
    margin-bottom: 4px;
  }

  .nv-success-title { font-size: 20px; font-weight: 800; color: #222; }
  .nv-success-msg   { font-size: 14px; color: #666; margin-bottom: 8px; }

  .nv-btn-continue {
    width: 100%;
    height: 42px;
    border: none;
    border-radius: 8px;
    background: var(--primary);
    font-size: 15px;
    font-weight: 700;
    color: white;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: opacity 0.2s;
  }

  .nv-btn-continue:hover { opacity: 0.88; }
`

const TRANG_THAI_OPTIONS = [
  { value: 'kich-hoat', label: 'Kích hoạt', color: '#01c147' },
  { value: 'vo-hieu',   label: 'Vô hiệu',   color: '#ef4444' },
]

const getTT = (val) => TRANG_THAI_OPTIONS.find(o => o.value === val) || {}

const INITIAL_LIST = [
  {
    id: 1, tenNV: 'Nguyễn Văn A', maNV: 'NV01', tenDangNhap: 'NVA',
    trangThai: 'kich-hoat', phongBan: 'KD01', ngayTao: '25/03/2025',
    sdt: '0356778925', email: 'NguyenA@gmail.com', chucVu: 'NVKD', ngaySinh: '01/01/1990',
    khLienHe: '15', hopDongKi: '10', tuVanThanhCong: '10', tyLeChuyenDoi: '76%',
  },
  {
    id: 2, tenNV: 'Nguyễn Văn A', maNV: 'NV02', tenDangNhap: 'NVA',
    trangThai: 'kich-hoat', phongBan: 'KD02', ngayTao: '25/03/2025',
    sdt: '0912345678', email: 'NguyenA2@gmail.com', chucVu: 'NVKD', ngaySinh: '15/05/1992',
    khLienHe: '12', hopDongKi: '8', tuVanThanhCong: '7', tyLeChuyenDoi: '65%',
  },
  {
    id: 3, tenNV: 'Nguyễn Văn A', maNV: 'NV03', tenDangNhap: 'NVA',
    trangThai: 'kich-hoat', phongBan: 'KD03', ngayTao: '25/03/2025',
    sdt: '0933221144', email: 'NguyenA3@gmail.com', chucVu: 'NVKD', ngaySinh: '20/03/1995',
    khLienHe: '8', hopDongKi: '5', tuVanThanhCong: '5', tyLeChuyenDoi: '62%',
  },
  {
    id: 4, tenNV: 'Nguyễn Văn A', maNV: 'NV04', tenDangNhap: 'NVA',
    trangThai: 'kich-hoat', phongBan: 'KD01', ngayTao: '25/03/2025',
    sdt: '0977665544', email: 'NguyenA4@gmail.com', chucVu: 'NVKD', ngaySinh: '10/07/1988',
    khLienHe: '20', hopDongKi: '15', tuVanThanhCong: '13', tyLeChuyenDoi: '80%',
  },
]

const EMPTY_FORM = {
  maNV: '', sdt: '', tenNV: '', email: '',
  ngaySinh: '', phongBan: '', chucVu: '', trangThai: '',
  tenDangNhap: '',
}

/* ---- Field helpers ---- */
function Field({ label, value, children }) {
  return (
    <div className="nv-field">
      <span className="nv-field-label">{label}</span>
      {children || <div className="nv-field-box">{value}</div>}
    </div>
  )
}

function Input({ label, value, onChange, placeholder }) {
  return (
    <div className="nv-field">
      <span className="nv-field-label">{label}</span>
      <input
        className="nv-field-input"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder || ''}
      />
    </div>
  )
}

/* ---- Create Modal ---- */
function CreateModal({ onClose, onCreate }) {
  const [f, setF] = useState({ ...EMPTY_FORM })
  const set = (k) => (v) => setF(p => ({ ...p, [k]: v }))

  return (
    <div className="nv-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="nv-modal">
        <div className="nv-modal-header">
          <span className="nv-modal-title">Tạo mới nhân viên</span>
          <button className="nv-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="nv-modal-body">
          <div className="nv-grid-2">
            <Input label="Mã NV"    value={f.maNV}    onChange={set('maNV')}    placeholder="VD: NV01" />
            <Input label="SDT"      value={f.sdt}      onChange={set('sdt')}      placeholder="Số điện thoại" />
          </div>
          <div className="nv-grid-2">
            <Input label="Họ và tên" value={f.tenNV}   onChange={set('tenNV')}   placeholder="Họ và tên" />
            <Input label="Email"     value={f.email}    onChange={set('email')}   placeholder="email@..." />
          </div>
          <div className="nv-grid-2">
            <Input label="Ngày sinh"  value={f.ngaySinh}  onChange={set('ngaySinh')}  placeholder="dd/mm/yyyy" />
            <Input label="Phòng Ban"  value={f.phongBan}  onChange={set('phongBan')}  placeholder="Phòng ban" />
          </div>
          <div className="nv-grid-2">
            <Input label="Chức vụ" value={f.chucVu} onChange={set('chucVu')} placeholder="Chức vụ" />
            <div className="nv-field">
              <span className="nv-field-label">Trạng thái</span>
              <select
                className="nv-field-select"
                value={f.trangThai}
                onChange={e => setF(p => ({ ...p, trangThai: e.target.value }))}
              >
                <option value="">Trạng thái</option>
                {TRANG_THAI_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="nv-modal-actions">
            <button className="nv-btn-cancel" onClick={onClose}>Hủy</button>
            <button className="nv-btn-confirm" onClick={() => onCreate(f)}>Xác nhận</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Detail Modal ---- */
function DetailModal({ item, onClose, onEdit, onDelete }) {
  return (
    <div className="nv-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="nv-modal">
        <div className="nv-modal-header">
          <span className="nv-modal-title">Chi tiết nhân viên</span>
        </div>
        <div className="nv-modal-body">
          {/* Thông tin nhân viên */}
          <div className="nv-badge-row">
            <div className="nv-section-badge">Thông tin nhân viên</div>
            <button className="nv-icon-btn nv-icon-btn-green" onClick={onEdit}>
              <Pencil size={15} strokeWidth={1.8} />
            </button>
            <button className="nv-icon-btn nv-icon-btn-red" onClick={onDelete}>
              <UserX size={15} strokeWidth={1.8} />
            </button>
          </div>

          <div className="nv-grid-3">
            <Field label="Mã NV"       value={item.maNV} />
            <Field label="Họ và tên"   value={item.tenNV} />
            <Field label="SDT"         value={item.sdt} />
          </div>
          <div className="nv-grid-3">
            <Field label="Chức vụ"     value={item.chucVu} />
            <Field label="Email"       value={item.email} />
            <Field label="Phòng Ban"   value={item.phongBan} />
          </div>

          {/* Hoạt động kinh doanh */}
          <div className="nv-badge-row">
            <div className="nv-section-badge">Hoạt động kinh doanh</div>
            <div className="nv-time-filter">
              <span>Thời gian</span>
              <ChevronDown size={14} />
            </div>
          </div>

          <div className="nv-stat-grid">
            <Field label="Khách hàng đã liên hệ" value={item.khLienHe} />
            <Field label="Hợp đồng đã kí"         value={item.hopDongKi} />
          </div>
          <div className="nv-stat-grid">
            <Field label="Tư vấn thành công"     value={item.tuVanThanhCong} />
            <Field label="Tỷ lệ chuyển đổi"      value={item.tyLeChuyenDoi} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Edit Modal ---- */
function EditModal({ item, onClose, onSave }) {
  const [f, setF] = useState({ ...item })
  const set = (k) => (v) => setF(p => ({ ...p, [k]: v }))

  return (
    <div className="nv-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="nv-modal">
        <div className="nv-modal-header">
          <span className="nv-modal-title">Sửa thông tin nhân viên</span>
        </div>
        <div className="nv-modal-body">
          <div className="nv-badge-row">
            <div className="nv-section-badge">Thông tin nhân viên</div>
          </div>

          <div className="nv-grid-3">
            <Input label="Mã NV"     value={f.maNV}   onChange={set('maNV')} />
            <Input label="Họ và tên" value={f.tenNV}  onChange={set('tenNV')} />
            <Input label="SDT"       value={f.sdt}    onChange={set('sdt')} />
          </div>
          <div className="nv-grid-3">
            <Input label="Chức vụ"   value={f.chucVu}    onChange={set('chucVu')} />
            <Input label="Email"     value={f.email}     onChange={set('email')} />
            <Input label="Phòng Ban" value={f.phongBan}  onChange={set('phongBan')} />
          </div>

          <div className="nv-badge-row">
            <div className="nv-section-badge">Hoạt động kinh doanh</div>
            <div className="nv-time-filter">
              <span>Thời gian</span>
              <ChevronDown size={14} />
            </div>
          </div>

          <div className="nv-stat-grid">
            <Input label="Khách hàng đã liên hệ" value={f.khLienHe}        onChange={set('khLienHe')} />
            <Input label="Hợp đồng đã kí"         value={f.hopDongKi}      onChange={set('hopDongKi')} />
          </div>
          <div className="nv-stat-grid">
            <Input label="Tư vấn thành công"     value={f.tuVanThanhCong}  onChange={set('tuVanThanhCong')} />
            <Input label="Tỷ lệ chuyển đổi"      value={f.tyLeChuyenDoi}   onChange={set('tyLeChuyenDoi')} />
          </div>

          <div className="nv-modal-actions">
            <button className="nv-btn-cancel" onClick={onClose}>Hủy</button>
            <button className="nv-btn-confirm" onClick={() => onSave(f)}>Xác nhận</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Delete Modal ---- */
function DeleteModal({ onCancel, onConfirm }) {
  return (
    <div className="nv-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onCancel() }}>
      <div className="nv-modal nv-modal-sm">
        <div className="nv-delete-body">
          <p className="nv-delete-title">Xóa thông tin nhân viên?</p>
          <div className="nv-modal-actions">
            <button className="nv-btn-cancel" onClick={onCancel}>Hủy</button>
            <button className="nv-btn-confirm" onClick={onConfirm}>Xác nhận</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Success Modal ---- */
function SuccessModal({ msg, onClose }) {
  return (
    <div className="nv-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="nv-modal nv-modal-sm">
        <div className="nv-success-body">
          <div className="nv-success-circle">
            <CheckCircle size={36} strokeWidth={1.8} />
          </div>
          <p className="nv-success-title">Thành công</p>
          <p className="nv-success-msg">{msg}</p>
          <button className="nv-btn-continue" onClick={onClose}>Tiếp tục</button>
        </div>
      </div>
    </div>
  )
}

/* ---- Main ---- */
export default function NhanVien() {
  const [list, setList] = useState(INITIAL_LIST)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [successMsg, setSuccessMsg] = useState('')

  const filtered = list.filter(nv =>
    nv.tenNV.toLowerCase().includes(search.toLowerCase()) ||
    nv.maNV.toLowerCase().includes(search.toLowerCase()) ||
    nv.tenDangNhap.toLowerCase().includes(search.toLowerCase())
  )

  const openDetail = (item) => {
    setSelected(item)
    setModal('detail')
  }

  const handleCreate = (f) => {
    const newItem = {
      id: Date.now(),
      tenNV: f.tenNV, maNV: f.maNV, tenDangNhap: f.maNV,
      trangThai: f.trangThai || 'kich-hoat',
      phongBan: f.phongBan, ngayTao: new Date().toLocaleDateString('vi-VN'),
      sdt: f.sdt, email: f.email, chucVu: f.chucVu, ngaySinh: f.ngaySinh,
      khLienHe: '0', hopDongKi: '0', tuVanThanhCong: '0', tyLeChuyenDoi: '0%',
    }
    setList(prev => [...prev, newItem])
    setSuccessMsg('Nhân viên đã được tạo thành công!')
    setModal('success')
  }

  const handleEdit = (f) => {
    setList(prev => prev.map(nv => nv.id === selected.id ? { ...nv, ...f } : nv))
    setSelected(prev => ({ ...prev, ...f }))
    setSuccessMsg('Cập nhật nhân viên thành công!')
    setModal('success')
  }

  const handleDelete = () => {
    setList(prev => prev.filter(nv => nv.id !== selected.id))
    setSuccessMsg('Đã xóa nhân viên thành công!')
    setModal('success')
  }

  const closeModal = () => {
    setModal(null)
    setSelected(null)
  }

  return (
    <>
      <style>{css}</style>
      <div className="nv-wrap">
        {/* Toolbar */}
        <div className="nv-toolbar">
          <div className="nv-search-box">
            <Search size={20} strokeWidth={1.5} style={{ color: 'rgba(0,0,0,0.4)', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Tìm kiếm theo danh mục, tên...."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="btn-primary" onClick={() => setModal('create')}>
            <Plus size={18} />
            Tạo mới
          </button>
        </div>

        {/* Table */}
        <div className="nv-table-wrap">
          <table className="nv-table">
            <thead>
              <tr>
                <th>Tên NV</th>
                <th>Mã NV</th>
                <th>Tên đăng nhập</th>
                <th>Trạng thái</th>
                <th>Phòng ban</th>
                <th>Ngày tạo</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(nv => {
                const tt = getTT(nv.trangThai)
                return (
                  <tr key={nv.id} onClick={() => openDetail(nv)}>
                    <td style={{ fontWeight: 500 }}>{nv.tenNV}</td>
                    <td>{nv.maNV}</td>
                    <td>{nv.tenDangNhap}</td>
                    <td style={{ color: tt.color, fontWeight: 600 }}>{tt.label}</td>
                    <td>{nv.phongBan}</td>
                    <td>{nv.ngayTao}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modal === 'create' && (
        <CreateModal onClose={closeModal} onCreate={handleCreate} />
      )}

      {modal === 'detail' && selected && (
        <DetailModal
          item={selected}
          onClose={closeModal}
          onEdit={() => setModal('edit')}
          onDelete={() => setModal('delete')}
        />
      )}

      {modal === 'edit' && selected && (
        <EditModal
          item={selected}
          onClose={() => setModal('detail')}
          onSave={handleEdit}
        />
      )}

      {modal === 'delete' && selected && (
        <DeleteModal
          onCancel={() => setModal('detail')}
          onConfirm={handleDelete}
        />
      )}

      {modal === 'success' && (
        <SuccessModal msg={successMsg} onClose={closeModal} />
      )}
    </>
  )
}
