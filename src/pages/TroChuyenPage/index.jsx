import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ArrowLeft, Bell, User, Send, Paperclip, Info, Monitor } from 'lucide-react'

const css = `
  .tcc-shell {
    display: flex;
    flex-direction: column;
    height: 100vh;
    background: #f5f5f5;
  }

  /* Top bar */
  .tcc-topbar {
    height: 56px;
    background: white;
    display: flex;
    align-items: center;
    padding: 0 20px;
    gap: 12px;
    border-bottom: 1px solid rgba(0,0,0,0.08);
    flex-shrink: 0;
  }

  .tcc-back-btn {
    width: 32px;
    height: 32px;
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary);
    border-radius: 8px;
    transition: background 0.2s;
    flex-shrink: 0;
  }

  .tcc-back-btn:hover { background: var(--bg); }

  .tcc-top-title {
    font-size: 20px;
    font-weight: 800;
    color: var(--primary);
    flex: 1;
  }

  .tcc-top-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .tcc-top-icon-btn {
    width: 32px;
    height: 32px;
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    border-radius: 8px;
  }

  .tcc-top-user {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    color: #222;
  }

  .tcc-top-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: var(--primary-light);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 12px;
    color: var(--primary);
  }

  /* Main body */
  .tcc-body {
    display: flex;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }

  /* Left sidebar */
  .tcc-sidebar {
    width: 220px;
    background: white;
    border-right: 1px solid rgba(0,0,0,0.07);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
  }

  .tcc-sidebar-search {
    padding: 12px 12px 8px;
    flex-shrink: 0;
  }

  .tcc-search-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 10px;
    border: 1px solid rgba(0,0,0,0.12);
    border-radius: 8px;
    background: #f9f9f9;
  }

  .tcc-search-wrap input {
    border: none;
    background: transparent;
    font-size: 13px;
    font-family: 'Inter', sans-serif;
    color: #333;
    outline: none;
    flex: 1;
  }

  .tcc-search-wrap input::placeholder { color: rgba(0,0,0,0.3); }

  /* Filter tabs */
  .tcc-filter-tabs {
    display: flex;
    padding: 0 12px 8px;
    gap: 0;
    border-bottom: 1px solid rgba(0,0,0,0.07);
    flex-shrink: 0;
  }

  .tcc-filter-tab {
    flex: 1;
    height: 28px;
    border: none;
    background: transparent;
    font-size: 12px;
    font-weight: 500;
    color: #888;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    border-bottom: 2px solid transparent;
    transition: color 0.15s, border-color 0.15s;
  }

  .tcc-filter-tab.active {
    color: var(--primary);
    border-bottom-color: var(--primary);
    font-weight: 700;
  }

  /* Conversation list */
  .tcc-conv-list {
    flex: 1;
    overflow-y: auto;
  }

  .tcc-conv-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 12px;
    cursor: pointer;
    border-bottom: 1px solid rgba(0,0,0,0.05);
    transition: background 0.15s;
  }

  .tcc-conv-item:hover { background: rgba(162,98,9,0.04); }
  .tcc-conv-item.active { background: rgba(162,98,9,0.08); }

  .tcc-conv-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 14px;
    color: white;
  }

  .tcc-conv-info { flex: 1; min-width: 0; }

  .tcc-conv-name {
    font-size: 13px;
    font-weight: 700;
    color: #222;
    margin-bottom: 2px;
  }

  .tcc-conv-last {
    font-size: 12px;
    color: #999;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .tcc-conv-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
    flex-shrink: 0;
  }

  .tcc-conv-time {
    font-size: 11px;
    color: #bbb;
  }

  .tcc-unread-dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #01c147;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 700;
    color: white;
  }

  .tcc-sent-check {
    color: #01c147;
  }

  /* Main chat area */
  .tcc-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    background: #f5f5f5;
  }

  /* Chat header */
  .tcc-chat-header {
    background: white;
    border-bottom: 1px solid rgba(0,0,0,0.07);
    padding: 12px 20px;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .tcc-chat-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #a0c4a0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 15px;
    color: white;
    flex-shrink: 0;
  }

  .tcc-chat-name {
    font-size: 15px;
    font-weight: 700;
    color: #222;
    margin-bottom: 2px;
  }

  .tcc-chat-status {
    font-size: 12px;
    color: #01c147;
    font-weight: 500;
  }

  .tcc-chat-actions {
    margin-left: auto;
    display: flex;
    gap: 6px;
  }

  .tcc-chat-icon-btn {
    width: 32px;
    height: 32px;
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #888;
    border-radius: 8px;
  }

  /* Messages area */
  .tcc-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .tcc-msg-row {
    display: flex;
    align-items: flex-end;
    gap: 8px;
  }

  .tcc-msg-row.me {
    flex-direction: row-reverse;
  }

  .tcc-msg-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #a0c4a0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 12px;
    color: white;
    flex-shrink: 0;
  }

  .tcc-bubble {
    max-width: 60%;
    background: white;
    border-radius: 12px 12px 12px 2px;
    padding: 10px 14px;
    font-size: 13px;
    color: #333;
    line-height: 1.5;
    box-shadow: 0 1px 2px rgba(0,0,0,0.08);
  }

  .tcc-msg-row.me .tcc-bubble {
    background: #e8f5e9;
    border-radius: 12px 12px 2px 12px;
    text-align: right;
  }

  .tcc-bubble-img {
    width: 140px;
    height: 100px;
    object-fit: cover;
    border-radius: 8px;
    display: block;
    background: #d0e8d0;
    margin-bottom: 4px;
  }

  .tcc-bubble-img-placeholder {
    width: 140px;
    height: 100px;
    border-radius: 8px;
    background: #d0d8d0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 6px;
    color: #888;
  }

  .tcc-bubble-link {
    color: var(--primary);
    font-size: 12px;
    text-decoration: none;
    word-break: break-all;
  }

  .tcc-msg-time {
    font-size: 11px;
    color: #bbb;
    margin-top: 4px;
    display: flex;
    align-items: center;
    gap: 3px;
  }

  .tcc-msg-row.me .tcc-msg-time {
    justify-content: flex-end;
  }

  .tcc-date-sep {
    text-align: center;
    font-size: 12px;
    color: #aaa;
    font-weight: 500;
    margin: 8px 0;
  }

  /* Input bar */
  .tcc-input-bar {
    background: white;
    border-top: 1px solid rgba(0,0,0,0.07);
    padding: 10px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .tcc-attach-btn {
    width: 32px;
    height: 32px;
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #aaa;
    flex-shrink: 0;
  }

  .tcc-input-field {
    flex: 1;
    border: none;
    outline: none;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    color: #333;
    background: transparent;
    min-width: 0;
  }

  .tcc-input-field::placeholder { color: rgba(0,0,0,0.3); }

  .tcc-send-btn {
    width: 34px;
    height: 34px;
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #01c147;
    flex-shrink: 0;
    transition: opacity 0.2s;
  }

  .tcc-send-btn:hover { opacity: 0.75; }
`

