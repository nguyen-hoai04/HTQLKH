import { useState } from 'react'
import { Search, Plus, Pencil, UserX, CheckCircle, X } from 'lucide-react'

const css = `
  .hd-wrap {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  /* Toolbar */
  .hd-toolbar {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .hd-search-box {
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

  .hd-search-box:focus-within {
    border-color: var(--primary);
  }

  .hd-search-box input {
    border: none;
    outline: none;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    background: transparent;
    flex: 1;
  }

  .hd-search-box input::placeholder {
    color: rgba(0, 0, 0, 0.3);
  }

  /* Table */
  .hd-table-wrap {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
  }

  .hd-table {
    width: 100%;
    border-collapse: collapse;
  }

  .hd-table thead tr th {
    background: var(--primary);
    color: white;
    padding: 12px 16px;
    text-align: left;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
  }

  .hd-table tbody tr {
    cursor: pointer;
    transition: background 0.15s;
  }

  .hd-table tbody tr:hover {
    background: rgba(162, 98, 9, 0.06);
  }

  .hd-table tbody tr td {
    padding: 13px 16px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    font-size: 14px;
    color: #333;
  }

  .hd-table tbody tr:last-child td {
    border-bottom: none;
  }

  /* Modal overlay */
  .hd-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .hd-modal {
    background: white;
    border-radius: 12px;
    width: 600px;
    max-width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
  }

  .hd-modal-sm {
    width: 380px;
  }

  .hd-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 22px 0;
    margin-bottom: 4px;
  }

  .hd-modal-title {
    font-size: 20px;
    font-weight: 800;
    color: #222;
  }

  .hd-modal-close {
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

  .hd-modal-close:hover { color: #222; }

  .hd-modal-body {
    padding: 12px 22px 22px;
  }

  /* Badge section header */
  .hd-badge-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 14px 0 12px;
  }

  .hd-section-badge {
    height: 32px;
    padding: 0 14px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    font-size: 13px;
    font-weight: 700;
    background: rgba(162, 98, 9, 0.15);
    color: var(--primary);
  }

  .hd-icon-btn {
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

  .hd-icon-btn:hover { opacity: 0.8; }

  .hd-icon-btn-green { background: rgba(1, 193, 71, 0.15); color: #01c147; }
  .hd-icon-btn-red   { background: rgba(239, 68, 68, 0.15); color: #ef4444; }

  /* Field grids */
  .hd-grid-3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
    margin-bottom: 10px;
  }

  .hd-grid-4 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 10px;
    margin-bottom: 10px;
  }

  /* Field: label + box */
  .hd-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .hd-field-label {
    font-size: 12px;
    color: #666;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .hd-field-box {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 6px;
    padding: 8px 10px;
    font-size: 13px;
    color: #333;
    background: white;
    min-height: 34px;
  }

  .hd-field-input {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 6px;
    padding: 8px 10px;
    font-size: 13px;
    font-family: 'Inter', sans-serif;
    color: #333;
    outline: none;
    width: 100%;
    box-sizing: border-box;
    transition: border-color 0.2s;
    min-height: 34px;
  }

  .hd-field-input:focus {
    border-color: var(--primary);
  }

  .hd-field-select {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 6px;
    padding: 0 10px;
    font-size: 13px;
    font-family: 'Inter', sans-serif;
    color: #333;
    outline: none;
    width: 100%;
    box-sizing: border-box;
    height: 34px;
    background: white;
    cursor: pointer;
    transition: border-color 0.2s;
  }

  .hd-field-select:focus {
    border-color: var(--primary);
  }

  /* Mô tả row */
  .hd-mota-row {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-top: 4px;
  }

  .hd-mota-label {
    font-size: 13px;
    font-weight: 600;
    color: #444;
    flex-shrink: 0;
    min-width: 56px;
    line-height: 1.4;
    padding-top: 2px;
  }

  .hd-mota-value {
    font-size: 13px;
    color: #555;
    flex: 1;
    line-height: 1.5;
    font-style: italic;
  }

  .hd-mota-input {
    flex: 1;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 6px;
    padding: 8px 10px;
    font-size: 13px;
    font-family: 'Inter', sans-serif;
    color: #333;
    outline: none;
    resize: vertical;
    min-height: 56px;
    box-sizing: border-box;
    transition: border-color 0.2s;
  }

  .hd-mota-input:focus {
    border-color: var(--primary);
  }

  /* Modal actions */
  .hd-modal-actions {
    display: flex;
    gap: 12px;
    margin-top: 18px;
    justify-content: center;
  }

  .hd-btn-cancel,
  .hd-btn-confirm {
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

  .hd-btn-cancel:hover,
  .hd-btn-confirm:hover {
    background: var(--primary);
    color: white;
  }

  .hd-btn-close {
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

  .hd-btn-close:hover {
    background: var(--primary);
    color: white;
  }

  /* Delete modal */
  .hd-delete-body {
    padding: 32px 28px;
    text-align: center;
  }

  .hd-delete-title {
    font-size: 18px;
    font-weight: 700;
    color: #222;
    margin-bottom: 24px;
  }

  /* Success modal */
  .hd-success-body {
    padding: 36px 28px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .hd-success-circle {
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

  .hd-success-title {
    font-size: 20px;
    font-weight: 800;
    color: #222;
  }

  .hd-success-msg {
    font-size: 14px;
    color: #666;
    margin-bottom: 8px;
  }

  .hd-btn-continue {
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

  .hd-btn-continue:hover { opacity: 0.88; }
`

