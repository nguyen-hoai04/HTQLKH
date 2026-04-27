// ===== KHÁCH HÀNG (CRM Leads) =====
export const kanhBanHangData = {
  tiemNang: {
    count: 20,
    doanhThu: '1.500.000.000',
    changeText: '+1,2% so với tháng trước',
    changePositive: false,
    phone: 2, mail: 2, fileMinus: 0, checkCircle: 0,
    customers: [
      { id: 1, name: 'CTY cổ phần ACP',  person: 'Nguyễn Thiện', revenue: '2.682.000.000', email: 'NT@gmail.com', assignee: 'LyNTT', date: '23/03/2025', time: '16:00' },
      { id: 2, name: 'CTY cổ phần ABC',  person: 'Trần Văn Bình', revenue: '1.250.000.000', email: 'tvb@gmail.com', assignee: 'HungNV', date: '24/03/2025', time: '09:00' },
      { id: 3, name: 'CTY cổ phần XINK', person: 'Lê Thị Hoa',   revenue: '3.100.000.000', email: 'lth@gmail.com', assignee: 'LyNTT', date: '25/03/2025', time: '14:30' },
      { id: 4, name: 'TNHH Minh Phát',  person: 'Phạm Đức Long', revenue: '890.000.000',   email: 'pdl@gmail.com', assignee: 'AnhTT', date: '26/03/2025', time: '10:00' },
    ],
  },
  dangLienHe: {
    count: 12,
    doanhThu: '2.100.000.000',
    changeText: '+1,2% so với tháng trước',
    changePositive: true,
    phone: 2, mail: 7, fileMinus: 0, checkCircle: 0,
    customers: [
      { id: 5, name: 'CTY cổ phần ACP',  person: 'Nguyễn Thiện', revenue: '2.682.000.000', email: 'NT@gmail.com', assignee: 'LyNTT', date: '23/03/2025', time: '16:00' },
      { id: 6, name: 'CTY cổ phần ABC',  person: 'Trần Văn Bình', revenue: '1.450.000.000', email: 'tvb@gmail.com', assignee: 'HungNV', date: '24/03/2025', time: '11:00' },
      { id: 7, name: 'CTY cổ phần XINK', person: 'Lê Thị Hoa',   revenue: '2.900.000.000', email: 'lth@gmail.com', assignee: 'LyNTT', date: '25/03/2025', time: '15:00' },
      { id: 8, name: 'TNHH Hoàng Gia',  person: 'Vũ Minh Tuấn', revenue: '760.000.000',   email: 'vmt@gmail.com', assignee: 'AnhTT', date: '27/03/2025', time: '08:30' },
    ],
  },
  daChuyenDoi: {
    count: 12,
    doanhThu: '2.234.000.000',
    changeText: '2.234.000.000',
    changePositive: null,
    phone: 29, mail: 2, fileMinus: 5, checkCircle: 0,
    customers: [
      { id: 9,  name: 'CTY cổ phần ACP',  person: 'Nguyễn Thiện', revenue: '2.682.000.000', email: 'NT@gmail.com', assignee: 'LyNTT', date: '23/03/2025', time: '16:00' },
      { id: 10, name: 'CTY cổ phần ABC',  person: 'Trần Văn Bình', revenue: '1.800.000.000', email: 'tvb@gmail.com', assignee: 'HungNV', date: '22/03/2025', time: '14:00' },
      { id: 11, name: 'CTY cổ phần XINK', person: 'Lê Thị Hoa',   revenue: '3.400.000.000', email: 'lth@gmail.com', assignee: 'LyNTT', date: '21/03/2025', time: '10:30' },
      { id: 12, name: 'TNHH Bình Minh',  person: 'Đào Quốc Tuấn', revenue: '920.000.000',   email: 'dqt@gmail.com', assignee: 'AnhTT', date: '20/03/2025', time: '09:00' },
    ],
  },
  phatSinhGiaoDich: {
    count: 12,
    doanhThu: '2.234.000.000',
    changeText: '2.234.000.000',
    changePositive: null,
    phone: 2, mail: 2, fileMinus: 0, checkCircle: 12,
    customers: [
      { id: 13, name: 'CTY cổ phần ACP',  person: 'Nguyễn Thiện', revenue: '2.682.000.000', email: 'NT@gmail.com', assignee: 'LyNTT', date: '23/03/2025', time: '16:00' },
      { id: 14, name: 'CTY cổ phần ABC',  person: 'Trần Văn Bình', revenue: '2.100.000.000', email: 'tvb@gmail.com', assignee: 'HungNV', date: '18/03/2025', time: '16:30' },
      { id: 15, name: 'CTY cổ phần XINK', person: 'Lê Thị Hoa',   revenue: '4.200.000.000', email: 'lth@gmail.com', assignee: 'LyNTT', date: '17/03/2025', time: '11:00' },
      { id: 16, name: 'TNHH Thành Công',  person: 'Ngô Bá Thành', revenue: '1.560.000.000', email: 'nbt@gmail.com', assignee: 'AnhTT', date: '16/03/2025', time: '14:00' },
    ],
  },
}

