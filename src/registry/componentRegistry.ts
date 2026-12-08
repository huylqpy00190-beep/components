export type ComponentGroupKey = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
export type PriorityTier = 'P0' | 'P1' | 'P2' | 'P3';
export type DesignArchetype =
  | 'Clean Editorial SaaS'
  | 'Tactile Neo-Surface'
  | 'Atmospheric Glass'
  | 'Bold Commerce & Media'
  | 'Analytical Bento';

export interface ComponentSpecItem {
  id: string;
  group: ComponentGroupKey;
  name: string;
  codeName: string;
  priority: PriorityTier;
  batch: 2 | 3 | 4 | 5 | 6;
  archetype: DesignArchetype;
  summary: string;
  status: 'ready' | 'planned';
}

export interface ComponentGroupMeta {
  key: ComponentGroupKey;
  title: string;
  viTitle: string;
  description: string;
}

export const COMPONENT_GROUPS: ComponentGroupMeta[] = [
  {
    key: 'A',
    title: 'Button Components',
    viTitle: 'Nhóm A · Hệ thống Nút bấm',
    description: '8 biến thể nút từ nguyên tử Tactile cơ bản, Loading, Toggle đến Magnetic & FAB.',
  },
  {
    key: 'B',
    title: 'Card Components',
    viTitle: 'Nhóm B · Thẻ Đa Phong cách',
    description: '10 cấu trúc Card đa bố cục: Commerce, Editorial, Glassmorphism, Bento & Interactive 3D.',
  },
  {
    key: 'C',
    title: 'Navigation Components',
    viTitle: 'Nhóm C · Điều hướng Đa thiết bị',
    description: '9 thành phần điều hướng thích ứng mượt giữa Desktop, Tablet Rail và Mobile Drawer/Dock.',
  },
  {
    key: 'D',
    title: 'Form Components',
    viTitle: 'Nhóm D · Biểu mẫu & Xác thực',
    description: '11 điều khiển nhập liệu chuẩn trợ năng ARIA với kiểm lỗi thực tế UX-First.',
  },
  {
    key: 'E',
    title: 'Data Display Components',
    viTitle: 'Nhóm E · Hiển thị Dữ liệu',
    description: '10 thành phần trình bày bảng biểu, tiến độ, dòng thời gian, trạng thái và luồng hoạt động.',
  },
  {
    key: 'F',
    title: 'Feedback Components',
    viTitle: 'Nhóm F · Phản hồi & Lớp phủ',
    description: '11 thành phần thông báo, hộp thoại, ngăn trượt, gợi ý và khung khôi phục trạng thái.',
  },
  {
    key: 'G',
    title: 'Visual & Animation Components',
    viTitle: 'Nhóm G · Thị giác & Chuyển động',
    description: '12 hiệu ứng GPU mượt mà (Spotlight, Aurora, Marquee, Kinetic Text) tôn trọng Reduced Motion.',
  },
  {
    key: 'H',
    title: 'Dashboard Components',
    viTitle: 'Nhóm H · Tổ hợp Dashboard',
    description: '10 Widget phân tích doanh thu, biểu đồ SVG tương tác, KPI mục tiêu, lịch và bộ lọc đa chiều.',
  },
];