const TRANG_THAI_OPTIONS = [
  { value: 'dang-tien-hanh', label: 'Đang tiến hành', color: '#d78e3b' },
  { value: 'da-ky',          label: 'Đã ký',           color: '#ef4444' },
  { value: 'chua-bat-dau',   label: 'Chưa bắt đầu',   color: '#01c147' },
]

const getTrangThai = (val) => TRANG_THAI_OPTIONS.find(o => o.value === val) || {}

const INITIAL_LIST = [
  {
    id: 1, maHD: 'HD 01',
    tenHD: 'HD - CC vời hoa sen', khachHang: 'Công ty ACP', phuTrach: 'NVA',
    trangThai: 'dang-tien-hanh', ngayTao: '25/03/2025',
    giaTri: '80.000.000 đ', tenDN: 'Công ty ACP',
    ngayBatDau: '12/03/2024', ngayKetThuc: '22/02/2024',
    khKyNgay: '20/03/2024', ctyKiNgay: '20/03/2024',
    tenDoiTac: 'Công ty ACP', soLienHe: '0123456789',
    email: 'ACP@gmail.com',
    tongTien: '80.000.000đ', daThanhToan: '80.000.000', conLai: '0', dieuChinh: '0',
    moTa: 'Đã ký hợp đồng và bàn giao toàn bộ',
  },
  {
    id: 2, maHD: 'HD 02',
    tenHD: 'HD - CC bàn gỗ tròn', khachHang: 'Công ty ACP', phuTrach: 'NVA',
    trangThai: 'da-ky', ngayTao: '25/03/2025',
    giaTri: '45.000.000 đ', tenDN: 'Công ty ACP',
    ngayBatDau: '15/03/2024', ngayKetThuc: '30/03/2024',
    khKyNgay: '15/03/2024', ctyKiNgay: '15/03/2024',
    tenDoiTac: 'Công ty ACP', soLienHe: '0987654321',
    email: 'ACP@gmail.com',
    tongTien: '45.000.000đ', daThanhToan: '45.000.000', conLai: '0', dieuChinh: '0',
    moTa: 'Hợp đồng đã được ký kết và hoàn tất',
  },
  {
    id: 3, maHD: 'HD 03',
    tenHD: 'HD - CC bàn gỗ tròn', khachHang: 'Công ty ACP', phuTrach: 'NVA',
    trangThai: 'chua-bat-dau', ngayTao: '25/03/2025',
    giaTri: '30.000.000 đ', tenDN: 'Công ty ACP',
    ngayBatDau: '', ngayKetThuc: '', khKyNgay: '', ctyKiNgay: '',
    tenDoiTac: 'Công ty ACP', soLienHe: '0911222333',
    email: 'ACP@gmail.com',
    tongTien: '30.000.000đ', daThanhToan: '0', conLai: '30.000.000', dieuChinh: '0',
    moTa: '',
  },
  {
    id: 4, maHD: 'HD 04',
    tenHD: 'HD - CC bàn gỗ tròn', khachHang: 'Công ty ACP', phuTrach: 'NVA',
    trangThai: 'chua-bat-dau', ngayTao: '25/03/2025',
    giaTri: '25.000.000 đ', tenDN: 'Công ty ACP',
    ngayBatDau: '', ngayKetThuc: '', khKyNgay: '', ctyKiNgay: '',
    tenDoiTac: 'Công ty ACP', soLienHe: '0922333444',
    email: 'ACP@gmail.com',
    tongTien: '25.000.000đ', daThanhToan: '0', conLai: '25.000.000', dieuChinh: '0',
    moTa: '',
  },
]

