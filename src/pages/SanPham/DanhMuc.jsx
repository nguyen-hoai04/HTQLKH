import { useState } from 'react'
import { Search, Plus, Pencil, UserX, CheckCircle, X } from 'lucide-react'

const css = `
  .dm-wrap {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .dm-toolbar {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .dm-search-box {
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

  .dm-search-box:focus-within {
    border-color: var(--primary);
  }

  .dm-search-box input {
    border: none;
    outline: none;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    background: transparent;
    flex: 1;
  }

  .dm-search-box input::placeholder {
    color: rgba(0, 0, 0, 0.3);
  }

  /* Card grid */
  .dm-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  .dm-card {
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
    cursor: pointer;
    transition: box-shadow 0.2s;
  }

  .dm-card:hover {
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.13);
  }

  .dm-card-img {
    width: 100%;
    height: 140px;
    background: rgba(162, 98, 9, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 48px;
    color: var(--primary);
  }

  .dm-card-body {
    padding: 14px 16px;
  }

  .dm-card-name {
    font-size: 16px;
    font-weight: 700;
    color: #222;
    margin-bottom: 4px;
  }

  .dm-card-ma {
    font-size: 13px;
    color: rgba(0, 0, 0, 0.5);
    font-weight: 500;
  }

  /* Modal overlay */
  .dm-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .dm-modal {
    background: white;
    border-radius: 12px;
    width: 480px;
    max-width: calc(100vw - 32px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
    overflow: hidden;
  }

  .dm-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 20px 14px;
  }

  .dm-modal-title {
    font-size: 16px;
    font-weight: 700;
    color: #222;
  }

  .dm-modal-close {
    background: none;
    border: none;
    cursor: pointer;
    color: #666;
    padding: 2px;
    display: flex;
    align-items: center;
    border-radius: 4px;
    transition: color 0.2s;
  }

  .dm-modal-close:hover {
    color: #222;
  }

  .dm-modal-body {
    padding: 0 20px 20px;
  }

  /* Badge row in view/edit */
  .dm-badge-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }

  .dm-badge {
    height: 34px;
    padding: 0 16px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    font-size: 13px;
    font-weight: 700;
    background: rgba(162, 98, 9, 0.15);
    color: var(--primary);
  }

  .dm-icon-btn {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.2s;
  }

  .dm-icon-btn:hover { opacity: 0.8; }

  .dm-icon-btn-green {
    background: rgba(1, 193, 71, 0.15);
    color: #01c147;
  }

  .dm-icon-btn-red {
    background: rgba(239, 68, 68, 0.15);
    color: #ef4444;
  }

  /* Form grid */
  .dm-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 16px;
  }

  .dm-form-grid-3 {
    grid-template-columns: 1fr 1fr 1fr;
  }

  .dm-form-col {
    display: flex;
    flex-direction: column;
  }

  .dm-form-col + .dm-form-col {
    border-left: 1px solid rgba(0, 0, 0, 0.12);
  }

  .dm-form-label {
    background: var(--primary);
    color: white;
    font-size: 13px;
    font-weight: 600;
    padding: 9px 14px;
  }

  .dm-form-value {
    padding: 10px 14px;
    font-size: 14px;
    color: #333;
    min-height: 40px;
  }

  .dm-form-input {
    padding: 10px 14px;
    font-size: 14px;
    color: #333;
    border: none;
    outline: none;
    font-family: 'Inter', sans-serif;
    background: transparent;
    width: 100%;
    box-sizing: border-box;
  }

  .dm-form-input:focus {
    background: rgba(162, 98, 9, 0.04);
  }

  /* Mô tả section */
  .dm-mota-label {
    font-size: 13px;
    font-weight: 600;
    color: #555;
    margin-bottom: 6px;
    display: block;
  }

  .dm-mota-textarea {
    width: 100%;
    min-height: 80px;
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

  .dm-mota-textarea:focus {
    border-color: var(--primary);
  }

  .dm-mota-text {
    font-size: 14px;
    color: #333;
    line-height: 1.5;
  }

  /* Buttons */
  .dm-modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 18px;
  }

  .dm-btn-cancel,
  .dm-btn-save {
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

  .dm-btn-cancel:hover,
  .dm-btn-save:hover {
    background: var(--primary);
    color: white;
  }

  /* Delete modal */
  .dm-delete-modal {
    width: 360px;
    padding: 32px 28px;
    text-align: center;
  }

  .dm-delete-title {
    font-size: 18px;
    font-weight: 700;
    color: #222;
    margin-bottom: 24px;
  }

  .dm-delete-actions {
    display: flex;
    gap: 12px;
  }

  .dm-delete-cancel,
  .dm-delete-confirm {
    flex: 1;
    height: 40px;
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

  .dm-delete-cancel:hover,
  .dm-delete-confirm:hover {
    background: var(--primary);
    color: white;
  }

  /* Success modal */
  .dm-success-modal {
    width: 360px;
    padding: 36px 28px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .dm-success-circle {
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

  .dm-success-title {
    font-size: 20px;
    font-weight: 800;
    color: #222;
  }

  .dm-success-msg {
    font-size: 14px;
    color: #666;
    margin-bottom: 8px;
  }

  .dm-btn-continue {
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

  .dm-btn-continue:hover { opacity: 0.88; }
`