export const COMPONENT_REGISTRY: ComponentSpecItem[] = [
  // === GROUP A: BUTTONS (8) ===
  { id: 'A1', group: 'A', name: 'Primary / Secondary / Outline / Ghost', codeName: 'BaseButton', priority: 'P0', batch: 2, archetype: 'Tactile Neo-Surface', summary: 'Nút hành động cốt lõi 4 biến thể, 4 kích thước với vòng focus chuẩn.', status: 'ready' },
  { id: 'A2', group: 'A', name: 'Gradient Button', codeName: 'GradientButton', priority: 'P1', batch: 2, archetype: 'Tactile Neo-Surface', summary: 'Nút CTA chuyển sắc đa điểm kèm viền phản quang mảnh.', status: 'ready' },
  { id: 'A3', group: 'A', name: 'Icon Button', codeName: 'IconButton', priority: 'P0', batch: 2, archetype: 'Clean Editorial SaaS', summary: 'Nút biểu tượng đồng tâm đảm bảo vùng chạm >= 40-44px và aria-label.', status: 'ready' },
  { id: 'A4', group: 'A', name: 'Animated Button', codeName: 'AnimatedButton', priority: 'P2', batch: 2, archetype: 'Tactile Neo-Surface', summary: 'Nút vi tương tác trượt mũi tên, đổi nhãn hoặc tia sáng viền.', status: 'ready' },
  { id: 'A5', group: 'A', name: 'Loading Button', codeName: 'LoadingButton', priority: 'P0', batch: 2, archetype: 'Clean Editorial SaaS', summary: 'Nút xử lý bất đồng bộ giữ nguyên kích thước chống giật bố cục.', status: 'ready' },
  { id: 'A6', group: 'A', name: 'Floating Action Button', codeName: 'FloatingActionButton', priority: 'P2', batch: 2, archetype: 'Tactile Neo-Surface', summary: 'Nút hành động nổi góc màn hình hỗ trợ Extended FAB & Speed Dial.', status: 'ready' },
  { id: 'A7', group: 'A', name: 'Magnetic / Hover Effect Button', codeName: 'MagneticButton', priority: 'P3', batch: 2, archetype: 'Atmospheric Glass', summary: 'Nút tương tác lực hút con trỏ mượt mà trên Desktop, an toàn trên cảm ứng.', status: 'ready' },
  { id: 'A8', group: 'A', name: 'Toggle Button', codeName: 'ToggleButton', priority: 'P1', batch: 2, archetype: 'Tactile Neo-Surface', summary: 'Nút bật/tắt trạng thái đơn hoặc nhóm Segmented chuẩn aria-pressed.', status: 'ready' },

  // === GROUP B: CARDS (10) ===
  { id: 'B1', group: 'B', name: 'Product Card', codeName: 'ProductCard', priority: 'P1', batch: 5, archetype: 'Bold Commerce & Media', summary: 'Thẻ thương mại điện tử với chọn biến thể màu, yêu thích và thêm giỏ hàng.', status: 'planned' },
  { id: 'B2', group: 'B', name: 'Profile Card', codeName: 'ProfileCard', priority: 'P1', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Thẻ hồ sơ cá nhân kèm chỉ số cộng đồng và nút Follow tương tác.', status: 'planned' },
  { id: 'B3', group: 'B', name: 'Statistics Card', codeName: 'StatisticsCard', priority: 'P1', batch: 5, archetype: 'Analytical Bento', summary: 'Thẻ chỉ số đơn lẻ tabular-nums kèm xu hướng % và mini sparkline.', status: 'planned' },
  { id: 'B4', group: 'B', name: 'Dashboard Card', codeName: 'DashboardCard', priority: 'P0', batch: 5, archetype: 'Analytical Bento', summary: 'Khung chứa chuẩn hóa Header / Body / Footer / Loading cho mọi Widget.', status: 'planned' },
  { id: 'B5', group: 'B', name: 'Pricing Card', codeName: 'PricingCard', priority: 'P1', batch: 5, archetype: 'Bold Commerce & Media', summary: 'Thẻ bảng giá phân tầng hỗ trợ chuyển đổi chu kỳ Tháng / Năm.', status: 'planned' },
  { id: 'B6', group: 'B', name: 'Feature Card', codeName: 'FeatureCard', priority: 'P1', batch: 5, archetype: 'Analytical Bento', summary: 'Thẻ tính năng Bento đa tỷ lệ cho Landing Page và tài liệu sản phẩm.', status: 'planned' },
  { id: 'B7', group: 'B', name: 'Glassmorphism Card', codeName: 'GlassmorphismCard', priority: 'P2', batch: 5, archetype: 'Atmospheric Glass', summary: 'Thẻ kính mờ đa lớp có viền sáng phản quang và độ tương phản chữ chuẩn.', status: 'planned' },
  { id: 'B8', group: 'B', name: 'Image Overlay Card', codeName: 'ImageOverlayCard', priority: 'P2', batch: 5, archetype: 'Bold Commerce & Media', summary: 'Thẻ tạp chí ảnh tràn khung kèm lớp phủ chuyển sắc bảo vệ chữ.', status: 'planned' },
  { id: 'B9', group: 'B', name: 'Interactive Hover Card', codeName: 'InteractiveHoverCard', priority: 'P2', batch: 5, archetype: 'Tactile Neo-Surface', summary: 'Thẻ nghiêng chiều sâu 3D hoặc mở khung Preview giàu thông tin.', status: 'planned' },
  { id: 'B10', group: 'B', name: 'Notification Card', codeName: 'NotificationCard', priority: 'P1', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Thẻ thông báo phân biệt chưa đọc/đã đọc kèm nút phản hồi nội tuyến.', status: 'planned' },

  // === GROUP C: NAVIGATION (9) ===
  { id: 'C1', group: 'C', name: 'Responsive Navbar', codeName: 'ResponsiveNavbar', priority: 'P1', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Thanh điều hướng đỉnh trang tự mở Mobile Drawer trên màn hình hẹp.', status: 'planned' },
  { id: 'C2', group: 'C', name: 'Sidebar', codeName: 'Sidebar', priority: 'P1', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Cây điều hướng dọc phân nhóm sâu kèm nhánh con và badge số lượng.', status: 'planned' },
  { id: 'C3', group: 'C', name: 'Collapsible Sidebar', codeName: 'CollapsibleSidebar', priority: 'P1', batch: 3, archetype: 'Analytical Bento', summary: 'Sidebar thu gọn mượt thành thanh Icon Rail 72px kèm Tooltip tự động.', status: 'planned' },
  { id: 'C4', group: 'C', name: 'Bottom Navigation', codeName: 'BottomNavigation', priority: 'P2', batch: 3, archetype: 'Tactile Neo-Surface', summary: 'Thanh điều hướng đáy tối ưu ngón cái và vùng an toàn Mobile.', status: 'planned' },
  { id: 'C5', group: 'C', name: 'Breadcrumb', codeName: 'Breadcrumb', priority: 'P0', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Định vị phân cấp trang tự động thu gọn nhánh giữa khi đường dẫn dài.', status: 'planned' },
  { id: 'C6', group: 'C', name: 'Tabs', codeName: 'Tabs', priority: 'P0', batch: 3, archetype: 'Tactile Neo-Surface', summary: 'Chuyển khung nội dung với 3 biến thể: Underline, Segmented Pill, Enclosed.', status: 'planned' },
  { id: 'C7', group: 'C', name: 'Mega Menu', codeName: 'MegaMenu', priority: 'P2', batch: 3, archetype: 'Bold Commerce & Media', summary: 'Menu đa cột giàu ngữ cảnh kèm thẻ nổi bật và chế độ Accordion Mobile.', status: 'planned' },
  { id: 'C8', group: 'C', name: 'Dropdown Navigation', codeName: 'DropdownNavigation', priority: 'P1', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Menu nổi ngữ cảnh hỗ trợ phím mũi tên, phím tắt và phân nhóm.', status: 'planned' },
  { id: 'C9', group: 'C', name: 'Floating Navigation', codeName: 'FloatingNavigation', priority: 'P2', batch: 3, archetype: 'Atmospheric Glass', summary: 'Thanh Dock kính mờ lơ lửng tự ẩn khi cuộn xuống và hiện lại khi cuộn lên.', status: 'planned' },

  // === GROUP D: FORMS (11) ===
  { id: 'D1', group: 'D', name: 'Input Field', codeName: 'InputField', priority: 'P0', batch: 4, archetype: 'Clean Editorial SaaS', summary: 'Ô nhập văn bản chuẩn 16px Mobile kèm prefix/suffix, xóa nhanh và đếm ký tự.', status: 'planned' },
  { id: 'D2', group: 'D', name: 'Search Bar', codeName: 'SearchBar', priority: 'P1', batch: 4, archetype: 'Clean Editorial SaaS', summary: 'Thanh tìm kiếm có debounce, phím tắt ⌘K và danh sách gợi ý trực tiếp.', status: 'planned' },
  { id: 'D3', group: 'D', name: 'Password Input', codeName: 'PasswordInput', priority: 'P1', batch: 4, archetype: 'Clean Editorial SaaS', summary: 'Ô mật khẩu ẩn/hiện kèm thước đo độ mạnh 4 mức và checklist quy tắc.', status: 'planned' },
  { id: 'D4', group: 'D', name: 'Select / Multi Select', codeName: 'SelectField', priority: 'P1', batch: 4, archetype: 'Clean Editorial SaaS', summary: 'Combobox lọc tìm kiếm tức thì hỗ trợ chọn đơn và chọn nhiều dạng Tag.', status: 'planned' },
  { id: 'D5', group: 'D', name: 'Checkbox', codeName: 'Checkbox', priority: 'P0', batch: 4, archetype: 'Tactile Neo-Surface', summary: 'Hộp kiểm hỗ trợ trạng thái indeterminate và biến thể Rich Selection Card.', status: 'planned' },
  { id: 'D6', group: 'D', name: 'Radio Button', codeName: 'RadioGroup', priority: 'P0', batch: 4, archetype: 'Tactile Neo-Surface', summary: 'Nhóm chọn đơn hỗ trợ danh sách truyền thống và lưới Radio Card.', status: 'planned' },
  { id: 'D7', group: 'D', name: 'Toggle Switch', codeName: 'ToggleSwitch', priority: 'P0', batch: 4, archetype: 'Tactile Neo-Surface', summary: 'Công tắc gạt xúc giác chuẩn role="switch" với nhịp đàn hồi mượt.', status: 'planned' },
  { id: 'D8', group: 'D', name: 'Date Picker', codeName: 'DatePicker', priority: 'P2', batch: 4, archetype: 'Clean Editorial SaaS', summary: 'Bộ chọn ngày đơn và khoảng ngày (Date Range) kèm cột mốc Preset nhanh.', status: 'planned' },
  { id: 'D9', group: 'D', name: 'File Upload', codeName: 'FileUpload', priority: 'P2', batch: 4, archetype: 'Clean Editorial SaaS', summary: 'Vùng kéo-thả tệp tin kèm kiểm tra dung lượng, ảnh xem trước và thanh tiến độ.', status: 'planned' },
  { id: 'D10', group: 'D', name: 'OTP Input', codeName: 'OtpInput', priority: 'P2', batch: 4, archetype: 'Tactile Neo-Surface', summary: 'Chuỗi ô xác thực tự chuyển tiếp và hỗ trợ dán toàn bộ mã một lần.', status: 'planned' },
  { id: 'D11', group: 'D', name: 'Form Validation', codeName: 'FormValidation', priority: 'P1', batch: 4, archetype: 'Clean Editorial SaaS', summary: 'Hệ thống xác thực biểu mẫu thực tế theo chiến lược Validate-on-Blur.', status: 'planned' },

  // === GROUP E: DATA DISPLAY (10) ===
  { id: 'E1', group: 'E', name: 'Data Table', codeName: 'DataTable', priority: 'P1', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Bảng dữ liệu hỗ trợ sắp xếp cột, lọc, chọn hàng loạt và Responsive Mobile.', status: 'planned' },
  { id: 'E2', group: 'E', name: 'Pagination', codeName: 'Pagination', priority: 'P1', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Điều hướng phân trang thông minh tự thu gọn trên màn hình nhỏ.', status: 'planned' },
  { id: 'E3', group: 'E', name: 'Progress Bar', codeName: 'ProgressBar', priority: 'P0', batch: 2, archetype: 'Analytical Bento', summary: 'Thanh tiến độ tuyến tính hỗ trợ đa phân đoạn và chế độ indeterminate.', status: 'planned' },
  { id: 'E4', group: 'E', name: 'Circular Progress', codeName: 'CircularProgress', priority: 'P1', batch: 5, archetype: 'Analytical Bento', summary: 'Đồng hồ tiến độ vòng cung SVG sắc nét hiển thị tỷ lệ ở tâm.', status: 'planned' },
  { id: 'E5', group: 'E', name: 'Statistics', codeName: 'StatisticsGrid', priority: 'P1', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Dải số liệu tổng hợp cỡ lớn kiểu Editorial kèm hiệu ứng đếm số.', status: 'planned' },
  { id: 'E6', group: 'E', name: 'Timeline', codeName: 'Timeline', priority: 'P2', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Trục lộ trình thời gian hỗ trợ bố cục một bên và so le trái-phải.', status: 'planned' },
  { id: 'E7', group: 'E', name: 'Activity Feed', codeName: 'ActivityFeed', priority: 'P2', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Luồng nhật ký cộng tác phân biệt sự kiện hệ thống và bình luận người dùng.', status: 'planned' },
  { id: 'E8', group: 'E', name: 'Avatar Group', codeName: 'AvatarGroup', priority: 'P0', batch: 2, archetype: 'Clean Editorial SaaS', summary: 'Ảnh đại diện đơn & nhóm xếp chồng kèm chấm online và nút đếm +N.', status: 'planned' },
  { id: 'E9', group: 'E', name: 'Badge / Status Indicator', codeName: 'Badge', priority: 'P0', batch: 2, archetype: 'Clean Editorial SaaS', summary: 'Nhãn ngữ nghĩa Soft/Solid/Outline/Dot hỗ trợ gỡ bỏ trực tiếp.', status: 'planned' },
  { id: 'E10', group: 'E', name: 'Empty State', codeName: 'EmptyState', priority: 'P1', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Khung hướng dẫn thân thiện kèm nút hành động khi danh sách trống.', status: 'planned' },

  // === GROUP F: FEEDBACK (11) ===
  { id: 'F1', group: 'F', name: 'Toast Notification', codeName: 'ToastNotification', priority: 'P1', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Thông báo nổi xếp chồng tự tạm dừng đếm ngược khi di chuột vào.', status: 'planned' },
  { id: 'F2', group: 'F', name: 'Alert', codeName: 'Alert', priority: 'P0', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Hộp thông báo ngữ cảnh nội tuyến 4 mức độ ngữ nghĩa dễ đọc.', status: 'planned' },
  { id: 'F3', group: 'F', name: 'Modal', codeName: 'Modal', priority: 'P0', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Hộp thoại lớp phủ có khóa cuộn nền, bẫy tiêu điểm và hỗ trợ phím Esc.', status: 'planned' },
  { id: 'F4', group: 'F', name: 'Confirmation Dialog', codeName: 'ConfirmationDialog', priority: 'P1', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Hộp thoại chốt an toàn trước các thao tác xóa hoặc thay đổi nhạy cảm.', status: 'planned' },
  { id: 'F5', group: 'F', name: 'Drawer', codeName: 'Drawer', priority: 'P1', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Ngăn kéo trượt 4 hướng cho chi tiết bản ghi, bộ lọc hoặc menu Mobile.', status: 'planned' },
  { id: 'F6', group: 'F', name: 'Tooltip', codeName: 'Tooltip', priority: 'P0', batch: 2, archetype: 'Clean Editorial SaaS', summary: 'Gợi ý vi mô cho nút biểu tượng kèm phím tắt và độ trễ chống nháy.', status: 'planned' },
  { id: 'F7', group: 'F', name: 'Popover', codeName: 'Popover', priority: 'P0', batch: 2, archetype: 'Clean Editorial SaaS', summary: 'Khung nổi tương tác chứa bộ điều chỉnh nhanh, tự co gọn trong màn hình.', status: 'planned' },
  { id: 'F8', group: 'F', name: 'Skeleton Loading', codeName: 'Skeleton', priority: 'P0', batch: 2, archetype: 'Clean Editorial SaaS', summary: 'Khung giữ chỗ ánh sáng quét êm mắt khớp bố cục nội dung thật.', status: 'planned' },
  { id: 'F9', group: 'F', name: 'Loading Spinner', codeName: 'LoadingSpinner', priority: 'P0', batch: 2, archetype: 'Clean Editorial SaaS', summary: 'Bộ chỉ báo xoay chờ 3 biến thể (Ring, Dots, Pulse) chạy trên GPU.', status: 'planned' },
  { id: 'F10', group: 'F', name: 'Error State', codeName: 'ErrorState', priority: 'P1', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Giao diện khôi phục lỗi điềm tĩnh kèm nút Thử lại và chi tiết mã lỗi.', status: 'planned' },
  { id: 'F11', group: 'F', name: 'Success State', codeName: 'SuccessState', priority: 'P1', batch: 3, archetype: 'Clean Editorial SaaS', summary: 'Khung xác nhận hoàn tất quy trình kèm bảng tóm tắt mã tham chiếu.', status: 'planned' },

  // === GROUP G: VISUAL & ANIMATION (12) ===
  { id: 'G1', group: 'G', name: 'Gradient Background', codeName: 'GradientBackground', priority: 'P2', batch: 5, archetype: 'Atmospheric Glass', summary: 'Nền chuyển sắc Mesh / Aurora trôi êm kèm lưới mảnh tinh tế.', status: 'planned' },
  { id: 'G2', group: 'G', name: 'Animated Border', codeName: 'AnimatedBorder', priority: 'P3', batch: 5, archetype: 'Atmospheric Glass', summary: 'Đường viền tia sáng quét mượt làm nổi bật thẻ đặc biệt.', status: 'planned' },
  { id: 'G3', group: 'G', name: 'Glow Effect', codeName: 'GlowEffect', priority: 'P3', batch: 5, archetype: 'Atmospheric Glass', summary: 'Hào quang khuếch tán đồng bộ màu phía sau khối hành động trọng tâm.', status: 'planned' },
  { id: 'G4', group: 'G', name: 'Glassmorphism', codeName: 'GlassSurface', priority: 'P1', batch: 5, archetype: 'Atmospheric Glass', summary: 'Bề mặt kính mờ chuẩn hóa độ đục, bão hòa màu và viền phản quang.', status: 'planned' },
  { id: 'G5', group: 'G', name: 'Spotlight Effect', codeName: 'SpotlightEffect', priority: 'P3', batch: 5, archetype: 'Atmospheric Glass', summary: 'Chùm sáng mềm đi theo tọa độ chuột soi rõ bề mặt thẻ Bento.', status: 'planned' },
  { id: 'G6', group: 'G', name: 'Parallax Effect', codeName: 'ParallaxEffect', priority: 'P3', batch: 5, archetype: 'Bold Commerce & Media', summary: 'Hiệu ứng chiều sâu đa lớp theo nhịp cuộn hoặc góc nghiêng con trỏ.', status: 'planned' },
  { id: 'G7', group: 'G', name: 'Marquee', codeName: 'Marquee', priority: 'P2', batch: 5, archetype: 'Bold Commerce & Media', summary: 'Băng chuyền chạy vô tận hai mép mờ dần, tự dừng khi di chuột đọc.', status: 'planned' },
  { id: 'G8', group: 'G', name: 'Text Reveal', codeName: 'TextReveal', priority: 'P3', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Hoạt cảnh xuất hiện tiêu đề nối tiếp từng từ/dòng theo đường cong mượt.', status: 'planned' },
  { id: 'G9', group: 'G', name: 'Typewriter Text', codeName: 'TypewriterText', priority: 'P3', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Hiệu ứng gõ chữ xoay vòng ổn định chiều cao dòng không gây giật trang.', status: 'planned' },
  { id: 'G10', group: 'G', name: 'Glitch Text', codeName: 'GlitchText', priority: 'P3', batch: 5, archetype: 'Bold Commerce & Media', summary: 'Điểm nhấn tách kênh màu Cyber có kiểm soát, giữ nguyên trợ năng đọc màn hình.', status: 'planned' },
  { id: 'G11', group: 'G', name: 'Hover Animation', codeName: 'HoverAnimation', priority: 'P2', batch: 5, archetype: 'Tactile Neo-Surface', summary: 'Bộ wrapper vi tương tác di chuột: Lift, Zoom, Shine Sweep, 3D Tilt.', status: 'planned' },
  { id: 'G12', group: 'G', name: 'Scroll Animation', codeName: 'ScrollAnimation', priority: 'P2', batch: 5, archetype: 'Clean Editorial SaaS', summary: 'Hoạt cảnh vào khung nhìn dùng IntersectionObserver nhẹ và tự nhiên.', status: 'planned' },

  // === GROUP H: DASHBOARD (10) ===
  { id: 'H1', group: 'H', name: 'Revenue Overview', codeName: 'RevenueOverview', priority: 'P2', batch: 6, archetype: 'Analytical Bento', summary: 'Tổng quan doanh thu kèm biểu đồ vùng SVG tương tác và chuyển đổi chu kỳ.', status: 'planned' },
  { id: 'H2', group: 'H', name: 'Sales Chart', codeName: 'SalesChart', priority: 'P2', batch: 6, archetype: 'Analytical Bento', summary: 'Biểu đồ doanh số hỗ trợ đổi kiểu Cột / Xếp chồng / Đường và bật tắt chuỗi.', status: 'planned' },
  { id: 'H3', group: 'H', name: 'Customer Analytics', codeName: 'CustomerAnalytics', priority: 'P2', batch: 6, archetype: 'Analytical Bento', summary: 'Biểu đồ vòng Donut phân khúc khách hàng đồng bộ danh sách kênh thu hút.', status: 'planned' },
  { id: 'H4', group: 'H', name: 'Recent Orders', codeName: 'RecentOrders', priority: 'P2', batch: 6, archetype: 'Analytical Bento', summary: 'Bảng đơn hàng mới nhất có lọc trạng thái nhanh và thẻ tóm tắt Mobile.', status: 'planned' },
  { id: 'H5', group: 'H', name: 'Top Products', codeName: 'TopProducts', priority: 'P2', batch: 6, archetype: 'Analytical Bento', summary: 'Bảng xếp hạng sản phẩm bán chạy theo doanh thu hoặc sản lượng.', status: 'planned' },
  { id: 'H6', group: 'H', name: 'Activity Overview', codeName: 'ActivityOverview', priority: 'P2', batch: 6, archetype: 'Analytical Bento', summary: 'Trung tâm nhịp độ vận hành trực tiếp kèm biểu đồ mật độ theo khung giờ.', status: 'planned' },
  { id: 'H7', group: 'H', name: 'Calendar Widget', codeName: 'CalendarWidget', priority: 'P2', batch: 6, archetype: 'Analytical Bento', summary: 'Lịch tháng thu gọn đồng bộ danh sách sự kiện và cuộc họp theo ngày chọn.', status: 'planned' },
  { id: 'H8', group: 'H', name: 'Quick Actions', codeName: 'QuickActions', priority: 'P1', batch: 6, archetype: 'Tactile Neo-Surface', summary: 'Lưới phím tắt nghiệp vụ xúc giác giúp kích hoạt nhanh tác vụ thường dùng.', status: 'planned' },
  { id: 'H9', group: 'H', name: 'KPI Cards', codeName: 'KpiCards', priority: 'P1', batch: 6, archetype: 'Analytical Bento', summary: 'Dải thẻ KPI đối chiếu thực tế với kế hoạch (Target vs Actual).', status: 'planned' },
  { id: 'H10', group: 'H', name: 'Filter Panel', codeName: 'FilterPanel', priority: 'P2', batch: 6, archetype: 'Analytical Bento', summary: 'Bộ lọc đa chiều kèm dải Active Filter Chips và chế độ Drawer trên Mobile.', status: 'planned' },
];