// ===== KHÁCH HÀNG TABLE =====
export const khachHangList = [
  {
    id: 1, ten: 'Nguyễn Văn A', loaiHinh: 'Doanh nghiệp', phuTrach: 'NVA',
    trangThai: 'da-lien-he', lienHe: '0123456789', ngayTao: '25/03/2025',
    // chi tiết doanh nghiệp
    tenDN: 'Công ty TNHH X', maKH: 'KH01', email: 'nguyenvana@gmail.com',
    phuTrach2: 'Không', maHD: 'HD001', nguon: 'Đối tác giới thiệu',
    soLanLienHe: 6, cuocGoi: 4, emailCount: 2, cuocHen: 0,
    moTa: 'chi tiết',
    henNgay: 'Hẹn ngày 29/03 gặp để trao đổi có thể hơn về sản phẩm',
  },
  {
    id: 2, ten: 'Nguyễn Văn B', loaiHinh: 'Cá nhân', phuTrach: 'NVA',
    trangThai: 'dang-tien-hanh', lienHe: '123456789', ngayTao: '25/03/2025',
    // chi tiết cá nhân
    maKH: 'KH02', email: 'nguyenvanb@gmail.com',
    phuTrach2: 'Không', nguon: 'Vùng lại',
    hoaDon: [
      { stt: 1, maSP: 'SP001', tenSP: 'Vải hoa sen', soLuong: 1, thanhTien: 880000 },
    ],
  },
  { id: 3, ten: 'Nguyễn Văn C', loaiHinh: 'Doanh nghiệp', phuTrach: 'NVA', trangThai: 'chua-lien-he', lienHe: '223456789', ngayTao: '25/03/2025' },
  { id: 4, ten: 'Nguyễn Văn D', loaiHinh: 'Cá nhân',      phuTrach: 'NVA', trangThai: 'chua-lien-he', lienHe: '097654432', ngayTao: '25/03/2025' },
]

// ===== SẢN PHẨM - DANH MỤC =====
export const danhMucList = [
  { id: 1, ten: 'Bàn gỗ',  ma: 'BG', moTa: 'Các loại bàn làm từ gỗ tự nhiên cao cấp' },
  { id: 2, ten: 'Bàn ăn',  ma: 'BA', moTa: 'Bàn ăn gia đình các loại' },
  { id: 3, ten: 'Gạch ốp', ma: 'GO', moTa: 'Gạch ốp tường và lát sàn trang trí' },
  { id: 4, ten: 'Bàn đá',  ma: 'BD', moTa: 'Bàn mặt đá tự nhiên cao cấp' },
]

// ===== SẢN PHẨM LIST =====
export const sanPhamList = [
  { id: 1, maSP: 'BG:07', tenSP: 'Bàn gỗ tròn',  giaTien: '2.500.000', soLuong: 10, moTa: 'Bàn gỗ hình tròn cao cấp, chất liệu gỗ tự nhiên' },
  { id: 2, maSP: 'BG:02', tenSP: 'Bàn gỗ vuông', giaTien: '1.800.000', soLuong: 15, moTa: 'Bàn gỗ hình vuông hiện đại, phù hợp mọi không gian' },
  { id: 3, maSP: 'GV:01', tenSP: 'Gạch vuông',   giaTien: '350.000',   soLuong: 200, moTa: 'Gạch vuông ốp tường, kích thước 60x60cm' },
  { id: 4, maSP: 'DT:02', tenSP: 'Gạch thoi',    giaTien: '280.000',   soLuong: 150, moTa: 'Gạch thoi trang trí, họa tiết độc đáo' },
]

