import { useState } from 'react'
import { Search, Plus, X, Pencil, UserX, Check } from 'lucide-react'
import { khachHangList as initialList } from '../../data/mockData'

const css = `
  .kh-search-row {
    display: flex;
    gap: 12px;
    align-items: center;
    margin-bottom: 16px;
  }

  .kh-search-wrap {
    flex: 1;
    position: relative;
  }

  .kh-search-wrap input {
    width: 100%;
    height: 44px;
    padding: 0 14px 0 44px;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    outline: none;
    background: white;
    transition: border-color 0.2s;
  }

  .kh-search-wrap input:focus { border-color: var(--primary); }
  .kh-search-wrap input::placeholder { color: rgba(0, 0, 0, 0.3); }

  .kh-search-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(0, 0, 0, 0.35);
  }

  .kh-row-clickable { cursor: pointer; }
  .kh-row-clickable:hover td { background: rgba(162, 98, 9, 0.04); }

  /* ── Overlay ── */
  .kh-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .kh-modal-box {
    background: white;
    border-radius: 12px;
    width: 660px;
    max-width: 100%;
    max-height: 88vh;
    overflow-y: auto;
    padding: 24px;
    position: relative;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  }

  .kh-modal-sm {
    width: 340px;
    text-align: center;
    padding: 36px 28px;
  }

  .kh-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }

  .kh-modal-title {
    font-size: 18px;
    font-weight: 700;
    color: #222;
  }

  .kh-icon-btn {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #777;
    transition: background 0.15s, color 0.15s;
  }

  .kh-icon-btn:hover { background: rgba(0,0,0,0.07); color: #333; }

  /* ── Badge row with action icons ── */
  .kh-badge-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 14px;
  }

  .kh-badge {
    display: inline-flex;
    align-items: center;
    padding: 4px 16px;
    background: rgba(162, 98, 9, 0.12);
    color: var(--primary);
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
  }

  .kh-act-edit {
    width: 28px; height: 28px;
    border: none; border-radius: 6px;
    background: rgba(34, 197, 94, 0.12);
    color: #16a34a;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: background 0.15s;
  }

  .kh-act-edit:hover { background: rgba(34, 197, 94, 0.22); }

  .kh-act-del {
    width: 28px; height: 28px;
    border: none; border-radius: 6px;
    background: rgba(239, 68, 68, 0.12);
    color: #ef4444;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: background 0.15s;
  }

  .kh-act-del:hover { background: rgba(239, 68, 68, 0.22); }

  /* ── Form ── */
  .kh-grid3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px 14px;
    margin-bottom: 4px;
  }

  .kh-grid2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 14px;
    margin-bottom: 4px;
  }

  .kh-field {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .kh-flabel {
    font-size: 11px;
    color: #999;
  }

  .kh-finput {
    height: 36px;
    padding: 0 10px;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 6px;
    font-size: 13px;
    font-family: 'Inter', sans-serif;
    outline: none;
    color: #333;
    background: white;
    transition: border-color 0.2s;
    width: 100%;
  }

  .kh-finput:focus { border-color: var(--primary); }

  .kh-finput:disabled {
    background: rgba(0, 0, 0, 0.03);
    color: #444;
    border-color: rgba(0, 0, 0, 0.08);
    cursor: default;
  }

  select.kh-finput { cursor: pointer; }
  select.kh-finput:disabled { cursor: default; }

  /* ── Stats section ── */
  .kh-stats-wrap {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 16px;
  }

  .kh-stat-main {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex-shrink: 0;
  }

  .kh-stat-lbl {
    font-size: 12px;
    color: #888;
  }

  .kh-stat-box {
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    padding: 6px 18px;
    font-size: 16px;
    font-weight: 600;
    color: #222;
    text-align: center;
    background: white;
    min-width: 52px;
  }

  .kh-stat-editable {
    outline: none;
    font-family: 'Inter', sans-serif;
    cursor: text;
    width: 64px;
    padding: 6px 8px;
  }

  .kh-stat-editable:focus {
    border-color: var(--primary);
  }

  /* hide number input arrows */
  .kh-stat-editable::-webkit-outer-spin-button,
  .kh-stat-editable::-webkit-inner-spin-button { -webkit-appearance: none; }
  .kh-stat-editable { -moz-appearance: textfield; }

  .kh-stat-divider {
    width: 1px;
    background: rgba(0, 0, 0, 0.1);
    align-self: stretch;
    margin-top: 18px;
  }

  .kh-stat-group {
    display: flex;
    gap: 10px;
    flex: 1;
  }

  .kh-stat-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  /* ── Mô tả row ── */
  .kh-mota-row {
    display: flex;
    gap: 20px;
    margin-top: 8px;
  }

  .kh-mota-label {
    font-size: 13px;
    color: #555;
    font-weight: 500;
    min-width: 64px;
    flex-shrink: 0;
  }

  .kh-mota-value {
    font-size: 13px;
    color: #444;
    line-height: 1.6;
    flex: 1;
  }

  /* ── Invoice table ── */
  .kh-hd-wrap {
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid rgba(0, 0, 0, 0.1);
  }

  .kh-hd-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }

  .kh-hd-table th {
    background: var(--primary);
    color: white;
    padding: 8px 12px;
    text-align: left;
    font-weight: 600;
  }

  .kh-hd-table td {
    padding: 9px 12px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    color: #333;
  }

  .kh-hd-table tr:last-child td { border-bottom: none; }

  .kh-hd-total {
    text-align: right;
    padding: 9px 12px;
    font-size: 14px;
    font-weight: 700;
    color: var(--primary);
    border-top: 1px solid rgba(0, 0, 0, 0.1);
  }

  .kh-divider {
    height: 1px;
    background: rgba(0, 0, 0, 0.08);
    margin: 16px 0;
  }

  /* ── Footer ── */
  .kh-footer {
    display: flex;
    gap: 12px;
    justify-content: center;
    margin-top: 22px;
  }

  /* ── Button styling for modals ── */
  .kh-btn-white {
    height: 42px;
    padding: 0 24px;
    border: 1.5px solid var(--primary);
    border-radius: 8px;
    background: white;
    font-size: 15px;
    font-weight: 600;
    color: var(--primary);
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: all 0.2s;
  }

  .kh-btn-white:hover {
    background: var(--primary);
    color: white;
  }

  /* ── Success modal ── */
  .kh-success-circle {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    background: rgba(162, 98, 9, 0.1);
    border: 2px solid rgba(162, 98, 9, 0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary);
    margin: 8px auto 20px;
  }

  .kh-success-title {
    font-size: 18px;
    font-weight: 700;
    color: #222;
    margin-bottom: 8px;
  }

  .kh-success-sub {
    font-size: 13px;
    color: #888;
    line-height: 1.5;
    margin-bottom: 20px;
  }

  .kh-btn-continue {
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
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .kh-btn-continue:hover { opacity: 0.88; }

  /* ── Delete confirm ── */
  .kh-del-text {
    font-size: 16px;
    font-weight: 600;
    color: #222;
    margin-bottom: 28px;
  }
`