const CONVERSATIONS = [
  { id: 1, name: 'Mai Anh',    initials: 'MA', color: '#7BAE7F', last: 'Em chào chị',          time: '16:45', status: 'sent'    },
  { id: 2, name: 'Phương Anh', initials: 'PA', color: '#9E7BB5', last: '...đang nhập',          time: '16:45', status: 'typing'  },
  { id: 3, name: 'Lê Trang',   initials: 'LT', color: '#E08A4A', last: 'Đã',                    time: '16:45', status: 'read'    },
  { id: 4, name: 'Trần Hạnh',  initials: 'TH', color: '#5B8DB8', last: 'Mai gặp',               time: '16:45', status: 'unread'  },
]

const MESSAGES = [
  { id: 1, me: false, text: 'Chị ơi, kiểm tra giúp em sản phẩm này với ạ', hasImg: true, link: 'https://dribbble.com/shots/17742253-ui-kit-designjam', time: '' },
  { id: 2, me: true,  text: 'Để chị kiểm tra xem nhà, có gì chị báo sau, em báo khách đợi một lát nha', time: '10:42' },
  { id: 3, separator: true, label: 'Hôm nay' },
  { id: 4, me: false, text: 'Chị ơi, lên văn phòng chưa ạ', time: '15:42' },
  { id: 5, me: true,  text: 'Nay chị đi gặp khách hàng ở em', time: '15:42' },
]

