import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard'
import KhachHang from './pages/KhachHang'
import SanPham from './pages/SanPham'
import HopDong from './pages/HopDong'
import NhanVien from './pages/NhanVien'
import CaiDat from './pages/CaiDat'
import TaiKhoan from './pages/TaiKhoan'
import TroChuyenPage from './pages/TroChuyenPage'
import Login from './pages/Login'

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

// Public Route wrapper (redirect to dashboard if already logged in)
function PublicRoute({ children }) {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  
  if (isLoggedIn) {
    return <Navigate to="/dashboard" replace />
  }
  
  return children
}

export default function App() {
  return (
    <Routes>
      {/* Login route */}
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />

      {/* Protected routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard/*" element={<Dashboard />} />
        <Route path="khach-hang" element={<KhachHang />} />
        <Route path="san-pham/*" element={<SanPham />} />
        <Route path="hop-dong" element={<HopDong />} />
        <Route path="nhan-vien" element={<NhanVien />} />
        <Route path="cai-dat/*" element={<CaiDat />} />
        <Route path="tai-khoan" element={<TaiKhoan />} />
      </Route>
      
      <Route path="/tro-chuyen" element={
        <ProtectedRoute>
          <TroChuyenPage />
        </ProtectedRoute>
      } />
    </Routes>
  )
}
