import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

const css = `
  .login-container {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: #f5f5f5;
  }

  /* Left side - Image */
  .login-left {
    background-image: url('/login.png');
    background-size: cover;
    background-position: center;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 60px;
  }

  .login-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
  }

  .login-brand {
    position: relative;
    z-index: 1;
    color: white;
  }

  .login-brand-title {
    font-size: 42px;
    font-weight: 800;
    margin-bottom: 16px;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }

  .login-brand-desc {
    font-size: 18px;
    font-weight: 400;
    line-height: 1.6;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
    white-space: nowrap;
  }

  .login-brand-logo {
    position: absolute;
    bottom: 60px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 12px;
    color: white;
    z-index: 1;
  }

  .login-logo-icon {
    width: 48px;
    height: 48px;
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: 800;
    border: 2px solid rgba(255, 255, 255, 0.3);
  }

  .login-logo-text {
    font-size: 16px;
    font-weight: 700;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  }

  /* Right side - Form */
  .login-right {
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
  }

  .login-form-wrap {
    width: 100%;
    max-width: 420px;
  }

  .login-form-title {
    font-size: 32px;
    font-weight: 800;
    color: #222;
    margin-bottom: 32px;
  }

  .login-field {
    margin-bottom: 20px;
  }

  .login-label {
    display: block;
    font-size: 14px;
    font-weight: 500;
    color: #555;
    margin-bottom: 8px;
  }

  .login-input-wrap {
    position: relative;
  }

  .login-input {
    width: 100%;
    height: 48px;
    padding: 0 16px;
    border: 1.5px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    font-size: 15px;
    font-family: 'Inter', sans-serif;
    color: #333;
    outline: none;
    background: white;
    transition: border-color 0.2s;
    box-sizing: border-box;
  }

  .login-input:focus {
    border-color: #a26209;
  }

  .login-input::placeholder {
    color: rgba(0, 0, 0, 0.3);
  }

  .login-input-password {
    padding-right: 48px;
  }

  .login-eye-btn {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    color: #999;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s;
  }

  .login-eye-btn:hover {
    color: #a26209;
  }

  .login-options {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }

  .login-remember {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    user-select: none;
  }

  .login-remember input[type="checkbox"] {
    width: 18px;
    height: 18px;
    cursor: pointer;
    accent-color: #a26209;
  }

  .login-forgot {
    font-size: 14px;
    color: #a26209;
    text-decoration: none;
    font-weight: 500;
    transition: opacity 0.2s;
  }

  .login-forgot:hover {
    opacity: 0.8;
  }

  .login-btn {
    width: 100%;
    height: 50px;
    border: none;
    border-radius: 8px;
    background: #a26209;
    font-size: 16px;
    font-weight: 700;
    color: white;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: opacity 0.2s;
    margin-bottom: 20px;
  }

  .login-btn:hover {
    opacity: 0.9;
  }

  .login-btn:active {
    transform: scale(0.98);
  }

  .login-signup {
    text-align: center;
    font-size: 14px;
    color: #666;
  }

  .login-signup-link {
    color: #a26209;
    font-weight: 600;
    text-decoration: none;
    margin-left: 4px;
    transition: opacity 0.2s;
  }

  .login-signup-link:hover {
    opacity: 0.8;
  }

  /* Responsive */
  @media (max-width: 968px) {
    .login-container {
      grid-template-columns: 1fr;
    }

    .login-left {
      display: none;
    }
  }
`

export default function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Store login state
    localStorage.setItem('isLoggedIn', 'true')
    if (remember) {
      localStorage.setItem('rememberMe', 'true')
    }
    // Navigate to dashboard
    navigate('/dashboard')
  }

  return (
    <>
      <style>{css}</style>
      <div className="login-container">
        {/* Left side - Image with branding */}
        <div className="login-left">
          <div className="login-overlay" />
          <div className="login-brand">
            <h1 className="login-brand-title">Hệ thống TECHDECOR</h1>
            <p className="login-brand-desc">
              Giải pháp toàn diện về xây dựng, kiến trúc và thiết bị nội thất uy tín.
            </p>
          </div>
          <div className="login-brand-logo">
            <div className="login-logo-icon">T</div>
            <span className="login-logo-text">TECHDECOR</span>
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="login-right">
          <div className="login-form-wrap">
            <h2 className="login-form-title">Đăng nhập</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="login-field">
                <label className="login-label">Email</label>
                <input
                  type="email"
                  className="login-input"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="login-field">
                <label className="login-label">Mật khẩu</label>
                <div className="login-input-wrap">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="login-input login-input-password"
                    placeholder="Mật khẩu"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  <button
                    type="button"
                    className="login-eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <label className="login-remember">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  Lưu thông tin
                </label>
                <a href="#" className="login-forgot">Quên mật khẩu?</a>
              </div>

              <button type="submit" className="login-btn">
                Đăng nhập
              </button>

              <p className="login-signup">
                Bạn chưa có tài khoản?
                <a href="#" className="login-signup-link">Đăng ký</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

// Made with Bob