// ===== HỢP ĐỒNG =====
export const hopDongList = [
  { id: 1, soHD: 'HD-2025-001', khachHang: 'CTY Cổ Phần ACP',     giaTriHD: '2.682.000.000', ngayKy: '01/01/2025', hetHan: '31/12/2025', trangThai: 'hieu-luc' },
  { id: 2, soHD: 'HD-2025-002', khachHang: 'CTY Cổ Phần ABC',     giaTriHD: '1.450.000.000', ngayKy: '15/01/2025', hetHan: '14/07/2025', trangThai: 'hieu-luc' },
  { id: 3, soHD: 'HD-2025-003', khachHang: 'CTY Cổ Phần XINK',    giaTriHD: '3.400.000.000', ngayKy: '20/02/2025', hetHan: '19/02/2026', trangThai: 'hieu-luc' },
  { id: 4, soHD: 'HD-2024-045', khachHang: 'TNHH Hoàng Gia',     giaTriHD: '760.000.000',   ngayKy: '01/06/2024', hetHan: '31/05/2025', trangThai: 'cho-ky'   },
  { id: 5, soHD: 'HD-2024-032', khachHang: 'TNHH Minh Phát',     giaTriHD: '890.000.000',   ngayKy: '01/03/2024', hetHan: '28/02/2025', trangThai: 'het-han'  },
  { id: 6, soHD: 'HD-2025-004', khachHang: 'CTY TNHH Bình Minh', giaTriHD: '920.000.000',   ngayKy: '10/03/2025', hetHan: '09/03/2026', trangThai: 'hieu-luc' },
  { id: 7, soHD: 'HD-2025-005', khachHang: 'TNHH Thành Công',    giaTriHD: '1.560.000.000', ngayKy: '05/04/2025', hetHan: '04/04/2026', trangThai: 'cho-ky'   },
  { id: 8, soHD: 'HD-2024-018', khachHang: 'Tập Đoàn Nam Việt',  giaTriHD: '5.800.000.000', ngayKy: '01/01/2024', hetHan: '31/12/2024', trangThai: 'het-han'  },
]

// ===== NHÂN VIÊN =====
export const nhanVienList = [
  { id: 1,  ten: 'Nguyễn Thị Ly',     chucVu: 'Trưởng phòng KD', phongBan: 'Kinh doanh',   email: 'ly.ntt@techdecor.vn',   sdt: '0901111001', trangThai: 'active' },
  { id: 2,  ten: 'Trần Văn Hùng',     chucVu: 'Nhân viên KD',    phongBan: 'Kinh doanh',   email: 'hung.tv@techdecor.vn',  sdt: '0901111002', trangThai: 'active' },
  { id: 3,  ten: 'Lê Thị Thu Anh',    chucVu: 'Kế toán trưởng', phongBan: 'Kế toán',       email: 'anh.ltt@techdecor.vn',  sdt: '0901111003', trangThai: 'active' },
  { id: 4,  ten: 'Phạm Văn Tùng',     chucVu: 'Lập trình viên', phongBan: 'CNTT',           email: 'tung.pv@techdecor.vn',  sdt: '0901111004', trangThai: 'active' },
  { id: 5,  ten: 'Hoàng Thị Mai',     chucVu: 'Thiết kế nội thất', phongBan: 'Thiết kế',    email: 'mai.ht@techdecor.vn',   sdt: '0901111005', trangThai: 'active' },
  { id: 6,  ten: 'Vũ Quang Minh',     chucVu: 'Quản lý kho',    phongBan: 'Kho vận',        email: 'minh.vq@techdecor.vn',  sdt: '0901111006', trangThai: 'active' },
  { id: 7,  ten: 'Đỗ Thị Ngọc',       chucVu: 'HR Manager',      phongBan: 'Nhân sự',       email: 'ngoc.dt@techdecor.vn',  sdt: '0901111007', trangThai: 'active' },
  { id: 8,  ten: 'Bùi Văn Thắng',     chucVu: 'Nhân viên KD',   phongBan: 'Kinh doanh',    email: 'thang.bv@techdecor.vn', sdt: '0901111008', trangThai: 'nghi-phep' },
  { id: 9,  ten: 'Ngô Thị Hường',     chucVu: 'Kế toán',        phongBan: 'Kế toán',        email: 'huong.nt@techdecor.vn', sdt: '0901111009', trangThai: 'active' },
  { id: 10, ten: 'Lý Văn Phúc',       chucVu: 'Trưởng kho',     phongBan: 'Kho vận',        email: 'phuc.lv@techdecor.vn',  sdt: '0901111010', trangThai: 'nghi-viec' },
]

