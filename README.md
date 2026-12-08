# PRISM CRAFT UI — Thư viện 81 UI Components Đa Phong Cách

Thư viện UI Components hiện đại, chuyên nghiệp và tái sử dụng cao được xây dựng trên nền tảng **React 19 + TypeScript Strict + Vite 6 + Tailwind CSS v4 + Lucide Icons**, tuân thủ hệ thống **PRISM CRAFT Design System** hai chế độ **Light / Dark**.

---

## 1. Khởi chạy & Biên dịch

```bash
# Cài đặt phụ thuộc
npm install

# Khởi chạy môi trường phát triển & Interactive Showcase
npm run dev

# Kiểm tra TypeScript strict & đóng gói Production
npm run build
```

---

## 2. Cấu trúc Thư mục Dự án

```text
src/
├── components/
│   ├── index.ts              # Điểm xuất tập trung toàn bộ 8 nhóm ('@/components')
│   ├── buttons/              # Nhóm A: 11 mẫu Button (Primary..ToggleButtonGroup)
│   ├── cards/                # Nhóm B: 10 mẫu Card (Product..NotificationCard)
│   ├── navigation/           # Nhóm C: 9 mẫu Điều hướng an toàn với Router
│   ├── forms/                # Nhóm D: 11 mẫu Biểu mẫu & Xác thực thực tế
│   ├── data-display/         # Nhóm E: 10 mẫu Hiển thị dữ liệu (DataTable..EmptyState)
│   ├── feedback/             # Nhóm F: 11 mẫu Phản hồi & Lớp phủ (Toast..SuccessState)
│   ├── visual/               # Nhóm G: 12 mẫu Hiệu ứng thị giác & Chuyển động GPU
│   └── dashboard/            # Nhóm H: 10 mẫu Widget điều hành Bento & Biểu đồ SVG
├── context/
│   └── ThemeContext.tsx      # Quản lý chuyển đổi Light / Dark Theme
├── hooks/
│   ├── useOverlayTriggers.ts # FocusTrap, ClickOutside, EscapeKey, ScrollLock, AnimatedMount
│   └── useReducedMotion.ts   # Tự động theo dõi cài đặt prefers-reduced-motion
├── lib/
│   └── cn.ts                 # Hàm ghép class gọn nhẹ không phụ thuộc ngoài
├── registry/
│   └── componentRegistry.ts  # Danh mục đặc tả 81 UI Components (A -> H)
├── showcase/                 # Giao diện Interactive Playground đa thiết bị (React.lazy)
└── styles/
    ├── tokens.css            # Hệ biến ngữ nghĩa --ds-* (Light & Dark Mode)
    └── index.css             # Ánh xạ Tailwind v4 @theme & GPU Keyframes
```

---

## 3. Hướng dẫn Tái sử dụng trong Dự án

Bạn có thể import tập trung từ `@/components` hoặc theo từng nhóm chuyên biệt:

```tsx
import {
  PrimaryButton,
  ProductCard,
  ResponsiveNavbar,
  InputField,
  useFormValidation,
  DataTable,
  Badge,
  Modal,
  useToast,
  SpotlightEffect,
  RevenueOverview,
} from '@/components';
```

### Nguyên tắc tích hợp thực tế
- **Tích hợp API & Database:** Toàn bộ Components nhận 100% dữ liệu qua Props, không nhúng cứng dữ liệu giả trong mã nguồn Component. Dữ liệu mẫu `SHOWCASE_DEMO_*` chỉ nằm riêng trong thư mục `src/showcase/`.
- **Bảo toàn Routing:** Các Component Nhóm C (`ResponsiveNavbar`, `Sidebar`, `Breadcrumb`, `BottomNavigation`...) hỗ trợ `href` và `onNavigate(key, item)` giúp kết nối với React Router / Next.js mà không tự ý đổi URL cứng hay ảnh hưởng quyền truy cập.
- **Trợ năng & Hiệu năng:** Hỗ trợ điều hướng bàn phím (`Tab`, `Esc`, phím mũi tên), `FocusTrap` trong `Modal`/`Drawer`, vùng chạm cảm ứng `>= 44x44px` trên Mobile, cỡ chữ Input `16px` chống iOS auto-zoom và tôn trọng `prefers-reduced-motion`.
