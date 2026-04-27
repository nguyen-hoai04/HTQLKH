import { useState } from 'react'
import { Search, Plus, Pencil, UserX, CheckCircle, X, ImageIcon } from 'lucide-react'

const css = `
  .sp-wrap {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .sp-toolbar {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .sp-search-box {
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

  .sp-search-box:focus-within {
    border-color: var(--primary);
  }

  .sp-search-box input {
    border: none;
    outline: none;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    background: transparent;
    flex: 1;
  }

  .sp-search-box input::placeholder {
    color: rgba(0, 0, 0, 0.3);
  }

  /* Category filter pills */
  .sp-filter-row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .sp-filter-pill {
    height: 32px;
    padding: 0 14px;
    border-radius: 20px;
    border: 1px solid rgba(0, 0, 0, 0.18);
    background: white;
    font-size: 13px;
    font-weight: 500;
    color: #555;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: all 0.15s;
    white-space: nowrap;
  }

  .sp-filter-pill:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .sp-filter-pill.active {
    background: var(--primary);
    border-color: var(--primary);
    color: white;
    font-weight: 600;
  }

  /* Card grid */
  .sp-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  .sp-card {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
    cursor: pointer;
    transition: box-shadow 0.2s;
  }

  .sp-card:hover {
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.13);
  }

  .sp-card-img {
    width: 100%;
    height: 160px;
    background: rgba(0, 0, 0, 0.05);
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(0, 0, 0, 0.2);
  }

  .sp-card-body {
    padding: 14px 16px;
  }

  .sp-card-name {
    font-size: 16px;
    font-weight: 700;
    color: #222;
    margin-bottom: 4px;
  }

  .sp-card-ma {
    font-size: 13px;
    color: rgba(0, 0, 0, 0.5);
    font-weight: 500;
  }

  /* Modal overlay */
  .sp-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .sp-modal {
    background: white;
    border-radius: 12px;
    width: 500px;
    max-width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
  }

  .sp-modal-sm {
    width: 360px;
  }

  .sp-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 22px 0;
  }

  .sp-modal-title {
    font-size: 20px;
    font-weight: 800;
    color: #222;
  }

  .sp-modal-close {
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

  .sp-modal-close:hover { color: #222; }

  .sp-modal-body {
    padding: 12px 22px 22px;
  }

  /* Badge row */
  .sp-badge-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 10px 0 14px;
  }

  .sp-badge {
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

  .sp-icon-btn {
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

  .sp-icon-btn:hover { opacity: 0.8; }
  .sp-icon-btn-green { background: rgba(1, 193, 71, 0.15); color: #01c147; }
  .sp-icon-btn-red   { background: rgba(239, 68, 68, 0.15); color: #ef4444; }

  /* 3-col grid: [field][field][image-span-2] */
  .sp-fields-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 148px;
    gap: 12px;
    align-items: start;
    margin-bottom: 14px;
  }

  .sp-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .sp-field-label {
    font-size: 13px;
    color: #444;
    font-weight: 400;
  }

  .sp-field-box {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    padding: 9px 12px;
    font-size: 14px;
    color: #333;
    background: white;
    min-height: 38px;
  }

  .sp-field-input {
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

  .sp-field-input:focus {
    border-color: var(--primary);
  }

  /* Image placeholder spans 2 rows */
  .sp-img-field {
    grid-row: span 2;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .sp-img-box {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    color: rgba(0, 0, 0, 0.25);
    font-size: 12px;
    font-weight: 500;
    height: 100%;
    min-height: 88px;
    background: white;
    cursor: pointer;
    transition: border-color 0.2s;
  }

  .sp-img-box:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  /* Mô tả badge */
  .sp-mota-badge {
    height: 32px;
    padding: 0 14px;
    border-radius: 8px;
    display: inline-flex;
    align-items: center;
    font-size: 13px;
    font-weight: 700;
    background: rgba(162, 98, 9, 0.15);
    color: var(--primary);
    margin-bottom: 10px;
  }

  .sp-mota-textarea {
    width: 100%;
    min-height: 70px;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    padding: 10px 12px;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    resize: vertical;
    outline: none;
    box-sizing: border-box;
    transition: border-color 0.2s;
  }

  .sp-mota-textarea:focus {
    border-color: var(--primary);
  }

  .sp-mota-text {
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 8px;
    padding: 10px 12px;
    font-size: 14px;
    color: #444;
    line-height: 1.5;
    min-height: 56px;
  }

  /* Modal actions */
  .sp-modal-actions {
    display: flex;
    gap: 12px;
    margin-top: 18px;
    justify-content: center;
  }

  .sp-btn-cancel,
  .sp-btn-save {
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

  .sp-btn-cancel:hover,
  .sp-btn-save:hover {
    background: var(--primary);
    color: white;
  }

  .sp-btn-close {
    height: 38px;
    padding: 0 20px;
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    background: white;
    font-size: 14px;
    font-weight: 600;
    color: #555;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
  }

  /* Delete */
  .sp-delete-body {
    padding: 32px 28px;
    text-align: center;
  }

  .sp-delete-title {
    font-size: 17px;
    font-weight: 700;
    color: #222;
    margin-bottom: 24px;
  }

  /* Success */
  .sp-success-body {
    padding: 36px 28px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .sp-success-circle {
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

  .sp-success-title { font-size: 20px; font-weight: 800; color: #222; }
  .sp-success-msg   { font-size: 14px; color: #666; margin-bottom: 8px; }

  .sp-btn-continue {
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

  .sp-btn-continue:hover { opacity: 0.88; }
`