const TRANG_THAI_MAP = {
  'da-lien-he':     { label: 'Đã liên hệ',     color: '#d78e3b' },
  'dang-tien-hanh': { label: 'Đang tiến hành', color: '#ef4444' },
  'chua-lien-he':   { label: 'Chưa liên hệ',   color: '#01c147' },
}

const STATUS_OPTS = [
  { value: '',                label: 'Trạng thái'     },
  { value: 'da-lien-he',     label: 'Đã liên hệ'     },
  { value: 'dang-tien-hanh', label: 'Đang tiến hành' },
  { value: 'chua-lien-he',   label: 'Chưa liên hệ'   },
]

/* ── helpers ── */
function Field({ label, value, onChange, disabled, options }) {
  return (
    <div className="kh-field">
      <span className="kh-flabel">{label}</span>
      {options ? (
        <select className="kh-finput" value={value ?? ''} onChange={onChange} disabled={disabled}>
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : (
        <input className="kh-finput" value={value ?? ''} onChange={onChange} disabled={disabled} />
      )}
    </div>
  )
}

function Badge({ label }) {
  return <div className="kh-badge">{label}</div>
}

function Overlay({ children, onClose }) {
  return (
    <div className="kh-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      {children}
    </div>
  )
}

/* ── SUCCESS ── */
function SuccessModal({ message, onContinue }) {
  return (
    <Overlay onClose={onContinue}>
      <div className="kh-modal-box kh-modal-sm">
        <div className="kh-success-circle">
          <Check size={30} strokeWidth={2.5} />
        </div>
        <h3 className="kh-success-title">Thành công</h3>
        <p className="kh-success-sub">{message}</p>
        <button className="kh-btn-continue" onClick={onContinue}>
          Tiếp tục
        </button>
      </div>
    </Overlay>
  )
}

/* ── CREATE ── */
function CreateModal({ onClose, onSave }) {
  const [f, setF] = useState({
    tenDN: '', ten: '', maKH: '', loaiHinh: '',
    email: '', lienHe: '', trangThai: '', phuTrach: '', phuTrach2: '',
  })
  const s = k => e => setF(p => ({ ...p, [k]: e.target.value }))

  return (
    <Overlay onClose={onClose}>
      <div className="kh-modal-box">
        <div className="kh-modal-header">
          <span className="kh-modal-title">Tạo mới khách hàng</span>
          <button className="kh-icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="kh-badge-row"><Badge label="Thông tin cơ bản" /></div>

        <div className="kh-grid3">
          <Field label="Tên doanh nghiệp"  value={f.tenDN}     onChange={s('tenDN')}    />
          <Field label="Tên khách hàng"    value={f.ten}       onChange={s('ten')}      />
          <Field label="Mã khách hàng"     value={f.maKH}      onChange={s('maKH')}     />
          <Field label="Loại hình"         value={f.loaiHinh}  onChange={s('loaiHinh')} />
          <Field label="Email liên hệ"     value={f.email}     onChange={s('email')}    />
          <Field label="Số liên hệ"        value={f.lienHe}    onChange={s('lienHe')}   />
          <Field label="Trạng thái" value={f.trangThai} onChange={s('trangThai')} options={STATUS_OPTS} />
          <Field label="Người phụ trách 1" value={f.phuTrach}  onChange={s('phuTrach')}  />
          <Field label="Người phụ trách 2" value={f.phuTrach2} onChange={s('phuTrach2')} />
        </div>

        <div className="kh-footer">
          <button className="kh-btn-white" onClick={onClose}>Hủy</button>
          <button className="kh-btn-white" onClick={() => onSave(f)}>Lưu</button>
        </div>
      </div>
    </Overlay>
  )
}

/* ── DETAIL ── */
function DetailModal({ kh, onClose, onEdit, onDelete }) {
  const isDN = kh.loaiHinh === 'Doanh nghiệp'
  const tt   = TRANG_THAI_MAP[kh.trangThai]

  return (
    <Overlay onClose={onClose}>
      <div className="kh-modal-box">
        <div className="kh-modal-header">
          <span className="kh-modal-title">Chi tiết khách hàng</span>
          <button className="kh-icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        {/* Badge + action icons next to badge */}
        <div className="kh-badge-row">
          <Badge label="Chi tiết khách hàng" />
          <button className="kh-act-edit" title="Sửa thông tin" onClick={onEdit}>
            <Pencil size={14} />
          </button>
          <button className="kh-act-del" title="Xóa khách hàng" onClick={onDelete}>
            <UserX size={14} />
          </button>
        </div>

        {isDN ? (
          <>
            <div className="kh-grid3">
              <Field label="Tên doanh nghiệp"  value={kh.tenDN}    disabled />
              <Field label="Tên khách hàng"    value={kh.ten}      disabled />
              <Field label="Mã khách hàng"     value={kh.maKH}     disabled />
              <Field label="Loại hình"         value={kh.loaiHinh} disabled />
              <Field label="Email"             value={kh.email}    disabled />
              <Field label="Số liên hệ"        value={kh.lienHe}   disabled />
              <Field label="Trạng thái"        value={tt?.label}   disabled />
              <Field label="Người phụ trách 1" value={kh.phuTrach}  disabled />
              <Field label="Người phụ trách 2" value={kh.phuTrach2 ?? 'Không'} disabled />
              <Field label="Mã hợp đồng"       value={kh.maHD}     disabled />
              <Field label="Nguồn khách hàng"  value={kh.nguon}    disabled />
            </div>

            <div className="kh-divider" />

            {/* Trạng thái khách hàng */}
            <div className="kh-badge-row"><Badge label="Trạng thái khách hàng" /></div>

            <div className="kh-stats-wrap">
              {/* Số lần liên hệ - riêng */}
              <div className="kh-stat-main">
                <span className="kh-stat-lbl">Số lần liên hệ</span>
                <div className="kh-stat-box">{kh.soLanLienHe ?? 0}</div>
              </div>

              {/* Divider */}
              <div className="kh-stat-divider" />

              {/* 3 stats còn lại */}
              <div className="kh-stat-group">
                {[
                  { lbl: 'Cuộc gọi', val: kh.cuocGoi    ?? 0 },
                  { lbl: 'Email',    val: kh.emailCount  ?? 0 },
                  { lbl: 'Cuộc hẹn', val: kh.cuocHen    ?? 0 },
                ].map(s => (
                  <div key={s.lbl} className="kh-stat-item">
                    <span className="kh-stat-lbl">{s.lbl}</span>
                    <div className="kh-stat-box">{s.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mô tả - plain text, không dùng input */}
            <div className="kh-mota-row">
              <span className="kh-mota-label">
                Mô tả<br />chi tiết
              </span>
              <span className="kh-mota-value">{kh.henNgay}</span>
            </div>
          </>
        ) : (
          <>
            <div className="kh-grid3">
              <Field label="Tên khách hàng"    value={kh.ten}      disabled />
              <Field label="Loại hình"         value={kh.loaiHinh} disabled />
              <Field label="Số liên hệ 1"      value={kh.lienHe}   disabled />
              <Field label="Email"             value={kh.email}    disabled />
              <Field label="Người phụ trách 1" value={kh.phuTrach}  disabled />
              <Field label="Người phụ trách 2" value={kh.phuTrach2 ?? 'Không'} disabled />
              <Field label="Trạng thái"        value={tt?.label}   disabled />
              <Field label="Nguồn khách hàng"  value={kh.nguon}    disabled />
            </div>

            <div className="kh-divider" />
            <div className="kh-badge-row"><Badge label="Thông tin hóa đơn" /></div>

            {kh.hoaDon?.length ? (
              <div className="kh-hd-wrap">
                <table className="kh-hd-table">
                  <thead>
                    <tr>
                      <th style={{ width: 40 }}>STT</th>
                      <th>Mã SP</th>
                      <th>Tên SP</th>
                      <th>Số lượng</th>
                      <th style={{ textAlign: 'right' }}>Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {kh.hoaDon.map(item => (
                      <tr key={item.stt}>
                        <td>{item.stt}</td>
                        <td>{item.maSP}</td>
                        <td>{item.tenSP}</td>
                        <td>{item.soLuong}</td>
                        <td style={{ textAlign: 'right' }}>
                          {item.thanhTien.toLocaleString('vi-VN')}đ
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="kh-hd-total">
                  Tổng: {kh.hoaDon.reduce((s, i) => s + i.thanhTien, 0).toLocaleString('vi-VN')}đ
                </div>
              </div>
            ) : (
              <p style={{ color: '#999', fontSize: 13 }}>Chưa có hóa đơn</p>
            )}
          </>
        )}
      </div>
    </Overlay>
  )
}

/* ── EDIT ── */
function EditModal({ kh, onClose, onSave }) {
  const [f, setF] = useState({
    tenDN: kh.tenDN ?? '', ten: kh.ten ?? '', maKH: kh.maKH ?? '',
    loaiHinh: kh.loaiHinh ?? '', email: kh.email ?? '', lienHe: kh.lienHe ?? '',
    trangThai: kh.trangThai ?? '', phuTrach: kh.phuTrach ?? '', phuTrach2: kh.phuTrach2 ?? '',
    maHD: kh.maHD ?? '', nguon: kh.nguon ?? '',
    soLanLienHe: kh.soLanLienHe ?? 0,
    cuocGoi:     kh.cuocGoi     ?? 0,
    emailCount:  kh.emailCount  ?? 0,
    cuocHen:     kh.cuocHen     ?? 0,
    henNgay:     kh.henNgay     ?? '',
  })
  const s  = k => e => setF(p => ({ ...p, [k]: e.target.value }))
  const isDN = kh.loaiHinh === 'Doanh nghiệp'

  return (
    <Overlay onClose={onClose}>
      <div className="kh-modal-box">
        <div className="kh-modal-header">
          <span className="kh-modal-title">Sửa thông tin khách hàng</span>
          <button className="kh-icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="kh-badge-row"><Badge label="Chi tiết khách hàng" /></div>

        {isDN ? (
          <>
            <div className="kh-grid3">
              <Field label="Tên doanh nghiệp"  value={f.tenDN}    onChange={s('tenDN')}    />
              <Field label="Tên khách hàng"    value={f.ten}      onChange={s('ten')}      />
              <Field label="Mã khách hàng"     value={f.maKH}     onChange={s('maKH')}     />
              <Field label="Loại hình"         value={f.loaiHinh} onChange={s('loaiHinh')} />
              <Field label="Email"             value={f.email}    onChange={s('email')}    />
              <Field label="Số liên hệ"        value={f.lienHe}   onChange={s('lienHe')}   />
              <Field label="Trạng thái" value={f.trangThai} onChange={s('trangThai')} options={STATUS_OPTS} />
              <Field label="Người phụ trách 1" value={f.phuTrach}  onChange={s('phuTrach')}  />
              <Field label="Người phụ trách 2" value={f.phuTrach2} onChange={s('phuTrach2')} />
              <Field label="Mã hợp đồng"       value={f.maHD}     onChange={s('maHD')}     />
              <Field label="Nguồn khách hàng"  value={f.nguon}    onChange={s('nguon')}    />
            </div>

            <div className="kh-divider" />
            <div className="kh-badge-row"><Badge label="Trạng thái khách hàng" /></div>

            <div className="kh-stats-wrap">
              <div className="kh-stat-main">
                <span className="kh-stat-lbl">Số lần liên hệ</span>
                <input
                  type="number"
                  className="kh-stat-box kh-stat-editable"
                  value={f.soLanLienHe}
                  onChange={e => setF(p => ({ ...p, soLanLienHe: +e.target.value }))}
                />
              </div>
              <div className="kh-stat-divider" />
              <div className="kh-stat-group">
                {[
                  { lbl: 'Cuộc gọi', key: 'cuocGoi'    },
                  { lbl: 'Email',    key: 'emailCount'  },
                  { lbl: 'Cuộc hẹn', key: 'cuocHen'    },
                ].map(st => (
                  <div key={st.lbl} className="kh-stat-item">
                    <span className="kh-stat-lbl">{st.lbl}</span>
                    <input
                      type="number"
                      className="kh-stat-box kh-stat-editable"
                      value={f[st.key]}
                      onChange={e => setF(p => ({ ...p, [st.key]: +e.target.value }))}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="kh-mota-row">
              <span className="kh-mota-label">Mô tả<br />chi tiết</span>
              <input
                className="kh-finput"
                style={{ flex: 1 }}
                value={f.henNgay}
                onChange={e => setF(p => ({ ...p, henNgay: e.target.value }))}
              />
            </div>
          </>
        ) : (
          <div className="kh-grid3">
            <Field label="Tên khách hàng"    value={f.ten}      onChange={s('ten')}      />
            <Field label="Loại hình"         value={f.loaiHinh} onChange={s('loaiHinh')} />
            <Field label="Số liên hệ 1"      value={f.lienHe}   onChange={s('lienHe')}   />
            <Field label="Email"             value={f.email}    onChange={s('email')}    />
            <Field label="Người phụ trách 1" value={f.phuTrach}  onChange={s('phuTrach')}  />
            <Field label="Người phụ trách 2" value={f.phuTrach2} onChange={s('phuTrach2')} />
            <Field label="Trạng thái" value={f.trangThai} onChange={s('trangThai')} options={STATUS_OPTS} />
            <Field label="Nguồn khách hàng"  value={f.nguon}    onChange={s('nguon')}    />
          </div>
        )}

        <div className="kh-footer">
          <button className="kh-btn-white" onClick={onClose}>Hủy</button>
          <button className="kh-btn-white" onClick={() => onSave({ ...kh, ...f })}>Lưu</button>
        </div>
      </div>
    </Overlay>
  )
}

/* ── DELETE CONFIRM ── */
function DeleteModal({ onClose, onConfirm }) {
  return (
    <Overlay onClose={onClose}>
      <div className="kh-modal-box kh-modal-sm">
        <p className="kh-del-text">Xóa thông tin khách hàng?</p>
        <div className="kh-footer">
          <button className="kh-btn-white" onClick={onClose}>Hủy</button>
          <button className="kh-btn-white" onClick={onConfirm}>Xác nhận</button>
        </div>
      </div>
    </Overlay>
  )
}

/* ── MAIN ── */
export default function KhachHang() {
  const [customers, setCustomers] = useState(initialList)
  const [search,    setSearch]    = useState('')
  const [modal,     setModal]     = useState(null)
  const [selId,     setSelId]     = useState(null)

  const selected = customers.find(c => c.id === selId)

  const filtered = customers.filter(kh =>
    kh.ten.toLowerCase().includes(search.toLowerCase()) ||
    kh.phuTrach.toLowerCase().includes(search.toLowerCase())
  )

  const openDetail = id => { setSelId(id); setModal('detail') }
  const closeAll   = ()  => { setModal(null); setSelId(null) }

  const handleCreate = form => {
    const newId = Math.max(0, ...customers.map(c => c.id)) + 1
    setCustomers(p => [...p, {
      id: newId,
      ten:      form.ten      || 'Khách hàng mới',
      tenDN:    form.tenDN,
      maKH:     form.maKH,
      loaiHinh: form.loaiHinh || 'Cá nhân',
      phuTrach: form.phuTrach || '',
      phuTrach2:form.phuTrach2|| '',
      trangThai:form.trangThai|| 'chua-lien-he',
      lienHe:   form.lienHe  || '',
      email:    form.email   || '',
      ngayTao:  new Date().toLocaleDateString('vi-VN'),
    }])
    setModal('success-edit')
  }

  const handleSave = updated => {
    setCustomers(p => p.map(c => c.id === updated.id ? updated : c))
    setModal('success-edit')
  }

  const handleDelete = () => {
    setCustomers(p => p.filter(c => c.id !== selId))
    setModal('success-delete')
  }

  return (
    <>
      <style>{css}</style>
      <div>
        <div className="kh-search-row">
          <div className="kh-search-wrap">
            <Search size={18} strokeWidth={1.8} className="kh-search-icon" />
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

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tên KH</th>
                <th>Loại hình</th>
                <th>Người phụ trách</th>
                <th>Trạng thái</th>
                <th>Liên hệ</th>
                <th>Ngày tạo</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(kh => {
                const tt = TRANG_THAI_MAP[kh.trangThai]
                return (
                  <tr key={kh.id} className="kh-row-clickable" onClick={() => openDetail(kh.id)}>
                    <td style={{ fontWeight: 600 }}>{kh.ten}</td>
                    <td>{kh.loaiHinh}</td>
                    <td>{kh.phuTrach}</td>
                    <td style={{ color: tt?.color, fontWeight: 600 }}>{tt?.label}</td>
                    <td>{kh.lienHe}</td>
                    <td>{kh.ngayTao}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modal === 'create' && (
        <CreateModal onClose={closeAll} onSave={handleCreate} />
      )}
      {modal === 'detail' && selected && (
        <DetailModal
          kh={selected}
          onClose={closeAll}
          onEdit={() => setModal('edit')}
          onDelete={() => setModal('delete')}
        />
      )}
      {modal === 'edit' && selected && (
        <EditModal kh={selected} onClose={() => setModal('detail')} onSave={handleSave} />
      )}
      {modal === 'delete' && (
        <DeleteModal onClose={() => setModal('detail')} onConfirm={handleDelete} />
      )}
      {modal === 'success-edit' && (
        <SuccessModal
          message="Sửa thông tin khách hàng thành công"
          onContinue={closeAll}
        />
      )}
      {modal === 'success-delete' && (
        <SuccessModal
          message="Xóa thông tin khách hàng thành công"
          onContinue={closeAll}
        />
      )}
    </>
  )
}