export default function TroChuyenPage() {
  const navigate = useNavigate()
  const [activeConv, setActiveConv] = useState(1)
  const [filterTab, setFilterTab] = useState('all')
  const [input, setInput] = useState('')

  const active = CONVERSATIONS.find(c => c.id === activeConv)

  return (
    <>
      <style>{css}</style>
      <div className="tcc-shell">
        {/* Top bar */}
        <div className="tcc-topbar">
          <button className="tcc-back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} strokeWidth={2} />
          </button>
          <span className="tcc-top-title">Trò chuyện</span>
          <div className="tcc-top-actions">
            <button className="tcc-top-icon-btn"><Bell size={18} strokeWidth={1.8} /></button>
            <div className="tcc-top-user">
              <div className="tcc-top-avatar">T</div>
              Tomas
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="tcc-body">
          {/* Sidebar */}
          <div className="tcc-sidebar">
            <div className="tcc-sidebar-search">
              <div className="tcc-search-wrap">
                <Search size={14} style={{ color: 'rgba(0,0,0,0.3)', flexShrink: 0 }} />
                <input type="text" placeholder="Tìm kiếm" />
              </div>
            </div>
            <div className="tcc-filter-tabs">
              {['Tất cả', 'Chưa đọc', 'Nhóm'].map((t, i) => {
                const key = ['all', 'unread', 'group'][i]
                return (
                  <button
                    key={key}
                    className={`tcc-filter-tab${filterTab === key ? ' active' : ''}`}
                    onClick={() => setFilterTab(key)}
                  >
                    {t}
                  </button>
                )
              })}
            </div>
            <div className="tcc-conv-list">
              {CONVERSATIONS.map(c => (
                <div
                  key={c.id}
                  className={`tcc-conv-item${activeConv === c.id ? ' active' : ''}`}
                  onClick={() => setActiveConv(c.id)}
                >
                  <div className="tcc-conv-avatar" style={{ background: c.color }}>
                    {c.initials}
                  </div>
                  <div className="tcc-conv-info">
                    <p className="tcc-conv-name">{c.name}</p>
                    <p className="tcc-conv-last" style={{ color: c.status === 'typing' ? '#999' : undefined, fontStyle: c.status === 'typing' ? 'italic' : undefined }}>
                      {c.last}
                    </p>
                  </div>
                  <div className="tcc-conv-right">
                    <span className="tcc-conv-time">{c.time}</span>
                    {c.status === 'unread'
                      ? <div className="tcc-unread-dot">2</div>
                      : c.status === 'sent' || c.status === 'read'
                        ? <span className="tcc-sent-check">✓</span>
                        : null
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main chat */}
          <div className="tcc-main">
            {/* Chat header */}
            <div className="tcc-chat-header">
              <div className="tcc-chat-avatar" style={{ background: active?.color }}>
                {active?.initials}
              </div>
              <div>
                <p className="tcc-chat-name">{active?.name}</p>
                <p className="tcc-chat-status">hoạt động</p>
              </div>
              <div className="tcc-chat-actions">
                <button className="tcc-chat-icon-btn"><Monitor size={18} strokeWidth={1.5} /></button>
                <button className="tcc-chat-icon-btn"><Info size={18} strokeWidth={1.5} /></button>
              </div>
            </div>

            {/* Messages */}
            <div className="tcc-messages">
              {MESSAGES.map(msg => {
                if (msg.separator) {
                  return <div key={msg.id} className="tcc-date-sep">{msg.label}</div>
                }
                return (
                  <div key={msg.id} className={`tcc-msg-row${msg.me ? ' me' : ''}`}>
                    {!msg.me && (
                      <div className="tcc-msg-avatar" style={{ background: active?.color }}>
                        {active?.initials}
                      </div>
                    )}
                    <div>
                      <div className="tcc-bubble">
                        {msg.hasImg && (
                          <div className="tcc-bubble-img-placeholder">
                            <Monitor size={32} strokeWidth={1} />
                          </div>
                        )}
                        {msg.text}
                        {msg.link && (
                          <div>
                            <a href={msg.link} className="tcc-bubble-link" target="_blank" rel="noreferrer">
                              {msg.link}
                            </a>
                          </div>
                        )}
                      </div>
                      {msg.time && (
                        <div className="tcc-msg-time">
                          {msg.me && <span style={{ color: '#01c147' }}>✓✓</span>}
                          {msg.time}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Input bar */}
            <div className="tcc-input-bar">
              <button className="tcc-attach-btn"><Paperclip size={18} /></button>
              <input
                className="tcc-input-field"
                placeholder="Aa"
                value={input}
                onChange={e => setInput(e.target.value)}
              />
              <button className="tcc-send-btn"><Send size={18} strokeWidth={1.8} /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