const INITIAL_LIST = [
  { id: 1, maSP: 'BG:07', tenSP: 'Bàn gỗ tròn',  giaTien: '2.500.000', soLuong: '10', danhMuc: 'Bàn gỗ', moTa: 'Kích thước 1m2 × 1m6\nMàu sắc : Nâu - Đen' },
  { id: 2, maSP: 'BG:02', tenSP: 'Bàn gỗ vuông', giaTien: '1.800.000', soLuong: '15', danhMuc: 'Bàn gỗ', moTa: 'Kích thước 0m8 × 0m8\nMàu sắc : Nâu nhạt' },
  { id: 3, maSP: 'GV:01', tenSP: 'Gạch vuông',   giaTien: '350.000',   soLuong: '200', danhMuc: 'Gạch ốp', moTa: 'Kích thước 60×60cm\nMàu sắc : Trắng' },
  { id: 4, maSP: 'DT:02', tenSP: 'Gạch thoi',    giaTien: '280.000',   soLuong: '150', danhMuc: 'Gạch ốp', moTa: 'Kích thước 30×60cm\nHọa tiết : Độc đáo' },
]

const EMPTY_FORM = { maSP: '', tenSP: '', giaTien: '', soLuong: '', danhMuc: 'Bàn gỗ', moTa: '' }

/* ---- Shared form fields layout ---- */
function SPFields({ f, onChange, readOnly }) {
  const fld = (key, label, placeholder = '') => (
    <div className="sp-field">
      <span className="sp-field-label">{label}</span>
      {readOnly
        ? <div className="sp-field-box">{f[key]}</div>
        : <input
            className="sp-field-input"
            value={f[key]}
            onChange={e => onChange(key, e.target.value)}
            placeholder={placeholder}
          />
      }
    </div>
  )

  return (
    <div className="sp-fields-grid">
      {fld('maSP',    'Mã sản phẩm', 'VD: BG:07')}
      {fld('tenSP',   'Tên sản phẩm', 'Tên sản phẩm')}

      {/* Image — spans 2 rows */}
      <div className="sp-img-field">
        <span className="sp-field-label">Hình ảnh</span>
        <div className="sp-img-box">
          <ImageIcon size={28} />
          <span>Thêm</span>
        </div>
      </div>

      {fld('giaTien', 'Giá tiền', '0')}
      {fld('soLuong', 'Số lượng', '0')}
    </div>
  )
}