const INITIAL_LIST = [
  { id: 1, ten: 'Bàn gỗ',  ma: 'BG', moTa: 'Các loại bàn làm từ gỗ tự nhiên cao cấp' },
  { id: 2, ten: 'Bàn ăn',  ma: 'BA', moTa: 'Bàn ăn gia đình các loại' },
  { id: 3, ten: 'Gạch ốp', ma: 'GO', moTa: 'Gạch ốp tường và lát sàn trang trí' },
  { id: 4, ten: 'Bàn đá',  ma: 'BD', moTa: 'Bàn mặt đá tự nhiên cao cấp' },
]

const ICONS = ['🪵', '🍽️', '🧱', '🪨']

function SuccessModal({ msg, onClose }) {
  return (
    <div className="dm-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="dm-modal">
        <div className="dm-success-modal">
          <div className="dm-success-circle">
            <CheckCircle size={36} strokeWidth={1.8} />
          </div>
          <p className="dm-success-title">Thành công</p>
          <p className="dm-success-msg">{msg}</p>
          <button className="dm-btn-continue" onClick={onClose}>Tiếp tục</button>
        </div>
      </div>
    </div>
  )
}

function DeleteModal({ item, onCancel, onConfirm }) {
  return (
    <div className="dm-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onCancel() }}>
      <div className="dm-modal">
        <div className="dm-delete-modal">
          <p className="dm-delete-title">Xóa danh mục "{item.ten}"?</p>
          <div className="dm-delete-actions">
            <button className="dm-delete-cancel" onClick={onCancel}>Hủy</button>
            <button className="dm-delete-confirm" onClick={onConfirm}>Xác nhận</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function FormGrid({ f, onChange, readOnly }) {
  return (
    <div className="dm-form-grid">
      <div className="dm-form-col">
        <div className="dm-form-label">Tên danh mục</div>
        {readOnly
          ? <div className="dm-form-value">{f.ten}</div>
          : <input
              className="dm-form-input"
              value={f.ten}
              onChange={e => onChange('ten', e.target.value)}
              placeholder="Nhập tên danh mục"
            />
        }
      </div>
      <div className="dm-form-col">
        <div className="dm-form-label">Mã danh mục</div>
        {readOnly
          ? <div className="dm-form-value">{f.ma}</div>
          : <input
              className="dm-form-input"
              value={f.ma}
              onChange={e => onChange('ma', e.target.value)}
              placeholder="Nhập mã"
            />
        }
      </div>
    </div>
  )
}

export default function DanhMuc() {
  const [list, setList] = useState(INITIAL_LIST)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [successMsg, setSuccessMsg] = useState('')
  const [form, setForm] = useState({ ten: '', ma: '', moTa: '' })

  const filtered = list.filter(d =>
    d.ten.toLowerCase().includes(search.toLowerCase()) ||
    d.ma.toLowerCase().includes(search.toLowerCase())
  )

  const setField = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const openCreate = () => {
    setForm({ ten: '', ma: '', moTa: '' })
    setModal('create')
  }

  const openView = (item) => {
    setSelected(item)
    setModal('view')
  }

  const openEdit = () => {
    setForm({ ten: selected.ten, ma: selected.ma, moTa: selected.moTa })
    setModal('edit')
  }

  const openDelete = () => setModal('delete')

  const handleCreate = () => {
    setList(prev => [...prev, { id: Date.now(), ...form }])
    setSuccessMsg('Danh mục đã được tạo thành công!')
    setModal('success')
  }

  const handleEdit = () => {
    setList(prev => prev.map(d => d.id === selected.id ? { ...d, ...form } : d))
    setSelected(prev => ({ ...prev, ...form }))
    setSuccessMsg('Cập nhật danh mục thành công!')
    setModal('success')
  }

  const handleDelete = () => {
    setList(prev => prev.filter(d => d.id !== selected.id))
    setSuccessMsg('Đã xóa danh mục thành công!')
    setModal('success')
  }

  const closeModal = () => {
    setModal(null)
    setSelected(null)
  }

  return (
    <>
      <style>{css}</style>
      <div className="dm-wrap">
        {/* Toolbar */}
        <div className="dm-toolbar">
          <div className="dm-search-box">
            <Search size={20} strokeWidth={1.5} style={{ color: 'rgba(0,0,0,0.4)', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Tìm kiếm theo danh mục, tên...."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="btn-primary" onClick={openCreate}>
            <Plus size={18} />
            Tạo mới
          </button>
        </div>

        {/* Card grid */}
        <div className="dm-grid">
          {filtered.map((item, idx) => (
            <div key={item.id} className="dm-card" onClick={() => openView(item)}>
              <div className="dm-card-img">{ICONS[idx % ICONS.length]}</div>
              <div className="dm-card-body">
                <p className="dm-card-name">{item.ten}</p>
                <p className="dm-card-ma">Mã : {item.ma}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Modal */}
      {modal === 'create' && (
        <div className="dm-overlay" onMouseDown={e => { if (e.target === e.currentTarget) closeModal() }}>
          <div className="dm-modal">
            <div className="dm-modal-header">
              <span className="dm-modal-title">Tạo mới danh mục</span>
              <button className="dm-modal-close" onClick={closeModal}><X size={20} /></button>
            </div>
            <div className="dm-modal-body">
              <FormGrid f={form} onChange={setField} readOnly={false} />
              <label className="dm-mota-label">Mô tả chi tiết</label>
              <textarea
                className="dm-mota-textarea"
                value={form.moTa}
                onChange={e => setField('moTa', e.target.value)}
                placeholder="Nhập mô tả danh mục..."
              />
              <div className="dm-modal-actions">
                <button className="dm-btn-cancel" onClick={closeModal}>Hủy</button>
                <button className="dm-btn-save" onClick={handleCreate}>Lưu</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {modal === 'view' && selected && (
        <div className="dm-overlay" onMouseDown={e => { if (e.target === e.currentTarget) closeModal() }}>
          <div className="dm-modal">
            <div className="dm-modal-header">
              <span className="dm-modal-title">Chi tiết danh mục</span>
            </div>
            <div className="dm-modal-body">
              <div className="dm-badge-row">
                <div className="dm-badge">Chi tiết danh mục</div>
                <button className="dm-icon-btn dm-icon-btn-green" onClick={openEdit}>
                  <Pencil size={16} strokeWidth={1.8} />
                </button>
                <button className="dm-icon-btn dm-icon-btn-red" onClick={openDelete}>
                  <UserX size={16} strokeWidth={1.8} />
                </button>
              </div>
              <FormGrid f={selected} onChange={() => {}} readOnly={true} />
              <label className="dm-mota-label">Mô tả chi tiết</label>
              <p className="dm-mota-text">{selected.moTa}</p>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {modal === 'edit' && selected && (
        <div className="dm-overlay" onMouseDown={e => { if (e.target === e.currentTarget) setModal('view') }}>
          <div className="dm-modal">
            <div className="dm-modal-header">
              <span className="dm-modal-title">Sửa danh mục</span>
              <button className="dm-modal-close" onClick={() => setModal('view')}><X size={20} /></button>
            </div>
            <div className="dm-modal-body">
              <FormGrid f={form} onChange={setField} readOnly={false} />
              <label className="dm-mota-label">Mô tả chi tiết</label>
              <textarea
                className="dm-mota-textarea"
                value={form.moTa}
                onChange={e => setField('moTa', e.target.value)}
              />
              <div className="dm-modal-actions">
                <button className="dm-btn-cancel" onClick={() => setModal('view')}>Hủy</button>
                <button className="dm-btn-save" onClick={handleEdit}>Lưu</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {modal === 'delete' && selected && (
        <DeleteModal
          item={selected}
          onCancel={() => setModal('view')}
          onConfirm={handleDelete}
        />
      )}

      {/* Success Modal */}
      {modal === 'success' && (
        <SuccessModal msg={successMsg} onClose={closeModal} />
      )}
    </>
  )
}