const EMPTY_FORM = {
  tenHD: '', giaTri: '', tenDN: '',
  ngayBatDau: '', ngayKetThuc: '', khKyNgay: '', ctyKiNgay: '',
  trangThai: '', soLienHe: '', phuTrach: '', email: '',
  tongTien: '', thuePhuThu: '', tienPhuPhi: '', tongThanhToan: '',
  daThanhToan: '', conLai: '', dieuChinh: '',
  moTa: '',
}

/* ---- Field component ---- */
function Field({ label, value, children }) {
  return (
    <div className="hd-field">
      <span className="hd-field-label">{label}</span>
      {children || <div className="hd-field-box">{value}</div>}
    </div>
  )
}

/* ---- Trạng thái select ---- */
function TrangThaiSelect({ value, onChange, readOnly }) {
  if (readOnly) {
    const tt = getTrangThai(value)
    return (
      <Field label="Trạng thái">
        <div className="hd-field-box" style={{ color: tt.color, fontWeight: 600 }}>
          {tt.label || value}
        </div>
      </Field>
    )
  }
  return (
    <Field label="Trạng thái">
      <select
        className="hd-field-select"
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        <option value="">Trạng thái</option>
        {TRANG_THAI_OPTIONS.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </Field>
  )
}

/* ---- Create Modal ---- */
function CreateModal({ onClose, onCreate }) {
  const [f, setF] = useState({ ...EMPTY_FORM })
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))

  return (
    <div className="hd-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="hd-modal">
        <div className="hd-modal-header">
          <span className="hd-modal-title">Tạo mới hợp đồng</span>
          <button className="hd-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="hd-modal-body">
          {/* Thông tin hợp đồng */}
          <div className="hd-badge-row">
            <div className="hd-section-badge">Thông tin hợp đồng</div>
          </div>

          <div className="hd-grid-3">
            <Field label="Tên HD">
              <input className="hd-field-input" value={f.tenHD} onChange={e => set('tenHD', e.target.value)} placeholder="Nhập tên HD" />
            </Field>
            <Field label="Giá trị HD">
              <input className="hd-field-input" value={f.giaTri} onChange={e => set('giaTri', e.target.value)} placeholder="0 đ" />
            </Field>
            <Field label="Tên DN">
              <input className="hd-field-input" value={f.tenDN} onChange={e => set('tenDN', e.target.value)} placeholder="Tên doanh nghiệp" />
            </Field>
          </div>

          <div className="hd-grid-4">
            <Field label="Ngày bắt đầu">
              <input className="hd-field-input" value={f.ngayBatDau} onChange={e => set('ngayBatDau', e.target.value)} placeholder="dd/mm/yyyy" />
            </Field>
            <Field label="Ngày kết thúc">
              <input className="hd-field-input" value={f.ngayKetThuc} onChange={e => set('ngayKetThuc', e.target.value)} placeholder="dd/mm/yyyy" />
            </Field>
            <Field label="KH kí HD ngày">
              <input className="hd-field-input" value={f.khKyNgay} onChange={e => set('khKyNgay', e.target.value)} placeholder="dd/mm/yyyy" />
            </Field>
            <Field label="Cty kí HD ngày">
              <input className="hd-field-input" value={f.ctyKiNgay} onChange={e => set('ctyKiNgay', e.target.value)} placeholder="dd/mm/yyyy" />
            </Field>
          </div>

          <div className="hd-grid-4">
            <TrangThaiSelect value={f.trangThai} onChange={v => set('trangThai', v)} readOnly={false} />
            <Field label="Số liên hệ">
              <input className="hd-field-input" value={f.soLienHe} onChange={e => set('soLienHe', e.target.value)} placeholder="Số điện thoại" />
            </Field>
            <Field label="Người phụ trách">
              <input className="hd-field-input" value={f.phuTrach} onChange={e => set('phuTrach', e.target.value)} placeholder="Tên" />
            </Field>
            <Field label="Email">
              <input className="hd-field-input" value={f.email} onChange={e => set('email', e.target.value)} placeholder="email@..." />
            </Field>
          </div>

          {/* Giá trị hợp đồng */}
          <div className="hd-badge-row">
            <div className="hd-section-badge">Giá trị hợp đồng</div>
          </div>

          <div className="hd-grid-4">
            <Field label="Tổng tiền">
              <input className="hd-field-input" value={f.tongTien} onChange={e => set('tongTien', e.target.value)} placeholder="0" />
            </Field>
            <Field label="Thuế phụ thu">
              <input className="hd-field-input" value={f.thuePhuThu} onChange={e => set('thuePhuThu', e.target.value)} placeholder="0" />
            </Field>
            <Field label="Tiền phụ phí">
              <input className="hd-field-input" value={f.tienPhuPhi} onChange={e => set('tienPhuPhi', e.target.value)} placeholder="0" />
            </Field>
            <Field label="Tổng thanh toán">
              <input className="hd-field-input" value={f.tongThanhToan} onChange={e => set('tongThanhToan', e.target.value)} placeholder="0" />
            </Field>
          </div>

          <div className="hd-modal-actions">
            <button className="hd-btn-cancel" onClick={onClose}>Hủy</button>
            <button className="hd-btn-confirm" onClick={() => onCreate(f)}>Xác nhận</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Detail Modal ---- */
function DetailModal({ item, onClose, onEdit, onDelete }) {
  const tt = getTrangThai(item.trangThai)
  return (
    <div className="hd-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="hd-modal">
        <div className="hd-modal-header">
          <span className="hd-modal-title">Chi tiết hợp đồng</span>
          <button className="hd-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="hd-modal-body">
          <div className="hd-badge-row">
            <div className="hd-section-badge">Thông tin hợp đồng</div>
            <button className="hd-icon-btn hd-icon-btn-green" onClick={onEdit}>
              <Pencil size={15} strokeWidth={1.8} />
            </button>
            <button className="hd-icon-btn hd-icon-btn-red" onClick={onDelete}>
              <UserX size={15} strokeWidth={1.8} />
            </button>
          </div>

          <div className="hd-grid-3">
            <Field label="Mã HD" value={item.maHD} />
            <Field label="Tiêu đề hợp đồng" value={item.tenHD} />
            <Field label="Giá trị HD" value={item.giaTri} />
          </div>

          <div className="hd-grid-4">
            <Field label="Ngày bắt đầu" value={item.ngayBatDau} />
            <Field label="Ngày kết thúc" value={item.ngayKetThuc} />
            <Field label="KH kỳ ngày" value={item.khKyNgay} />
            <Field label="Cty kí ngày" value={item.ctyKiNgay} />
          </div>

          <div className="hd-grid-4">
            <Field label="Tên đối tác" value={item.tenDoiTac} />
            <TrangThaiSelect value={item.trangThai} readOnly={true} />
            <Field label="Người phụ trách" value={item.phuTrach} />
            <Field label="Email" value={item.email} />
          </div>

          <div className="hd-badge-row">
            <div className="hd-section-badge">Trạng thái hợp đồng</div>
          </div>

          <div className="hd-grid-4">
            <Field label="Tổng tiền" value={item.tongTien} />
            <Field label="Đã thanh toán" value={item.daThanhToan} />
            <Field label="Còn lại" value={item.conLai} />
            <Field label="Điều chỉnh" value={item.dieuChinh} />
          </div>

          <div className="hd-mota-row">
            <span className="hd-mota-label">Mô tả<br />chi tiết</span>
            <span className="hd-mota-value">{item.moTa}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Edit Modal ---- */
function EditModal({ item, onClose, onSave }) {
  const [f, setF] = useState({ ...item })
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))

  return (
    <div className="hd-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="hd-modal">
        <div className="hd-modal-header">
          <span className="hd-modal-title">Sửa thông tin hợp đồng</span>
          <button className="hd-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="hd-modal-body">
          <div className="hd-badge-row">
            <div className="hd-section-badge">Thông tin hợp đồng</div>
          </div>

          <div className="hd-grid-3">
            <Field label="Mã HD">
              <input className="hd-field-input" value={f.maHD} onChange={e => set('maHD', e.target.value)} />
            </Field>
            <Field label="Tiêu đề hợp đồng">
              <input className="hd-field-input" value={f.tenHD} onChange={e => set('tenHD', e.target.value)} />
            </Field>
            <Field label="Giá trị HD">
              <input className="hd-field-input" value={f.giaTri} onChange={e => set('giaTri', e.target.value)} />
            </Field>
          </div>

          <div className="hd-grid-4">
            <Field label="Ngày bắt đầu">
              <input className="hd-field-input" value={f.ngayBatDau} onChange={e => set('ngayBatDau', e.target.value)} />
            </Field>
            <Field label="Ngày kết thúc">
              <input className="hd-field-input" value={f.ngayKetThuc} onChange={e => set('ngayKetThuc', e.target.value)} />
            </Field>
            <Field label="KH kỳ ngày">
              <input className="hd-field-input" value={f.khKyNgay} onChange={e => set('khKyNgay', e.target.value)} />
            </Field>
            <Field label="Cty kí ngày">
              <input className="hd-field-input" value={f.ctyKiNgay} onChange={e => set('ctyKiNgay', e.target.value)} />
            </Field>
          </div>

          <div className="hd-grid-4">
            <Field label="Tên đối tác">
              <input className="hd-field-input" value={f.tenDoiTac} onChange={e => set('tenDoiTac', e.target.value)} />
            </Field>
            <TrangThaiSelect value={f.trangThai} onChange={v => set('trangThai', v)} readOnly={false} />
            <Field label="Người phụ trách">
              <input className="hd-field-input" value={f.phuTrach} onChange={e => set('phuTrach', e.target.value)} />
            </Field>
            <Field label="Email">
              <input className="hd-field-input" value={f.email} onChange={e => set('email', e.target.value)} />
            </Field>
          </div>

          <div className="hd-badge-row">
            <div className="hd-section-badge">Trạng thái hợp đồng</div>
          </div>

          <div className="hd-grid-4">
            <Field label="Tổng tiền">
              <input className="hd-field-input" value={f.tongTien} onChange={e => set('tongTien', e.target.value)} />
            </Field>
            <Field label="Đã thanh toán">
              <input className="hd-field-input" value={f.daThanhToan} onChange={e => set('daThanhToan', e.target.value)} />
            </Field>
            <Field label="Còn lại">
              <input className="hd-field-input" value={f.conLai} onChange={e => set('conLai', e.target.value)} />
            </Field>
            <Field label="Điều chỉnh">
              <input className="hd-field-input" value={f.dieuChinh} onChange={e => set('dieuChinh', e.target.value)} />
            </Field>
          </div>

          <div className="hd-mota-row">
            <span className="hd-mota-label">Mô tả<br />chi tiết</span>
            <textarea
              className="hd-mota-input"
              value={f.moTa}
              onChange={e => set('moTa', e.target.value)}
            />
          </div>

          <div className="hd-modal-actions">
            <button className="hd-btn-cancel" onClick={onClose}>Hủy</button>
            <button className="hd-btn-confirm" onClick={() => onSave(f)}>Xác nhận</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Delete Modal ---- */
function DeleteModal({ onCancel, onConfirm }) {
  return (
    <div className="hd-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onCancel() }}>
      <div className="hd-modal hd-modal-sm">
        <div className="hd-delete-body">
          <p className="hd-delete-title">Xóa thông tin hợp đồng?</p>
          <div className="hd-modal-actions">
            <button className="hd-btn-cancel" onClick={onCancel}>Hủy</button>
            <button className="hd-btn-confirm" onClick={onConfirm}>Xác nhận</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Success Modal ---- */
function SuccessModal({ msg, onClose }) {
  return (
    <div className="hd-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="hd-modal hd-modal-sm">
        <div className="hd-success-body">
          <div className="hd-success-circle">
            <CheckCircle size={36} strokeWidth={1.8} />
          </div>
          <p className="hd-success-title">Thành công</p>
          <p className="hd-success-msg">{msg}</p>
          <button className="hd-btn-continue" onClick={onClose}>Tiếp tục</button>
        </div>
      </div>
    </div>
  )
}

/* ---- Main ---- */
export default function HopDong() {
  const [list, setList] = useState(INITIAL_LIST)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null) // null | 'create' | 'detail' | 'edit' | 'delete' | 'success'
  const [selected, setSelected] = useState(null)
  const [successMsg, setSuccessMsg] = useState('')

  const filtered = list.filter(hd =>
    hd.tenHD.toLowerCase().includes(search.toLowerCase()) ||
    hd.khachHang.toLowerCase().includes(search.toLowerCase())
  )

  const openDetail = (item) => {
    setSelected(item)
    setModal('detail')
  }

  const handleCreate = (f) => {
    const newItem = {
      id: Date.now(),
      maHD: `HD 0${list.length + 1}`,
      tenHD: f.tenHD,
      khachHang: f.tenDN,
      phuTrach: f.phuTrach,
      trangThai: f.trangThai,
      ngayTao: new Date().toLocaleDateString('vi-VN'),
      giaTri: f.giaTri,
      tenDN: f.tenDN,
      tenDoiTac: f.tenDN,
      ngayBatDau: f.ngayBatDau,
      ngayKetThuc: f.ngayKetThuc,
      khKyNgay: f.khKyNgay,
      ctyKiNgay: f.ctyKiNgay,
      soLienHe: f.soLienHe,
      email: f.email,
      tongTien: f.tongTien,
      daThanhToan: '0',
      conLai: f.tongTien,
      dieuChinh: '0',
      moTa: '',
    }
    setList(prev => [...prev, newItem])
    setSuccessMsg('Hợp đồng đã được tạo thành công!')
    setModal('success')
  }

  const handleEdit = (f) => {
    setList(prev => prev.map(hd => hd.id === selected.id ? { ...hd, ...f } : hd))
    setSelected(prev => ({ ...prev, ...f }))
    setSuccessMsg('Cập nhật hợp đồng thành công!')
    setModal('success')
  }

  const handleDelete = () => {
    setList(prev => prev.filter(hd => hd.id !== selected.id))
    setSuccessMsg('Đã xóa hợp đồng thành công!')
    setModal('success')
  }

  const closeModal = () => {
    setModal(null)
    setSelected(null)
  }

  return (
    <>
      <style>{css}</style>
      <div className="hd-wrap">
        {/* Toolbar */}
        <div className="hd-toolbar">
          <div className="hd-search-box">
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
        <div className="hd-table-wrap">
          <table className="hd-table">
            <thead>
              <tr>
                <th>Tên HD</th>
                <th>Khách hàng</th>
                <th>Người phụ trách</th>
                <th>Trạng thái</th>
                <th>Ngày tạo</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(hd => {
                const tt = getTrangThai(hd.trangThai)
                return (
                  <tr key={hd.id} onClick={() => openDetail(hd)}>
                    <td style={{ fontWeight: 500 }}>{hd.tenHD}</td>
                    <td>{hd.khachHang}</td>
                    <td>{hd.phuTrach}</td>
                    <td style={{ color: tt.color, fontWeight: 600 }}>{tt.label}</td>
                    <td>{hd.ngayTao}</td>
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