// ===== PHÂN VIỆC (Tasks) =====
export const tasksData = {
  canLam: [
    { id: 1, title: 'Gọi điện follow-up CTY ACP', desc: 'Liên hệ xác nhận báo giá đã gửi qua email', assignee: 'LyNTT', due: '14/04/2025', priority: 'high' },
    { id: 2, title: 'Soạn hợp đồng XINK Corp',    desc: 'Dự thảo hợp đồng mua bán nội thất giá trị lớn', assignee: 'AnhTT', due: '15/04/2025', priority: 'high' },
    { id: 3, title: 'Cập nhật catalog sản phẩm',  desc: 'Thêm bộ sưu tập sofa mới Q2/2025',           assignee: 'MaiHT', due: '18/04/2025', priority: 'medium' },
    { id: 4, title: 'Báo cáo doanh thu tháng 3',  desc: 'Tổng hợp số liệu và gửi ban giám đốc',       assignee: 'AnhLTT', due: '20/04/2025', priority: 'low' },
  ],
  dangLam: [
    { id: 5, title: 'Demo sản phẩm cho Hoàng Gia', desc: 'Chuẩn bị showroom và tài liệu thuyết trình', assignee: 'HungTV', due: '16/04/2025', priority: 'high' },
    { id: 6, title: 'Triển khai CRM module báo cáo', desc: 'Tích hợp dashboard báo cáo real-time',      assignee: 'TungPV', due: '20/04/2025', priority: 'medium' },
    { id: 7, title: 'Kiểm kê kho Q1/2025',           desc: 'Đối chiếu số liệu tồn kho thực tế vs hệ thống', assignee: 'MinhVQ', due: '17/04/2025', priority: 'medium' },
  ],
  hoanThanh: [
    { id: 8,  title: 'Ký hợp đồng với Nam Việt',   desc: 'HD-2025-003 đã được ký kết thành công',      assignee: 'LyNTT', due: '10/04/2025', priority: 'high' },
    { id: 9,  title: 'Đào tạo nhân viên mới',       desc: 'Onboarding 2 nhân viên kinh doanh mới',      assignee: 'NgocDT', due: '08/04/2025', priority: 'medium' },
    { id: 10, title: 'Bàn giao nội thất CTY Bình Minh', desc: 'Giao hàng và lắp đặt hoàn tất',         assignee: 'MinhVQ', due: '05/04/2025', priority: 'high' },
  ],
}

// ===== BÁO CÁO (Reports) =====
export const baoCaoData = {
  tongDoanhThu:  { value: '12.450.000.000', change: '+18%', up: true },
  soHopDong:     { value: 47,               change: '+5',   up: true },
  soKhachHang:   { value: 128,              change: '+12',  up: true },
  doanhThuTrungBinh: { value: '264.000.000', change: '+3%', up: false },
  chartMonths: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'],
  chartValues: [8200, 9100, 7800, 10200, 11800, 12450],
  recentActivity: [
    { id: 1, action: 'Ký hợp đồng HD-2025-003', khachHang: 'CTY Cổ Phần XINK', giaTriHD: '3.400.000.000', date: '10/04/2025', nv: 'LyNTT' },
    { id: 2, action: 'Chuyển đổi lead thành KH', khachHang: 'TNHH Thành Công',  giaTriHD: '1.560.000.000', date: '09/04/2025', nv: 'HungTV' },
    { id: 3, action: 'Giao hàng hoàn tất',        khachHang: 'CTY TNHH Bình Minh', giaTriHD: '920.000.000',  date: '05/04/2025', nv: 'MinhVQ' },
    { id: 4, action: 'Ký hợp đồng HD-2025-002', khachHang: 'CTY Cổ Phần ABC',  giaTriHD: '1.450.000.000', date: '15/01/2025', nv: 'AnhTT' },
  ],
}