/* ---- Modals ---- */
function CreateModal({ onClose, onCreate }) {
  const [f, setF] = useState({ ...EMPTY_FORM })
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))

  return (
    <div className="sp-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="sp-modal">
        <div className="sp-modal-header">
          <span className="sp-modal-title">Thêm mới sản phẩm</span>
          <button className="sp-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="sp-modal-body">
          <div className="sp-badge-row">
            <div className="sp-badge">Chi tiết sản phẩm</div>
          </div>

          <SPFields f={f} onChange={set} readOnly={false} />

          <div className="sp-mota-badge">Mô tả</div>
          <textarea
            className="sp-mota-textarea"
            value={f.moTa}
            onChange={e => set('moTa', e.target.value)}
            placeholder="Nhập mô tả sản phẩm..."
          />

          <div className="sp-modal-actions">
            <button className="sp-btn-cancel" onClick={onClose}>Hủy</button>
            <button className="sp-btn-save" onClick={() => onCreate(f)}>Lưu</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function DetailModal({ item, onClose, onEdit, onDelete }) {
  return (
    <div className="sp-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="sp-modal">
        <div className="sp-modal-header">
          <span className="sp-modal-title">Chi tiết  sản phẩm</span>
          <button className="sp-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="sp-modal-body">
          <div className="sp-badge-row">
            <div className="sp-badge">Chi tiết sản phẩm</div>
            <button className="sp-icon-btn sp-icon-btn-green" onClick={onEdit}>
              <Pencil size={15} strokeWidth={1.8} />
            </button>
            <button className="sp-icon-btn sp-icon-btn-red" onClick={onDelete}>
              <UserX size={15} strokeWidth={1.8} />
            </button>
          </div>

          <SPFields f={item} onChange={() => {}} readOnly={true} />

          <div className="sp-mota-badge">Mô tả</div>
          <div className="sp-mota-text" style={{ whiteSpace: 'pre-line' }}>{item.moTa}</div>
        </div>
      </div>
    </div>
  )
}

function EditModal({ item, onClose, onSave }) {
  const [f, setF] = useState({ ...item })
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))

  return (
    <div className="sp-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="sp-modal">
        <div className="sp-modal-header">
          <span className="sp-modal-title">Sửa thông tin sản phẩm</span>
          <button className="sp-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="sp-modal-body">
          <div className="sp-badge-row">
            <div className="sp-badge">Chi tiết sản phẩm</div>
          </div>

          <SPFields f={f} onChange={set} readOnly={false} />

          <div className="sp-mota-badge">Mô tả</div>
          <textarea
            className="sp-mota-textarea"
            value={f.moTa}
            onChange={e => set('moTa', e.target.value)}
          />

          <div className="sp-modal-actions">
            <button className="sp-btn-cancel" onClick={onClose}>Hủy</button>
            <button className="sp-btn-save" onClick={() => onSave(f)}>Lưu</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function DeleteModal({ item, onCancel, onConfirm }) {
  return (
    <div className="sp-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onCancel() }}>
      <div className="sp-modal sp-modal-sm">
        <div className="sp-delete-body">
          <p className="sp-delete-title">Xóa sản phẩm "{item.tenSP}"?</p>
          <div className="sp-modal-actions">
            <button className="sp-btn-cancel" onClick={onCancel}>Hủy</button>
            <button className="sp-btn-save" onClick={onConfirm}>Xác nhận</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function SuccessModal({ msg, onClose }) {
  return (
    <div className="sp-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="sp-modal sp-modal-sm">
        <div className="sp-success-body">
          <div className="sp-success-circle">
            <CheckCircle size={36} strokeWidth={1.8} />
          </div>
          <p className="sp-success-title">Thành công</p>
          <p className="sp-success-msg">{msg}</p>
          <button className="sp-btn-continue" onClick={onClose}>Tiếp tục</button>
        </div>
      </div>
    </div>
  )
}

/* ---- Main ---- */
export default function SanPhamList() {
  const [list, setList] = useState(INITIAL_LIST)
  const [search, setSearch] = useState('')
  const [filterDM, setFilterDM] = useState('Tất cả')
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [successMsg, setSuccessMsg] = useState('')

  const filtered = list.filter(sp => {
    const matchSearch =
      sp.tenSP.toLowerCase().includes(search.toLowerCase()) ||
      sp.maSP.toLowerCase().includes(search.toLowerCase())
    const matchDM = filterDM === 'Tất cả' || sp.danhMuc === filterDM
    return matchSearch && matchDM
  })

  const openDetail = (item) => {
    setSelected(item)
    setModal('detail')
  }

  const handleCreate = (f) => {
    setList(prev => [...prev, { id: Date.now(), ...f }])
    setSuccessMsg('Sản phẩm đã được tạo thành công!')
    setModal('success')
  }

  const handleEdit = (f) => {
    setList(prev => prev.map(sp => sp.id === selected.id ? { ...sp, ...f } : sp))
    setSelected(prev => ({ ...prev, ...f }))
    setSuccessMsg('Cập nhật sản phẩm thành công!')
    setModal('success')
  }

  const handleDelete = () => {
    setList(prev => prev.filter(sp => sp.id !== selected.id))
    setSuccessMsg('Đã xóa sản phẩm thành công!')
    setModal('success')
  }

  const closeModal = () => {
    setModal(null)
    setSelected(null)
  }

  return (
    <>
      <style>{css}</style>
      <div className="sp-wrap">
        {/* Toolbar */}
        <div className="sp-toolbar">
          <div className="sp-search-box">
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

        {/* Card grid */}
        <div className="sp-grid">
          {filtered.map(item => (
            <div key={item.id} className="sp-card" onClick={() => openDetail(item)}>
              <div className="sp-card-img">
                <ImageIcon size={52} />
              </div>
              <div className="sp-card-body">
                <p className="sp-card-name">{item.tenSP}</p>
                <p className="sp-card-ma">Mã: {item.maSP}</p>
              </div>
            </div>
          ))}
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
          item={selected}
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
