const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CoreComponentPreviews-DezNKvlo.js","assets/index-CNYnbq3i.js","assets/index-BNW68JT9.css","assets/Checkbox-2ea86tMb.js","assets/copy-Kj-mibZ2.js","assets/arrow-right-DlW42NKY.js","assets/richMediaAssets-M7Po2PJG.js","assets/sparkles-ior-SBWG.js","assets/ToggleSwitch-BlYJb1wN.js","assets/DataAndAppPreviews-DxTyVC3w.js"])))=>i.map(i=>d[i]);
import{b as N,r as a,C as D,a as g,j as n,c as T,_ as C}from"./index-CNYnbq3i.js";import{C as b,a as v}from"./copy-Kj-mibZ2.js";import{A as B}from"./arrow-right-DlW42NKY.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],P=N("ArrowLeft",S),V={A1:{whenToUse:"Dùng cho hầu hết các nút thao tác trên trang: PrimaryButton cho hành động chính duy nhất (Lưu, Gửi), SecondaryButton / OutlineButton cho thao tác phụ, và GhostButton cho nút Hủy hoặc thao tác nhẹ.",props:[{name:"variant",type:"'primary' | 'secondary' | 'outline' | 'ghost'",defaultValue:"'primary'",description:"Kiểu hiển thị nút theo mức độ ưu tiên của hành động."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Kích thước nút (34px, 42px hoặc 50px)."},{name:"intent",type:"'brand' | 'danger' | 'success' | 'neutral'",defaultValue:"'brand'",description:"Màu ngữ nghĩa — dùng danger cho nút Xóa/Hủy nguy hiểm."},{name:"leftIcon / rightIcon",type:"ReactNode",description:"Biểu tượng đặt bên trái hoặc bên phải nhãn chữ."},{name:"isLoading",type:"boolean",defaultValue:"false",description:"Hiện vòng xoay chờ và tự khóa nút chống bấm đúp."},{name:"fullWidth",type:"boolean",defaultValue:"false",description:"Giãn nút rộng 100% khung chứa (thường dùng trên Mobile hoặc Form)."}]},A2:{whenToUse:"Dùng cho nút kêu gọi hành động nổi bật trên trang giới thiệu sản phẩm (Landing Page) hoặc tính năng nâng cấp gói.",props:[{name:"preset",type:"'brand' | 'sunset' | 'ocean'",defaultValue:"'brand'",description:"Bảng màu chuyển sắc dựng sẵn."},{name:"shape",type:"'rounded' | 'pill'",defaultValue:"'rounded'",description:"Bo góc vừa phải hoặc bo tròn dạng viên thuốc."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Kích thước chiều cao và cỡ chữ của nút."},{name:"shineOnHover",type:"boolean",defaultValue:"true",description:"Bật hiệu ứng ánh sáng lướt nhẹ khi di chuột qua."}]},A3:{whenToUse:"Dùng cho các nút chỉ có biểu tượng trên thanh công cụ (Chuông thông báo, Cài đặt, Đóng, Xóa) mà vẫn đảm bảo vùng bấm rộng và có nhãn trợ năng.",props:[{name:"icon",type:"ReactNode",description:"Biểu tượng hiển thị ở tâm nút (bắt buộc)."},{name:"aria-label",type:"string",description:"Tên mô tả hành động cho trình đọc màn hình (bắt buộc)."},{name:"variant",type:"'surface' | 'solid' | 'outline' | 'ghost'",defaultValue:"'surface'",description:"Kiểu nền và viền của nút biểu tượng."},{name:"badgeCount",type:"number",description:"Con số đếm nhỏ ở góc trên bên phải (ví dụ: 5 thông báo chưa đọc)."},{name:"tooltipLabel",type:"string",description:"Gợi ý hiện ra khi người dùng di chuột lên nút."}]},A4:{whenToUse:'Dùng cho nút chuyển bước ("Tiếp tục →") hoặc nút gửi liên hệ khi muốn tạo phản hồi chuyển động tinh tế lúc di chuột.',props:[{name:"animation",type:"'expand-capsule' | 'slide-reveal' | 'border-beam' | 'click-ripple'",defaultValue:"'expand-capsule'",description:"Kiểu hiệu ứng chuyển động khi tương tác."},{name:"hoverLabel",type:"string",description:"Nhãn chữ thay thế trượt lên khi dùng chế độ slide-reveal."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Kích thước nút."}]},A5:{whenToUse:'Dùng cho các nút gọi API lưu dữ liệu, thanh toán hoặc tải tệp — tự động khóa bấm lặp, hiện tiến độ và báo "Đã lưu!" khi hàm Promise hoàn tất.',props:[{name:"onAsyncClick",type:"() => Promise<unknown>",description:"Hàm bất đồng bộ; nút tự chuyển sang Loading → Success/Error theo kết quả Promise."},{name:"loadingMode",type:"'spinner' | 'dots' | 'progress-bar'",defaultValue:"'spinner'",description:"Kiểu hiển thị trạng thái đang xử lý."},{name:"loadingText",type:"string",description:'Chữ hiển thị trong lúc đang chờ xử lý (ví dụ: "Đang lưu...").'},{name:"successText",type:"string",description:"Chữ xác nhận ngắn sau khi hoàn tất."},{name:"progress",type:"number",description:'Phần trăm tiến độ (0–100) khi dùng loadingMode="progress-bar".'}]},A6:{whenToUse:"Dùng làm nút hành động tạo nhanh nổi ở góc dưới màn hình trên ứng dụng Mobile hoặc trình quản lý công việc.",props:[{name:"icon",type:"ReactNode",description:"Biểu tượng chính (mặc định là dấu cộng +)."},{name:"label",type:"string",description:"Nếu truyền thêm chữ, nút sẽ mở rộng thành dạng Extended FAB."},{name:"actions",type:"FabSpeedDialAction[]",description:"Danh sách các nút con bung lên khi bấm vào nút chính."},{name:"positioning",type:"'fixed' | 'absolute' | 'relative'",defaultValue:"'fixed'",description:"Đặt cố định góc màn hình hoặc nằm gọn trong một khung chứa."}]},A7:{whenToUse:"Dùng làm điểm nhấn tương tác trên màn hình Desktop cho nút giới thiệu sản phẩm chủ đạo (tự tắt hiệu ứng hút trên màn hình cảm ứng Mobile).",props:[{name:"variant",type:"'obsidian' | 'glass' | 'brand'",defaultValue:"'obsidian'",description:"Chất liệu bề mặt nút."},{name:"strength",type:"number",defaultValue:"0.28",description:"Độ nhạy hút theo con trỏ chuột (từ 0.1 đến 0.5)."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Kích thước nút."}]},A8:{whenToUse:"Dùng cho nút bật/tắt một trạng thái (Lưu dấu trang, Thích, Tắt tiếng) hoặc thanh chuyển đổi chế độ xem (Danh sách / Lưới).",props:[{name:"pressed / defaultPressed",type:"boolean",defaultValue:"false",description:"Trạng thái đang bật hay tắt của ToggleButton."},{name:"onPressedChange",type:"(pressed: boolean) => void",description:"Hàm gọi lại mỗi khi người dùng bấm đổi trạng thái."},{name:"activeLabel",type:"string",description:'Chữ hiển thị khi nút đang ở trạng thái bật (vd: "Đã lưu").'},{name:"count",type:"number",description:"Số đếm đi kèm bên phải nhãn nút."},{name:"options (ToggleButtonGroup)",type:"ToggleGroupOption[]",description:"Danh sách các lựa chọn khi dùng thanh phân đoạn ToggleButtonGroup."}]},B1:{whenToUse:"Dùng để hiển thị mặt hàng trong cửa hàng trực tuyến: có sẵn ảnh, tên, giá gốc, tự tính % giảm giá, chọn màu và nút Thêm vào giỏ.",props:[{name:"title",type:"string",description:"Tên sản phẩm."},{name:"imageUrl",type:"string",description:"Đường dẫn ảnh sản phẩm."},{name:"price",type:"number",description:"Giá niêm yết gốc."},{name:"salePrice",type:"number",description:"Giá khuyến mãi (nếu thấp hơn price sẽ tự hiện nhãn -% giảm)."},{name:"inStock",type:"boolean",defaultValue:"true",description:'Truyền false để chuyển nút sang trạng thái "Tạm hết hàng".'},{name:"onAction",type:"(selectedSwatch?: string) => void",description:"Sự kiện khi bấm nút mua / thêm vào giỏ."}]},B2:{whenToUse:"Dùng để giới thiệu thông tin thành viên, tác giả bài viết hoặc hồ sơ người dùng kèm nút Theo dõi / Nhắn tin.",props:[{name:"name",type:"string",description:"Họ và tên hiển thị."},{name:"role",type:"string",description:"Chức danh hoặc vai trò."},{name:"avatarUrl",type:"string",description:"Ảnh đại diện (nếu bỏ trống sẽ tự tạo chữ cái viết tắt)."},{name:"status",type:"'online' | 'busy' | 'offline'",description:"Chấm trạng thái hoạt động gắn trên ảnh đại diện."},{name:"isFollowing / onFollowChange",type:"boolean / (next: boolean) => void",description:"Quản lý trạng thái nút Theo dõi."}]},B3:{whenToUse:"Dùng để hiển thị 1 con số thống kê đơn lẻ (Doanh thu, Lượt truy cập, Tỷ lệ lỗi) kèm % tăng giảm và đường xu hướng nhỏ.",props:[{name:"title",type:"string",description:"Tên chỉ số thống kê."},{name:"value",type:"string | number",description:"Giá trị chính hiển thị cỡ lớn."},{name:"changePercent",type:"string | number",description:'Tỷ lệ thay đổi (ví dụ: 18.4 hoặc "+18.4%").'},{name:"trend",type:"'up' | 'down' | 'neutral'",defaultValue:"'neutral'",description:"Chiều mũi tên tăng/giảm."},{name:"sparklineData",type:"number[]",description:"Mảng số liệu để vẽ biểu đồ đường thu nhỏ."}]},B4:{whenToUse:"Dùng làm khung vỏ chuẩn cho mọi khối nội dung trên trang quản trị — đã tích hợp sẵn tiêu đề, nút làm mới, trạng thái Đang tải (Loading) và Trống (Empty).",props:[{name:"title",type:"string",description:"Tiêu đề khung thẻ."},{name:"subtitle",type:"string",description:"Mô tả ngắn bên dưới tiêu đề."},{name:"headerAction",type:"ReactNode",description:"Nút hoặc bộ chọn đặt ở góc phải tiêu đề."},{name:"isLoading",type:"boolean",defaultValue:"false",description:"Tự động hiển thị khung xương Skeleton chờ tải."},{name:"isEmpty",type:"boolean",defaultValue:"false",description:"Tự động hiển thị thông báo chưa có dữ liệu."},{name:"onRefresh",type:"() => void",description:"Hiện nút tải lại dữ liệu ở góc thẻ."}]},B5:{whenToUse:"Dùng cho trang bảng giá dịch vụ (Miễn phí / Chuyên nghiệp / Doanh nghiệp) với danh sách quyền lợi rõ ràng.",props:[{name:"planName",type:"string",description:"Tên gói cước."},{name:"price",type:"string | number",description:"Mức giá hiển thị."},{name:"billingPeriod",type:"string",defaultValue:"'/ tháng'",description:"Chu kỳ thanh toán."},{name:"tierVariant",type:"'standard' | 'popular' | 'enterprise'",defaultValue:"'standard'",description:"Làm nổi bật gói khuyên dùng hoặc gói cao cấp."},{name:"features",type:"PricingFeatureItem[]",description:"Danh sách tính năng có hoặc chưa bao gồm trong gói."},{name:"onSelectPlan",type:"() => void",description:"Sự kiện khi người dùng bấm chọn gói."}]},B6:{whenToUse:"Dùng để trình bày các điểm mạnh hoặc tính năng cốt lõi của sản phẩm trên trang giới thiệu.",props:[{name:"title",type:"string",description:"Tên tính năng."},{name:"description",type:"string",description:"Giải thích lợi ích ngắn gọn dễ hiểu."},{name:"icon",type:"ReactNode",description:"Biểu tượng minh họa tính năng."},{name:"actionLabel / onAction",type:"string / () => void",description:"Liên kết hành động ở chân thẻ."}]},B7:{whenToUse:"Dùng khi đặt thẻ thông tin nổi phía trên nền ảnh hoặc nền chuyển sắc cần hiệu ứng kính mờ trong suốt.",props:[{name:"title",type:"string",description:"Tiêu đề chính trên mặt kính."},{name:"subtitle",type:"string",description:"Mô tả phụ."},{name:"metricValue",type:"string | number",description:"Con số điểm nhấn (nếu có)."},{name:"tint",type:"'adaptive' | 'obsidian' | 'aurora'",defaultValue:"'obsidian'",description:"Tông nền kính mờ để đảm bảo chữ luôn dễ đọc."}]},B8:{whenToUse:"Dùng cho thẻ bài viết tin tức, sự kiện hoặc bộ sưu tập có hình ảnh phủ kín nền và chữ nổi phía dưới.",props:[{name:"title",type:"string",description:"Tiêu đề bài viết."},{name:"category",type:"string",description:"Chuyên mục hiển thị ở góc trên."},{name:"imageUrl",type:"string",description:"Ảnh nền của thẻ."},{name:"metaPrimary / metaSecondary",type:"string",description:"Thông tin tác giả và thời lượng đọc."}]},B9:{whenToUse:"Dùng cho thẻ giới thiệu công nghệ hoặc thông số kỹ thuật cần hiệu ứng nghiêng chiều sâu nhẹ khi di chuột.",props:[{name:"title",type:"string",description:"Tiêu đề thẻ."},{name:"description",type:"string",description:"Mô tả nội dung."},{name:"mode",type:"'tilt-spotlight' | 'slide-drawer'",defaultValue:"'tilt-spotlight'",description:"Nghiêng nhẹ 3D hoặc trượt mở ngăn thông số khi di chuột."},{name:"specs",type:"Array<{ label: string; value: string }>",description:"Các cặp thông số chi tiết."}]},B10:{whenToUse:"Dùng trong danh sách thông báo của người dùng: phân biệt rõ tin mới chưa đọc, thời gian và các nút Duyệt / Từ chối nhanh.",props:[{name:"title",type:"string",description:"Tiêu đề thông báo."},{name:"message",type:"string",description:"Nội dung chi tiết."},{name:"timestamp",type:"string",description:'Thời gian gửi (vd: "5 phút trước").'},{name:"unread",type:"boolean",defaultValue:"false",description:"Đánh dấu thông báo chưa đọc bằng chấm chỉ báo."},{name:"onToggleRead / onDismiss",type:"() => void",description:"Hàm đánh dấu đã đọc hoặc ẩn thông báo."}]},C1:{whenToUse:"Dùng làm thanh điều hướng trên cùng của trang web; tự động gom các mục menu vào ngăn kéo Hamburger khi xem trên điện thoại.",props:[{name:"brand",type:"ReactNode",description:"Logo và tên thương hiệu bên trái."},{name:"items",type:"NavbarItem[]",description:"Danh sách mục điều hướng (hỗ trợ cả menu con thả xuống)."},{name:"activeKey",type:"string",description:"Khóa của trang hiện tại để tô đậm mục đang mở."},{name:"actionsSlot",type:"ReactNode",description:"Khu vực đặt nút Đăng nhập / Tài khoản bên phải."},{name:"onNavigate",type:"(key: string, item: NavBaseItem) => void",description:"Sự kiện khi người dùng chọn một mục."}]},C2:{whenToUse:"Dùng làm menu dọc cố định bên trái cho ứng dụng quản trị có nhiều phân mục và nhóm con.",props:[{name:"sections",type:"SidebarSection[]",description:"Danh sách các nhóm mục và nhánh cây con."},{name:"activeKey",type:"string",description:"Mục đang được chọn hiện tại."},{name:"onNavigate",type:"(key: string, item: NavBaseItem) => void",description:"Hàm chuyển mục điều hướng."},{name:"headerSlot / footerSlot",type:"ReactNode",description:"Vùng gắn tên Workspace ở đầu và thông tin tài khoản ở cuối."}]},C3:{whenToUse:"Dùng khi bạn muốn người dùng có thể thu gọn Sidebar từ 256px xuống thanh biểu tượng 72px để mở rộng diện tích bảng làm việc.",props:[{name:"collapsed / defaultCollapsed",type:"boolean",defaultValue:"false",description:"Trạng thái đang thu gọn hay mở rộng."},{name:"onCollapsedChange",type:"(collapsed: boolean) => void",description:"Hàm nhận trạng thái mới khi bấm nút thu gọn."},{name:"sections",type:"SidebarSection[]",description:"Cấu trúc menu giống hệt Sidebar tiêu chuẩn."},{name:"renderHeader / renderFooter",type:"(collapsed: boolean) => ReactNode",description:"Tùy biến phần đầu/cuối theo trạng thái đóng/mở."}]},C4:{whenToUse:"Dùng làm thanh điều hướng cố định dưới đáy màn hình điện thoại (3–5 mục chính) giúp ngón cái bấm dễ dàng.",props:[{name:"items",type:"BottomNavItem[]",description:"Danh sách tối đa 5 mục (hỗ trợ 1 nút tạo nhanh nổi ở giữa)."},{name:"activeKey",type:"string",description:"Mục đang mở hiện tại."},{name:"positioning",type:"'fixed' | 'sticky' | 'relative'",defaultValue:"'fixed'",description:"Cố định dưới đáy màn hình kèm khoảng đệm chống che chữ."}]},C5:{whenToUse:"Dùng ở đầu các trang con để người dùng biết mình đang ở cấp thư mục nào và bấm quay lại cấp cha nhanh chóng.",props:[{name:"items",type:"NavBaseItem[]",description:"Mảng các cấp đường dẫn từ gốc đến trang hiện tại."},{name:"maxItems",type:"number",defaultValue:"4",description:'Tự động gom các cấp giữa thành nút "..." nếu đường dẫn quá dài.'},{name:"onNavigate",type:"(key: string, item: NavBaseItem) => void",description:"Hàm xử lý khi bấm vào cấp cha."}]},C6:{whenToUse:"Dùng để chia nhỏ nội dung trên cùng một trang thành nhiều ngăn gọn gàng (ví dụ: Thông tin chung / Thành viên / Thanh toán).",props:[{name:"items",type:"TabItem[]",description:"Danh sách các thẻ gồm key, label, icon, badge và content."},{name:"variant",type:"'underline' | 'pills' | 'lifted'",defaultValue:"'underline'",description:"3 kiểu giao diện: gạch chân mảnh, nút viên thuốc hoặc thẻ hồ sơ."},{name:"value / defaultValue",type:"string",description:"Khóa của thẻ đang mở."},{name:"onChange",type:"(key: string) => void",description:"Hàm gọi khi chuyển thẻ (hỗ trợ cả phím mũi tên Trái/Phải)."}]},C7:{whenToUse:"Dùng cho website có nhiều sản phẩm/giải pháp cần xổ bảng menu nhiều cột kèm mô tả ngắn cho từng mục.",props:[{name:"sections",type:"MegaMenuSection[]",description:"Danh sách các mục lớn kèm các cột liên kết và thẻ điểm nhấn."},{name:"activeKey",type:"string",description:"Đánh dấu mục đang hoạt động."},{name:"onNavigate",type:"(key: string, item: NavBaseItem) => void",description:"Sự kiện khi bấm chọn một mục con."}]},C8:{whenToUse:'Dùng cho menu Tài khoản người dùng hoặc nút "Thao tác khác (•••)" xổ danh sách lệnh phân nhóm gọn gàng.',props:[{name:"label / trigger",type:"string / ReactNode",description:"Nhãn chữ mặc định hoặc phần tử nút bấm tùy chọn."},{name:"groups",type:"DropdownNavGroup[]",description:"Các nhóm mục lệnh (hỗ trợ hiển thị phím tắt và mục màu đỏ nguy hiểm)."},{name:"align",type:"'start' | 'center' | 'end'",defaultValue:"'start'",description:"Căn lề bảng menu thả xuống theo nút bấm."}]},C9:{whenToUse:"Dùng làm thanh menu nổi gọn dạng viên thuốc cho trang Landing Page hoặc trang đọc tài liệu dài.",props:[{name:"items",type:"NavBaseItem[]",description:"Các mục điều hướng chính."},{name:"positioning",type:"'fixed' | 'sticky' | 'inline'",defaultValue:"'fixed'",description:"Chế độ nổi cố định hoặc đặt nội tuyến."},{name:"ctaSlot",type:"ReactNode",description:"Nút hành động nhỏ gắn ở đầu phải thanh nổi."}]},D1:{whenToUse:"Dùng cho mọi ô nhập chữ một dòng (Họ tên, Email, Số điện thoại, Mã giảm giá) với đầy đủ nhãn, gợi ý và báo lỗi rõ ràng.",props:[{name:"label",type:"ReactNode",description:"Nhãn hiển thị phía trên ô nhập."},{name:"placeholder",type:"string",description:"Chữ gợi ý mờ bên trong ô."},{name:"value / onChange",type:"string / ChangeEventHandler",description:"Giá trị và hàm cập nhật dữ liệu."},{name:"errorMessage",type:"string",description:"Chuỗi báo lỗi màu đỏ dưới ô (tự chuyển viền sang trạng thái lỗi)."},{name:"clearable / onClear",type:"boolean / () => void",description:"Hiện nút dấu X để xóa nhanh nội dung đang gõ."}]},D2:{whenToUse:"Dùng làm ô tìm kiếm dữ liệu có danh sách gợi ý xổ xuống tức thì và hỗ trợ phím tắt bàn phím (⌘K).",props:[{name:"value / onValueChange",type:"string / (val: string) => void",description:"Từ khóa tìm kiếm."},{name:"suggestions",type:"SearchSuggestionItem[]",description:"Danh sách kết quả gợi ý để người dùng chọn bằng chuột hoặc phím ↑↓."},{name:"isLoading",type:"boolean",defaultValue:"false",description:"Hiện vòng xoay nhỏ khi đang truy vấn API gợi ý."}]},D3:{whenToUse:"Dùng cho ô nhập mật khẩu đăng nhập hoặc tạo mật khẩu mới (có nút mắt ẩn/hiện và thanh đo độ mạnh mật khẩu).",props:[{name:"label",type:"ReactNode",description:"Nhãn trường mật khẩu."},{name:"showStrengthMeter",type:"boolean",defaultValue:"false",description:"Bật thước đo 4 mức độ mạnh và checklist quy tắc mật khẩu."},{name:"errorMessage",type:"string",description:"Thông báo khi mật khẩu sai hoặc chưa đạt yêu cầu."}]},D4:{whenToUse:"Dùng khi người dùng cần chọn 1 hoặc nhiều mục từ danh sách dài (Tỉnh/Thành, Phòng ban, Nhãn kỹ năng) có ô gõ lọc nhanh.",props:[{name:"options",type:"SelectOption[]",description:"Mảng các lựa chọn `{ value, label, description? }`."},{name:"multiple",type:"boolean",defaultValue:"false",description:"Cho phép chọn nhiều mục cùng lúc hiển thị dưới dạng thẻ Tag."},{name:"searchable",type:"boolean",defaultValue:"true",description:"Cho phép gõ chữ để lọc danh sách lựa chọn."},{name:"value / onChange",type:"string | string[]",description:"Giá trị đang chọn và hàm cập nhật."}]},D5:{whenToUse:"Dùng khi người dùng có thể tích chọn một điều khoản hoặc chọn nhiều mục độc lập nhau.",props:[{name:"checked / onChange",type:"boolean / ChangeEventHandler",description:"Trạng thái đã tích hay chưa."},{name:"label",type:"ReactNode",description:"Nhãn chữ bấm được đi kèm hộp kiểm."},{name:"description",type:"ReactNode",description:"Dòng giải thích phụ bên dưới nhãn chính."},{name:"indeterminate",type:"boolean",defaultValue:"false",description:"Trạng thái gạch ngang khi mới chọn một phần danh sách con."},{name:"variant",type:"'inline' | 'card'",defaultValue:"'inline'",description:"Hiển thị dòng đơn giản hoặc đóng khung thẻ chọn lớn."}]},D6:{whenToUse:"Dùng khi bắt buộc chỉ được chọn duy nhất 1 phương án trong nhóm từ 2–5 lựa chọn (Phương thức giao hàng, Gói dịch vụ).",props:[{name:"options",type:"RadioOptionItem[]",description:"Danh sách phương án chọn."},{name:"value / onChange",type:"string / (val: string) => void",description:"Phương án đang được chọn."},{name:"variant",type:"'list' | 'card'",defaultValue:"'list'",description:"Danh sách dọc cổ điển hoặc lưới thẻ có viền nổi bật."}]},D7:{whenToUse:"Dùng cho các cài đặt Bật / Tắt có hiệu lực tức thì (Bật thông báo, Chế độ riêng tư, Tự động gia hạn).",props:[{name:"checked / onChange",type:"boolean / (checked: boolean) => void",description:"Trạng thái công tắc Bật hay Tắt."},{name:"label",type:"ReactNode",description:"Tên cài đặt."},{name:"description",type:"ReactNode",description:"Giải thích ngắn về tác dụng của cài đặt."}]},D8:{whenToUse:"Dùng để chọn một ngày cụ thể (Ngày sinh, Lịch hẹn) hoặc chọn khoảng Từ ngày → Đến ngày cho bộ lọc báo cáo.",props:[{name:"mode",type:"'single' | 'range'",defaultValue:"'single'",description:"Chọn 1 ngày đơn lẻ hoặc chọn khoảng ngày."},{name:"value / onChange",type:"string / (isoDate: string) => void",description:'Ngày đang chọn (định dạng YYYY-MM-DD) khi dùng mode="single".'},{name:"rangeValue / onRangeChange",type:"DateRangeValue / (range) => void",description:'Cặp `{ start, end }` khi dùng mode="range".'}]},D9:{whenToUse:"Dùng để kéo-thả hoặc chọn tệp từ máy tính tải lên hệ thống, có sẵn kiểm tra dung lượng tối đa và thanh phần trăm tải.",props:[{name:"accept",type:"string",description:'Định dạng tệp cho phép (ví dụ: "image/png,image/jpeg,.pdf").'},{name:"multiple",type:"boolean",defaultValue:"false",description:"Cho phép chọn nhiều tệp cùng lúc."},{name:"maxSizeMB",type:"number",defaultValue:"5",description:"Giới hạn dung lượng mỗi tệp (tự báo lỗi nếu vượt quá)."},{name:"onFilesChange",type:"(files: File[]) => void",description:"Nhận danh sách tệp hợp lệ người dùng đã chọn."}]},D10:{whenToUse:"Dùng cho bước nhập mã xác minh 4 hoặc 6 chữ số gửi qua Email/SMS — tự nhảy ô khi gõ và hỗ trợ dán (Paste) cả chuỗi mã.",props:[{name:"length",type:"4 | 6",defaultValue:"6",description:"Số lượng ô nhập mã."},{name:"value / onChange",type:"string / (code: string) => void",description:"Chuỗi mã hiện tại."},{name:"onComplete",type:"(fullCode: string) => void",description:"Tự động kích hoạt ngay khi người dùng điền đủ chữ số cuối."}]},D11:{whenToUse:"Dùng khi xây dựng biểu mẫu đăng ký, thanh toán hoặc tạo hồ sơ cần kiểm tra dữ liệu thực tế và gom danh sách lỗi dễ sửa.",props:[{name:"onSubmit",type:"(formEl, event) => void",description:"Sự kiện gửi biểu mẫu và tự cuộn/focus vào ô lỗi đầu tiên."},{name:"errors",type:"Record<string, string | undefined>",description:"Đối tượng chứa thông báo lỗi của từng trường (từ hook useFormValidation)."},{name:"showErrorSummary",type:"boolean",defaultValue:"true",description:"Hiện hộp tóm tắt các mục cần sửa ở đầu biểu mẫu."}]},E1:{whenToUse:"Dùng để hiển thị danh sách bản ghi nghiệp vụ (Đơn hàng, Người dùng, Máy chủ) cần sắp xếp cột, tìm kiếm, phân trang và xem tốt trên điện thoại.",props:[{name:"columns",type:"DataTableColumn<TRow>[]",description:"Định nghĩa tiêu đề cột, cách lấy dữ liệu và cho phép sắp xếp (`sortable`)."},{name:"data",type:"TRow[]",description:"Mảng dữ liệu các dòng."},{name:"getRowId",type:"(row: TRow) => string",description:"Hàm trả về mã định danh duy nhất của từng dòng."},{name:"selectable",type:"boolean",defaultValue:"false",description:"Bật cột tích chọn nhiều dòng hàng loạt."},{name:"isLoading / errorMessage",type:"boolean / string | null",description:"Tự động hiển thị Skeleton đang tải hoặc khung báo lỗi Thử lại."},{name:"mobileLayout",type:"'scroll-sticky' | 'stacked-cards'",defaultValue:"'scroll-sticky'",description:"Cuộn ngang ghim cột đầu hoặc tự xếp thành từng thẻ trên Mobile."}]},E2:{whenToUse:"Dùng đặt dưới danh sách bài viết, sản phẩm hoặc bảng dữ liệu để chuyển trang và chọn số mục mỗi trang.",props:[{name:"currentPage",type:"number",description:"Trang hiện tại (bắt đầu từ 1)."},{name:"totalPages",type:"number",description:"Tổng số trang."},{name:"onPageChange",type:"(page: number) => void",description:"Hàm gọi khi người dùng chuyển trang."},{name:"pageSize / onPageSizeChange",type:"number / (size: number) => void",description:"Tùy chọn đổi số dòng hiển thị trên mỗi trang."}]},E3:{whenToUse:"Dùng để biểu diễn mức độ hoàn thành công việc, dung lượng lưu trữ đã dùng hoặc tiến trình nhiều bước.",props:[{name:"value",type:"number",description:"Giá trị tiến độ hiện tại (0–100)."},{name:"label",type:"ReactNode",description:"Nhãn mô tả phía trên thanh tiến độ."},{name:"showPercentage",type:"boolean",defaultValue:"false",description:"Tự động hiện con số % ở góc phải."},{name:"intent",type:"'brand' | 'success' | 'warning' | 'danger' | 'info'",defaultValue:"'brand'",description:"Màu thanh tiến độ."}]},E4:{whenToUse:"Dùng để hiển thị điểm chất lượng, tỷ lệ hoàn thành mục tiêu hoặc phần trăm pin/tài nguyên trong không gian nhỏ gọn.",props:[{name:"value",type:"number",description:"Giá trị phần trăm (0–100)."},{name:"size",type:"number",defaultValue:"88",description:"Đường kính vòng tròn tính bằng pixel."},{name:"autoColorByScore",type:"boolean",defaultValue:"false",description:"Tự đổi màu Đỏ / Vàng / Xanh lá theo mức điểm thấp hay cao."},{name:"centerLabel",type:"ReactNode",description:"Nội dung chữ hiển thị ở chính giữa vòng tròn."}]},E5:{whenToUse:"Dùng ở đầu trang báo cáo hoặc trang giới thiệu công ty để tóm tắt 3–4 con số ấn tượng nhất theo hàng ngang sạch sẽ.",props:[{name:"items",type:"StatisticEntry[]",description:"Danh sách chỉ số gồm label, value, suffix, caption."},{name:"variant",type:"'divided-band' | 'bento-tiles'",defaultValue:"'divided-band'",description:"Dải liền mạch ngăn bằng vạch kẻ mảnh hoặc tách từng ô thẻ rời."},{name:"columns",type:"2 | 3 | 4",defaultValue:"4",description:"Số cột trên màn hình rộng."}]},E6:{whenToUse:"Dùng để hiển thị lịch sử trạng thái đơn hàng, lộ trình phát triển dự án hoặc nhật ký thay đổi theo mốc thời gian.",props:[{name:"items",type:"TimelineItem[]",description:"Các mốc sự kiện với thời gian, tiêu đề và trạng thái completed/current/upcoming."},{name:"layout",type:"'left' | 'alternating'",defaultValue:"'left'",description:"Một trục thẳng bên trái hoặc xếp so le hai bên."}]},E7:{whenToUse:"Dùng cho khung lịch sử hoạt động nhóm, nhật ký hệ thống và trao đổi bình luận ngay dưới một công việc hoặc đơn hàng.",props:[{name:"items",type:"ActivityFeedItem[]",description:"Danh sách hoạt động và bình luận."},{name:"filterable",type:"boolean",defaultValue:"true",description:"Cho phép lọc riêng Bình luận hoặc Sự kiện hệ thống."},{name:"onAddComment",type:"(text: string) => void",description:"Truyền hàm này để bật ô viết bình luận mới."}]},E8:{whenToUse:"Dùng để hiển thị ảnh đại diện những người cùng tham gia một dự án hoặc tài liệu (tự gom số dư thành +N).",props:[{name:"users",type:"AvatarUserItem[]",description:"Danh sách thành viên `{ id, name, avatarUrl?, role?, status? }`."},{name:"maxVisible",type:"number",defaultValue:"4",description:"Số ảnh hiển thị tối đa trước khi gom vào vòng tròn +N."},{name:"size",type:"'xs' | 'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Kích thước ảnh đại diện."}]},E9:{whenToUse:"Dùng để gắn nhãn trạng thái ngắn gọn trong bảng hoặc thẻ: Thành công, Cảnh báo, Lỗi, Chờ xử lý, Đang hoạt động, Ngừng hoạt động.",props:[{name:"intent",type:"'success' | 'warning' | 'error' | 'info' | 'pending' | 'active' | 'inactive'",defaultValue:"'neutral'",description:"Màu trạng thái chuẩn ngữ nghĩa."},{name:"variant",type:"'soft' | 'solid' | 'outline' | 'dot'",defaultValue:"'soft'",description:"Kiểu nền nhạt, nền đậm, chỉ viền hoặc kèm chấm tròn."},{name:"onRemove",type:"() => void",description:"Nếu truyền hàm này, nhãn sẽ hiện nút X nhỏ để gỡ bỏ (dùng cho thẻ lọc)."}]},E10:{whenToUse:"Dùng khi bảng dữ liệu, giỏ hàng hoặc kết quả tìm kiếm chưa có mục nào — giải thích rõ lý do và đặt sẵn nút hành động tiếp theo.",props:[{name:"title",type:"string",description:"Thông điệp chính ngắn gọn."},{name:"description",type:"string",description:"Gợi ý hướng dẫn người dùng bước cần làm."},{name:"primaryAction",type:"ReactNode",description:'Nút hành động chính (vd: "Tạo mới" hoặc "Xóa bộ lọc").'}]},F1:{whenToUse:'Dùng để báo phản hồi ngắn gọn góc màn hình sau một thao tác ("Đã lưu hồ sơ", "Sao chép thành công", "Lỗi kết nối") mà không làm gián đoạn công việc.',props:[{name:"toast.success(title, description?)",type:"Function (từ useToast)",description:"Hiện thông báo thành công màu xanh lá."},{name:"toast.error(title, description?)",type:"Function (từ useToast)",description:"Hiện thông báo lỗi màu đỏ."},{name:"toast.warning / toast.info",type:"Function (từ useToast)",description:"Hiện cảnh báo vàng hoặc thông tin xanh dương."}]},F2:{whenToUse:"Dùng để đặt hộp lưu ý quan trọng nằm ngay bên trong trang hoặc đầu biểu mẫu (khác với Toast tự biến mất).",props:[{name:"intent",type:"'info' | 'success' | 'warning' | 'error'",defaultValue:"'info'",description:"Mức độ thông báo."},{name:"title",type:"ReactNode",description:"Dòng tiêu đề in đậm của hộp thông báo."},{name:"dismissible",type:"boolean",defaultValue:"false",description:"Cho phép người dùng bấm nút X để đóng thông báo."}]},F3:{whenToUse:"Dùng khi cần mở hộp thoại nổi giữa màn hình để điền form ngắn hoặc xem thông tin chi tiết mà vẫn giữ ngữ cảnh trang bên dưới.",props:[{name:"isOpen",type:"boolean",description:"Điều khiển mở (`true`) hoặc đóng (`false`) hộp thoại."},{name:"onClose",type:"() => void",description:"Hàm đóng hộp thoại (tự chạy khi bấm nút X, nền mờ hoặc phím Esc)."},{name:"title",type:"ReactNode",description:"Tiêu đề hộp thoại."},{name:"size",type:"'sm' | 'md' | 'lg' | 'xl'",defaultValue:"'md'",description:"Độ rộng của hộp thoại."},{name:"footer",type:"ReactNode",description:"Vùng đặt các nút Lưu / Hủy ở chân hộp thoại."}]},F4:{whenToUse:"Dùng làm bước hỏi xác nhận an toàn trước các thao tác không thể hoàn tác như Xóa dữ liệu, Thu hồi quyền hoặc Hủy đơn hàng.",props:[{name:"isOpen",type:"boolean",description:"Trạng thái hiển thị hộp xác nhận."},{name:"title / message",type:"ReactNode",description:"Câu hỏi xác nhận và giải thích hệ quả rõ ràng."},{name:"intent",type:"'danger' | 'warning' | 'brand'",defaultValue:"'danger'",description:"Mức độ cảnh báo (mặc định đặt focus an toàn vào nút Hủy khi là danger)."},{name:"onCancel / onConfirm",type:"() => void",description:"Hành động chỉ thực sự chạy khi người dùng chủ động bấm nút Xác nhận."}]},F5:{whenToUse:"Dùng để trượt mở ngăn nội dung dài từ cạnh màn hình (Xem chi tiết đơn hàng bên phải, Mở bộ lọc từ đáy trên điện thoại).",props:[{name:"isOpen / onClose",type:"boolean / () => void",description:"Trạng thái đóng mở ngăn trượt."},{name:"placement",type:"'right' | 'left' | 'bottom' | 'top'",defaultValue:"'right'",description:"Hướng trượt vào từ cạnh nào của màn hình."},{name:"title",type:"ReactNode",description:"Tiêu đề ngăn trượt."},{name:"footer",type:"ReactNode",description:"Khu vực nút hành động ghim cố định ở đáy ngăn."}]},F6:{whenToUse:"Dùng để hiện chú thích ngắn một dòng kèm phím tắt khi người dùng di chuột hoặc focus bàn phím vào nút biểu tượng.",props:[{name:"content",type:"ReactNode",description:"Nội dung chú thích ngắn gọn."},{name:"shortcut",type:"string",description:'Phím tắt hiển thị kèm (vd: "⌘S").'},{name:"placement",type:"'top' | 'bottom' | 'left' | 'right'",defaultValue:"'top'",description:"Vị trí xuất hiện so với phần tử gốc."}]},F7:{whenToUse:"Dùng khi cần bấm vào một nút để mở khung nổi nhỏ chứa công cụ tương tác (Bộ lọc nhanh, Tùy chỉnh cột, Chọn thông số).",props:[{name:"trigger",type:"ReactNode",description:"Nút bấm dùng để kích hoạt mở Popover."},{name:"title",type:"ReactNode",description:"Tiêu đề khung nổi (tùy chọn)."},{name:"align",type:"'start' | 'center' | 'end'",defaultValue:"'center'",description:"Căn lề khung nổi so với nút kích hoạt."}]},F8:{whenToUse:"Dùng để hiển thị khung giữ chỗ nhấp nháy nhẹ trong lúc chờ tải API, giúp giao diện không bị giật cục khi dữ liệu thật xuất hiện.",props:[{name:"preset",type:"'product-card' | 'profile-card' | 'table-rows' | 'article-block'",description:"Mẫu khung xương dựng sẵn khớp với Thẻ, Hồ sơ, Bảng hoặc Bài viết."},{name:"shape",type:"'text' | 'circle' | 'rounded'",defaultValue:"'text'",description:"Hình dạng khối giữ chỗ khi tự ghép thủ công."},{name:"width / height",type:"string | number",description:"Chiều rộng và chiều cao tùy chỉnh."}]},F9:{whenToUse:"Dùng khi cần báo trạng thái đang xử lý gọn nhẹ ở giữa một khung nhỏ hoặc nút chờ.",props:[{name:"variant",type:"'ring' | 'dots' | 'pulse'",defaultValue:"'ring'",description:"Kiểu vòng xoay tròn, 3 chấm nhịp hoặc xung tròn."},{name:"size",type:"'xs' | 'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Kích thước bộ chỉ báo."},{name:"label",type:"string",description:"Dòng chữ trạng thái hiển thị bên cạnh."}]},F10:{whenToUse:'Dùng khi một trang hoặc một khối dữ liệu tải thất bại — cung cấp lời giải thích bình tĩnh, mã lỗi kỹ thuật và nút "Thử lại".',props:[{name:"title",type:"string",description:"Tiêu đề thông báo lỗi thân thiện."},{name:"description",type:"string",description:"Hướng dẫn cách khắc phục cho người dùng."},{name:"errorCode",type:"string",description:"Mã lỗi để bộ phận hỗ trợ dễ tra cứu."},{name:"onRetry",type:"() => void",description:"Hàm gọi tải lại dữ liệu khi bấm nút Thử lại."}]},F11:{whenToUse:"Dùng ở bước cuối cùng sau khi người dùng hoàn tất thanh toán, đặt hàng hoặc gửi hồ sơ thành công.",props:[{name:"title",type:"string",description:"Tiêu đề xác nhận hoàn tất."},{name:"summaryItems",type:"Array<{ label: string; value: ReactNode }>",description:"Bảng tóm tắt mã tham chiếu, thời gian, số tiền."},{name:"primaryAction",type:"ReactNode",description:"Nút điều hướng bước tiếp theo."}]},G1:{whenToUse:"Dùng làm khung nền điểm nhấn cho phần mở đầu trang giới thiệu (Hero Banner) hoặc khối kêu gọi đăng ký.",props:[{name:"preset",type:"'aurora-dark' | 'sunset-mesh' | 'cyber-ocean' | 'prism-light'",defaultValue:"'aurora-dark'",description:"Tông màu nền chuyển sắc."},{name:"withGrid",type:"boolean",defaultValue:"false",description:"Hiển thị lớp lưới kỹ thuật mờ phía trên nền."},{name:"animated",type:"boolean",defaultValue:"true",description:"Chuyển động trôi nhẹ (tự dừng nếu người dùng bật Giảm chuyển động)."}]},G2:{whenToUse:"Dùng bọc quanh 1 thẻ gói cước khuyên dùng hoặc thông báo tính năng mới để tạo đường viền ánh sáng tinh tế.",props:[{name:"preset",type:"'brand-cyan' | 'sunset' | 'emerald'",defaultValue:"'brand-cyan'",description:"Tông màu tia sáng viền."},{name:"hoverOnly",type:"boolean",defaultValue:"false",description:"Chỉ chạy viền sáng khi người dùng di chuột vào thẻ."},{name:"speed",type:"'slow' | 'normal' | 'fast'",defaultValue:"'normal'",description:"Tốc độ quay của tia sáng."}]},G3:{whenToUse:"Dùng bọc quanh nút hành động chính trên nền tối để tạo vầng sáng khuếch tán nhẹ phía sau.",props:[{name:"tone",type:"'brand' | 'cyan' | 'emerald' | 'amber'",defaultValue:"'brand'",description:"Màu vầng sáng."},{name:"intensity",type:"'subtle' | 'medium' | 'strong'",defaultValue:"'subtle'",description:"Độ đậm của hào quang."}]},G4:{whenToUse:"Dùng để tạo lớp thẻ kính mờ nổi trên ảnh nền; tự động chuyển về nền đặc an toàn trên trình duyệt cũ không hỗ trợ.",props:[{name:"tint",type:"'adaptive' | 'light' | 'dark' | 'brand'",defaultValue:"'adaptive'",description:"Độ phủ màu kính (adaptive tự đổi theo chế độ Sáng/Tối)."},{name:"blur",type:"'sm' | 'md' | 'lg' | 'xl'",defaultValue:"'md'",description:"Độ nhòe hậu cảnh phía sau lớp kính."}]},G5:{whenToUse:"Dùng cho các ô thẻ tính năng: khi di chuột lên mặt thẻ, một vùng sáng dịu đi theo trỏ chuột mà không gây tốn hiệu năng React.",props:[{name:"radiusPx",type:"number",defaultValue:"280",description:"Bán kính vùng sáng tính bằng pixel."},{name:"spotlightColor",type:"string",description:"Màu ánh sáng tùy chỉnh."}]},G6:{whenToUse:"Dùng cho khối minh họa sản phẩm nhiều lớp tạo cảm giác chiều sâu nhẹ khi di chuyển chuột.",props:[{name:"mode",type:"'pointer' | 'scroll'",defaultValue:"'pointer'",description:"Dịch chuyển theo trỏ chuột hoặc theo vị trí cuộn trang."},{name:"maxOffset",type:"number",defaultValue:"14",description:"Biên độ lệch tối đa (px) để không gây chóng mặt."}]},G7:{whenToUse:"Dùng để chạy dải logo đối tác, danh sách công nghệ hoặc nhận xét khách hàng liên tục theo chiều ngang (tự dừng khi di chuột vào đọc).",props:[{name:"items",type:"ReactNode[]",description:"Danh sách các phần tử hiển thị trên băng chuyền."},{name:"speedSeconds",type:"number",defaultValue:"24",description:"Thời gian hoàn thành 1 vòng chạy (số càng lớn chạy càng chậm)."},{name:"pauseOnHover",type:"boolean",defaultValue:"true",description:"Tự tạm dừng khi người dùng đưa chuột lên xem."}]},G8:{whenToUse:"Dùng cho câu tiêu đề lớn đầu trang cần hiệu ứng xuất hiện lần lượt từng từ một cách êm ái.",props:[{name:"text",type:"string",description:"Nội dung chuỗi văn bản."},{name:"by",type:"'word' | 'character'",defaultValue:"'word'",description:"Xuất hiện theo từng từ hoặc từng ký tự."},{name:"staggerMs",type:"number",defaultValue:"45",description:"Độ trễ nối tiếp giữa các từ (ms)."}]},G9:{whenToUse:"Dùng khi bạn muốn luân phiên nhiều cụm từ đối tượng khách hàng trên cùng một dòng tiêu đề mà không làm nhảy chiều cao trang.",props:[{name:"words",type:"string[]",description:"Danh sách các cụm từ sẽ gõ xoay vòng."},{name:"prefix",type:"string",description:"Phần chữ cố định đứng trước phần chữ gõ động."},{name:"typingSpeedMs",type:"number",defaultValue:"55",description:"Tốc độ gõ từng ký tự (ms)."}]},G10:{whenToUse:"Dùng rất tiết chế cho tiêu đề mang phong cách công nghệ / sự kiện kỹ thuật số — lớp chữ chính luôn đứng yên để mắt đọc dễ dàng.",props:[{name:"text",type:"string",description:"Nội dung chữ hiển thị."},{name:"intensity",type:"'subtle' | 'medium' | 'high'",defaultValue:"'subtle'",description:"Cường độ tách lớp màu."},{name:"trigger",type:"'periodic' | 'hover'",defaultValue:"'periodic'",description:"Chạy nhịp ngắt quãng hoặc chỉ kích hoạt khi di chuột vào."}]},G11:{whenToUse:"Dùng bọc quanh bất kỳ thẻ Card nào để thêm phản hồi nâng nhẹ hoặc viền sáng đồng nhất khi người dùng di chuột.",props:[{name:"preset",type:"'lift' | 'scale' | 'shine' | 'glow-border'",defaultValue:"'lift'",description:"Kiểu phản hồi khi di chuột lên phần tử."},{name:"disabled",type:"boolean",defaultValue:"false",description:"Tắt hiệu ứng khi thẻ đang ở trạng thái khóa."}]},G12:{whenToUse:"Dùng bọc các khối nội dung dài trên Landing Page để chúng hiện ra nhẹ nhàng khi người dùng cuộn màn hình tới.",props:[{name:"variant",type:"'fade-up' | 'fade-left' | 'fade-right' | 'zoom-in'",defaultValue:"'fade-up'",description:"Hướng xuất hiện của khối nội dung."},{name:"delayMs",type:"number",defaultValue:"0",description:"Độ trễ khởi chạy (ms) để tạo nhịp nối tiếp giữa các cột."}]},H1:{whenToUse:"Dùng làm biểu đồ trung tâm trên trang quản trị để đối chiếu doanh thu thực tế so với chỉ tiêu kế hoạch theo tuần/tháng.",props:[{name:"totalRevenueLabel",type:"string",description:"Tổng doanh thu nổi bật ở góc trên."},{name:"data",type:"RevenueDataPoint[]",description:"Mảng dữ liệu gồm `{ label, actual, target? }`."},{name:"periods / activePeriod",type:"Array / string",description:"Các mốc chuyển đổi chu kỳ xem (vd: 4 Tuần / 6 Tháng)."},{name:"isLoading / errorMessage",type:"boolean / string | null",description:"Hỗ trợ sẵn trạng thái Đang tải, Trống và Lỗi kết nối."}]},H2:{whenToUse:"Dùng để so sánh doanh số giữa nhiều kênh bán hàng; cho phép người xem tự chuyển đổi kiểu biểu đồ Cột, Cột chồng hoặc Đường.",props:[{name:"labels",type:"string[]",description:"Nhãn các mốc thời gian trên trục ngang."},{name:"series",type:"SalesSeries[]",description:"Danh sách các chuỗi số liệu `{ id, name, color, values }`."},{name:"defaultMode",type:"'bar' | 'stacked' | 'line'",defaultValue:"'bar'",description:"Kiểu biểu đồ mặc định khi mới mở."},{name:"isLoading / errorMessage",type:"boolean / string | null",description:"Trạng thái tải dữ liệu từ API."}]},H3:{whenToUse:"Dùng để hiển thị cơ cấu tỷ trọng nhóm khách hàng bằng biểu đồ vòng Donut đồng bộ với danh sách chú thích bên cạnh.",props:[{name:"segments",type:"CustomerSegmentItem[]",description:"Danh sách phân khúc `{ id, label, count, color, trendText? }`."},{name:"retentionRate",type:"string",description:"Chỉ số tỷ lệ giữ chân khách hàng hiển thị kèm."}]},H4:{whenToUse:"Dùng trên trang tổng quan bán hàng để theo dõi nhanh các đơn hàng vừa phát sinh kèm nhãn trạng thái thanh toán.",props:[{name:"orders",type:"RecentOrderRecord[]",description:"Danh sách đơn hàng gồm mã đơn, khách hàng, thời gian, tổng tiền và trạng thái."},{name:"onSelectOrder",type:"(order: RecentOrderRecord) => void",description:"Sự kiện khi bấm vào 1 dòng đơn hàng để xem chi tiết."}]},H5:{whenToUse:"Dùng để xếp hạng các mặt hàng hoặc gói dịch vụ mang lại doanh thu và số lượng bán cao nhất.",props:[{name:"products",type:"TopProductItem[]",description:"Danh sách sản phẩm kèm số lượng bán, doanh thu và % tỷ trọng."},{name:"isLoading",type:"boolean",defaultValue:"false",description:"Hiển thị trạng thái chờ tải."}]},H6:{whenToUse:"Dùng cho bảng giám sát vận hành: hiển thị mật độ truy cập theo khung giờ và luồng sự kiện mới nhất.",props:[{name:"liveSessions",type:"number",description:"Số phiên người dùng đang trực tuyến."},{name:"hourlyBuckets",type:"HourlyActivityBucket[]",description:"Mật độ hoạt động theo từng khung giờ."},{name:"recentEvents",type:"OperationalEventItem[]",description:"Danh sách sự kiện vận hành gần đây."}]},H7:{whenToUse:"Dùng để xem lịch tháng thu gọn và danh sách cuộc họp / công việc phải làm trong ngày được chọn.",props:[{name:"events",type:"CalendarScheduleEvent[]",description:"Danh sách lịch hẹn gắn theo ngày `YYYY-MM-DD`."},{name:"initialSelectedDate",type:"string",description:"Ngày được chọn mặc định khi mở lịch."},{name:"onAddEvent",type:"(date: string) => void",description:"Sự kiện khi bấm nút thêm lịch hẹn mới."}]},H8:{whenToUse:"Dùng để gom 4–6 thao tác nghiệp vụ hay dùng nhất (Tạo đơn, Xuất báo cáo, Mời thành viên) thành lưới nút bấm nhanh trên trang chủ quản trị.",props:[{name:"actions",type:"QuickActionItem[]",description:"Danh sách nút tác vụ gồm nhãn, mô tả ngắn, icon và hàm onClick."},{name:"columns",type:"2 | 4",defaultValue:"2",description:"Số cột hiển thị của lưới phím tắt."}]},H9:{whenToUse:"Dùng đặt ngay hàng đầu tiên của trang Dashboard để tóm tắt 4 chỉ số cốt lõi: Tổng doanh thu, Tổng đơn hàng, Khách hàng và Tăng trưởng.",props:[{name:"items",type:"KpiMetricItem[]",description:"Danh sách 4 chỉ số kèm % thay đổi, dữ liệu sparkline và % hoàn thành mục tiêu."},{name:"isLoading / errorMessage",type:"boolean / string | null",description:"Trạng thái chờ tải Skeleton hoặc báo lỗi kết nối."}]},H10:{whenToUse:"Dùng đặt phía trên bảng hoặc Dashboard để người dùng lọc dữ liệu theo Từ khóa, Trạng thái và Khoảng thời gian (tự gom thành ngăn kéo gọn trên Mobile).",props:[{name:"values",type:"DashboardFilterValues",description:"Giá trị bộ lọc hiện hành `{ search, status, dateRange }`."},{name:"statusOptions",type:"SelectOption[]",description:"Danh sách trạng thái trong ô chọn."},{name:"onApply",type:"(values: DashboardFilterValues) => void",description:'Chạy khi người dùng bấm nút "Áp dụng".'},{name:"onReset",type:"() => void",description:'Chạy khi người dùng bấm nút "Đặt lại" để xóa sạch điều kiện lọc.'}]}},A={A1:`<div className="flex flex-wrap items-center gap-3">
  <PrimaryButton onClick={handleSave} shortcut="⌘S">Lưu thay đổi</PrimaryButton>
  <SecondaryButton onClick={openFilter}>Bộ lọc</SecondaryButton>
  <OutlineButton onClick={exportPdf}>Xuất PDF</OutlineButton>
  <GhostButton onClick={handleCancel}>Hủy bỏ</GhostButton>
</div>`,A2:`<GradientButton preset="ocean" shape="pill" onClick={startTrial}>
  Dùng thử miễn phí
</GradientButton>`,A3:`<IconButton
  aria-label="Thông báo"
  tooltipLabel="5 thông báo mới"
  badgeCount={5}
  shape="circle"
  icon={<Bell className="h-4 w-4" />}
  onClick={openNotifications}
/>`,A4:`<AnimatedButton
  animation="expand-capsule"
  onClick={goNext}
>
  Tiếp tục bước sau
</AnimatedButton>`,A5:`<LoadingButton
  loadingMode="progress-bar"
  loadingText="Đang đồng bộ..."
  successText="Đã lưu!"
  onAsyncClick={async () => {
    await saveDataToApi();
  }}
>
  Lưu lên hệ thống
</LoadingButton>`,A6:`<FloatingActionButton
  aria-label="Tạo nhanh"
  positioning="fixed"
  placement="bottom-right"
  actions={[
    { id: 'doc', label: 'Tài liệu mới', icon: <FilePlus2 className="h-4 w-4" />, onClick: createDoc },
    { id: 'member', label: 'Mời thành viên', icon: <UserPlus className="h-4 w-4" />, onClick: inviteUser },
  ]}
/>`,A7:`<MagneticButton variant="obsidian" strength={0.28} onClick={openDemo}>
  Khám phá bản dùng thử
</MagneticButton>`,A8:`<div className="flex items-center gap-3">
  <ToggleButton defaultPressed activeLabel="Đã lưu" count={42}>
    Lưu mục này
  </ToggleButton>
  <ToggleButtonGroup
    defaultValue="list"
    options={[
      { value: 'list', label: 'Danh sách' },
      { value: 'board', label: 'Bảng cột' },
    ]}
  />
</div>`,B1:`<ProductCard
  title="Tai nghe Chống ồn Studio ANC Gen 3"
  category="Thiết bị âm thanh"
  imageUrl="/images/headphone.png"
  price={6490000}
  salePrice={4990000}
  statusBadge="Bán chạy"
  onAction={() => addToCart('p-01')}
/>`,B2:`<ProfileCard
  name="Nguyễn Minh Anh"
  role="Product Designer"
  handle="@minhanh"
  location="TP. Hồ Chí Minh"
  status="online"
  verified
  isFollowing={following}
  onFollowChange={setFollowing}
/>`,B3:`<StatisticsCard
  title="Doanh thu tháng này"
  value="1.480.000.000 ₫"
  changePercent={18.4}
  trend="up"
  comparisonLabel="so với tháng trước"
  sparklineData={[42, 48, 53, 60, 68, 74, 86]}
/>`,B4:`<DashboardCard
  title="Trạng thái máy chủ"
  subtitle="Cập nhật 1 phút trước"
  isLoading={isFetching}
  isEmpty={servers.length === 0}
  onRefresh={refetch}
>
  <ServerList items={servers} />
</DashboardCard>`,B5:`<PricingCard
  planName="Gói Chuyên nghiệp (Pro)"
  description="Dành cho đội ngũ sản phẩm từ 5 đến 25 thành viên."
  price="490.000 ₫"
  billingPeriod="/ tháng"
  badgeText="Phổ biến nhất"
  tierVariant="popular"
  features={[
    { label: 'Không giới hạn dự án', included: true },
    { label: 'Xuất báo cáo tự động', included: true },
  ]}
  onSelectPlan={selectProPlan}
/>`,B6:`<FeatureCard
  eyebrow="Bảo mật"
  title="Phân quyền chi tiết theo vai trò"
  description="Kiểm soát quyền xem, sửa và xuất dữ liệu cho từng phòng ban."
  actionLabel="Tìm hiểu thêm"
  onAction={openSecurityDocs}
/>`,B7:`<GlassmorphismCard
  badge="Cloud Sync"
  title="Đồng bộ tức thì đa thiết bị"
  subtitle="Độ trễ trung bình dưới 25ms trên toàn khu vực."
  metricValue="99.98%"
  metricCaption="Tỷ lệ sẵn sàng (SLA)"
  tint="obsidian"
/>`,B8:`<ImageOverlayCard
  category="Kiến trúc sản phẩm"
  title="Thiết kế giao diện tối giản giúp tăng 34% tốc độ thao tác"
  imageUrl="/images/article-cover.jpg"
  metaPrimary="Minh Anh"
  metaSecondary="5 phút đọc"
  onClick={openArticle}
/>`,B9:`<InteractiveHoverCard
  badgeText="Phiên bản 2.4"
  title="Bộ xử lý truy vấn thời gian thực"
  description="Tự động tối ưu bộ nhớ đệm cho bảng dữ liệu lớn."
  mode="tilt-spotlight"
  specs={[
    { label: 'Độ trễ', value: '12 ms' },
    { label: 'Băng thông', value: '10 Gbps' },
  ]}
/>`,B10:`<NotificationCard
  unread
  category="mention"
  senderName="Hoàng Nam"
  title="Hoàng Nam đã nhắc đến bạn trong bình luận"
  message="Nhờ bạn kiểm tra lại bộ lọc ngày trên trang báo cáo doanh thu."
  timestamp="5 phút trước"
  onToggleRead={() => markAsRead('notif-1')}
/>`,C1:`<ResponsiveNavbar
  sticky
  brand={<span className="font-semibold">Prism App</span>}
  activeKey={currentRoute}
  items={[
    { key: 'home', label: 'Tổng quan', href: '/' },
    { key: 'orders', label: 'Đơn hàng', badge: 4, href: '/orders' },
    { key: 'settings', label: 'Cài đặt', href: '/settings' },
  ]}
  onNavigate={(key) => setCurrentRoute(key)}
/>`,C2:`<Sidebar
  activeKey={activeKey}
  onNavigate={(key) => setActiveKey(key)}
  sections={[
    {
      id: 'main',
      title: 'Quản lý',
      items: [
        { key: 'dashboard', label: 'Bảng điều khiển' },
        { key: 'customers', label: 'Khách hàng', badge: 28 },
      ],
    },
  ]}
/>`,C3:`<CollapsibleSidebar
  defaultCollapsed={false}
  activeKey={activeKey}
  sections={sidebarSections}
  onNavigate={(key) => setActiveKey(key)}
  renderHeader={(collapsed) => (
    <span className="font-semibold">{collapsed ? 'P' : 'Prism Workspace'}</span>
  )}
/>`,C4:`<BottomNavigation
  positioning="fixed"
  activeKey={activeTab}
  onNavigate={(key) => setActiveTab(key)}
  items={[
    { key: 'home', label: 'Trang chủ', icon: <Home className="h-4 w-4" /> },
    { key: 'create', label: 'Tạo mới', isPrimaryAction: true, icon: <Plus className="h-5 w-5" /> },
    { key: 'profile', label: 'Cá nhân', icon: <User className="h-4 w-4" /> },
  ]}
/>`,C5:`<Breadcrumb
  activeKey="detail"
  items={[
    { key: 'home', label: 'Trang chủ' },
    { key: 'orders', label: 'Đơn hàng' },
    { key: 'detail', label: 'Chi tiết #ORD-9041' },
  ]}
  onNavigate={(key) => navigateTo(key)}
/>`,C6:`<Tabs
  variant="underline"
  defaultValue="general"
  items={[
    { key: 'general', label: 'Thông tin chung', content: <GeneralPanel /> },
    { key: 'members', label: 'Thành viên', badge: 8, content: <MembersPanel /> },
    { key: 'billing', label: 'Thanh toán', content: <BillingPanel /> },
  ]}
/>`,C7:`<MegaMenu
  activeKey={activeKey}
  sections={megaMenuSections}
  onNavigate={(key) => setActiveKey(key)}
/>`,C8:`<DropdownNavigation
  label="Tài khoản"
  align="end"
  onNavigate={(key) => handleMenuAction(key)}
  groups={[
    {
      id: 'profile',
      title: 'Cá nhân',
      items: [
        { key: 'profile', label: 'Hồ sơ của tôi', shortcut: '⌘P' },
        { key: 'logout', label: 'Đăng xuất', danger: true },
      ],
    },
  ]}
/>`,C9:`<FloatingNavigation
  positioning="fixed"
  placement="bottom"
  activeKey={activeSection}
  onNavigate={(key) => setActiveSection(key)}
  items={[
    { key: 'features', label: 'Tính năng' },
    { key: 'pricing', label: 'Bảng giá' },
    { key: 'docs', label: 'Tài liệu' },
  ]}
/>`,D1:`<InputField
  required
  label="Email công việc"
  placeholder="ten@congty.vn"
  clearable
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  onClear={() => setEmail('')}
  errorMessage={emailError}
/>`,D2:`<SearchBar
  placeholder="Tìm khách hàng hoặc mã đơn..."
  shortcutHint="⌘K"
  value={keyword}
  onValueChange={setKeyword}
  suggestions={[
    { id: '1', label: 'Đơn hàng #ORD-9041', category: 'Đơn hàng' },
    { id: '2', label: 'Nguyễn Minh Anh', category: 'Khách hàng' },
  ]}
/>`,D3:`<PasswordInput
  required
  showStrengthMeter
  label="Mật khẩu mới"
  placeholder="Nhập tối thiểu 8 ký tự"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>`,D4:`<SelectField
  label="Phòng ban phụ trách"
  searchable
  options={[
    { value: 'product', label: 'Sản phẩm' },
    { value: 'engineering', label: 'Kỹ thuật phần mềm' },
    { value: 'operations', label: 'Vận hành' },
  ]}
  value={department}
  onChange={(val) => setDepartment(String(val))}
/>`,D5:`<Checkbox
  checked={accepted}
  onChange={(e) => setAccepted(e.target.checked)}
  label="Tôi đồng ý với điều khoản bảo mật"
  description="Dữ liệu của bạn được mã hóa an toàn."
/>`,D6:`<RadioGroup
  name="plan"
  label="Chọn gói dịch vụ"
  variant="card"
  value={plan}
  onChange={setPlan}
  options={[
    { value: 'starter', label: 'Cơ bản', description: 'Miễn phí cho cá nhân' },
    { value: 'team', label: 'Đội nhóm', description: '490.000 ₫ / tháng' },
  ]}
/>`,D7:`<ToggleSwitch
  checked={emailAlert}
  onChange={setEmailAlert}
  label="Nhận thông báo qua Email"
  description="Gửi tóm tắt báo cáo vào 8:00 sáng mỗi ngày."
/>`,D8:`<DatePicker
  mode="range"
  label="Khoảng thời gian báo cáo"
  rangeValue={dateRange}
  onRangeChange={setDateRange}
/>`,D9:`<FileUpload
  label="Đính kèm tài liệu (PDF, PNG, JPG)"
  accept="image/png,image/jpeg,.pdf"
  multiple
  maxSizeMB={10}
  onFilesChange={(files) => setAttachments(files)}
/>`,D10:`<OtpInput
  length={6}
  label="Mã xác thực 6 chữ số"
  value={otp}
  onChange={setOtp}
  onComplete={(fullCode) => verifyOtpCode(fullCode)}
/>`,D11:`const form = useFormValidation({
  initialValues: { fullName: '', email: '' },
  schema: {
    fullName: { required: 'Vui lòng nhập họ tên.' },
    email: { required: 'Vui lòng nhập email.', email: 'Email không hợp lệ.' },
  },
});

return (
  <FormValidation
    errors={form.errors}
    onSubmit={(el, e) => form.handleSubmit(submitToApi, el)(e)}
  >
    <InputField
      label="Họ tên"
      value={form.values.fullName}
      errorMessage={form.errors.fullName}
      onChange={(e) => form.setFieldValue('fullName', e.target.value)}
      onBlur={() => form.handleFieldBlur('fullName')}
    />
    <PrimaryButton type="submit">Gửi biểu mẫu</PrimaryButton>
  </FormValidation>
);`,E1:`<DataTable
  columns={columns}
  data={rows}
  getRowId={(row) => row.id}
  searchable
  selectable
  isLoading={isLoading}
  errorMessage={errorMsg}
  onRetry={refetch}
  mobileLayout="stacked-cards"
/>`,E2:`<Pagination
  currentPage={page}
  totalPages={12}
  totalItems={120}
  pageSize={10}
  onPageChange={setPage}
/>`,E3:`<ProgressBar
  value={72}
  label="Dung lượng lưu trữ đã dùng"
  showPercentage
  intent="brand"
/>`,E4:`<CircularProgress
  value={86}
  size={96}
  autoColorByScore
  centerLabel="86%"
/>`,E5:`<StatisticsGrid
  variant="divided-band"
  columns={3}
  items={[
    { id: '1', label: 'Người dùng', value: 12840, badgeText: '+14%' },
    { id: '2', label: 'Tỷ lệ hài lòng', value: 99.4, decimals: 1, suffix: '%' },
    { id: '3', label: 'Thời gian phản hồi', value: 24, suffix: ' ms' },
  ]}
/>`,E6:`<Timeline
  layout="left"
  items={[
    { id: '1', timestamp: '09:00', title: 'Tạo đơn hàng', status: 'completed' },
    { id: '2', timestamp: '14:30', title: 'Đang vận chuyển', status: 'current' },
    { id: '3', timestamp: 'Dự kiến mai', title: 'Giao thành công', status: 'upcoming' },
  ]}
/>`,E7:`<ActivityFeed
  currentUserName="Minh Anh"
  items={activities}
  onAddComment={(text) => postNewComment(text)}
/>`,E8:`<AvatarGroup
  maxVisible={4}
  size="md"
  users={[
    { id: '1', name: 'Hoàng Nam', status: 'online' },
    { id: '2', name: 'Minh Anh', status: 'online' },
    { id: '3', name: 'Bảo Quốc', status: 'busy' },
  ]}
/>`,E9:`<div className="flex flex-wrap gap-2">
  <Badge intent="success">Hoàn thành</Badge>
  <Badge intent="warning">Sắp hết hạn</Badge>
  <Badge intent="error">Lỗi thanh toán</Badge>
  <Badge intent="pending">Chờ duyệt</Badge>
</div>`,E10:`<EmptyState
  title="Chưa có dự án nào"
  description="Tạo dự án đầu tiên để bắt đầu mời thành viên và theo dõi tiến độ."
  primaryAction={<PrimaryButton onClick={openCreateModal}>Tạo dự án mới</PrimaryButton>}
/>`,F1:`const toast = useToast();

<PrimaryButton
  onClick={() => toast.success('Đã lưu thay đổi', 'Dữ liệu đã được cập nhật.')}
>
  Hiện thông báo Toast
</PrimaryButton>`,F2:`<Alert intent="warning" title="Phiên đăng nhập sắp hết hạn" dismissible>
  Vui lòng lưu lại bản nháp trước khi tải lại trang.
</Alert>`,F3:`<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Chỉnh sửa thông tin dự án"
  description="Các thay đổi sẽ áp dụng ngay cho toàn bộ thành viên."
  footer={
    <div className="flex justify-end gap-2">
      <SecondaryButton onClick={() => setIsOpen(false)}>Hủy</SecondaryButton>
      <PrimaryButton onClick={saveProject}>Lưu lại</PrimaryButton>
    </div>
  }
>
  <InputField label="Tên dự án" defaultValue="Prism Redesign" />
</Modal>`,F4:`<ConfirmationDialog
  isOpen={confirmOpen}
  intent="danger"
  title="Xóa vĩnh viễn tài liệu này?"
  message="Tài liệu sau khi xóa sẽ không thể khôi phục."
  cancelLabel="Giữ lại"
  confirmLabel="Xác nhận xóa"
  onCancel={() => setConfirmOpen(false)}
  onConfirm={deleteDocument}
/>`,F5:`<Drawer
  isOpen={drawerOpen}
  onClose={() => setDrawerOpen(false)}
  placement="right"
  title="Chi tiết đơn hàng #ORD-9041"
>
  <OrderDetailContent />
</Drawer>`,F6:`<Tooltip content="Lưu bản nháp hiện tại" shortcut="⌘S">
  <SecondaryButton>Lưu nhanh</SecondaryButton>
</Tooltip>`,F7:`<Popover
  title="Tùy chỉnh hiển thị"
  trigger={<SecondaryButton>Cấu hình cột</SecondaryButton>}
>
  <div className="space-y-2 text-sm">Chọn các cột muốn hiển thị trên bảng.</div>
</Popover>`,F8:'<Skeleton preset="product-card" />',F9:'<LoadingSpinner variant="ring" size="md" label="Đang tải dữ liệu..." />',F10:`<ErrorState
  title="Không thể kết nối máy chủ"
  description="Vui lòng kiểm tra đường truyền mạng và thử lại."
  errorCode="ERR_NETWORK_503"
  onRetry={refetchData}
/>`,F11:`<SuccessState
  title="Thanh toán hoàn tất"
  description="Biên lai điện tử đã được gửi tới email của bạn."
  summaryItems={[
    { label: 'Mã giao dịch', value: '#TX-88291' },
    { label: 'Số tiền', value: '490.000 ₫' },
  ]}
  primaryAction={<PrimaryButton onClick={goDashboard}>Về trang chủ</PrimaryButton>}
/>`,G1:`<GradientBackground preset="aurora-dark" withGrid>
  <h2 className="text-2xl font-semibold text-white">Tiêu đề nổi bật trên nền chuyển sắc</h2>
</GradientBackground>`,G2:`<AnimatedBorder preset="brand-cyan" hoverOnly>
  <div className="p-4">Thẻ có viền sáng chạy quanh khi di chuột vào</div>
</AnimatedBorder>`,G3:`<GlowEffect tone="brand" intensity="subtle">
  <PrimaryButton>Bắt đầu ngay</PrimaryButton>
</GlowEffect>`,G4:`<GlassSurface blur="xl" tint="adaptive">
  <p className="text-sm">Khung kính mờ tự thích ứng chế độ Sáng / Tối.</p>
</GlassSurface>`,G5:`<SpotlightEffect>
  <div className="space-y-1">
    <h4 className="font-semibold">Thẻ hiệu ứng ánh sáng theo trỏ chuột</h4>
    <p className="text-sm text-fg-secondary">Di chuột lên bề mặt thẻ để xem ánh sáng.</p>
  </div>
</SpotlightEffect>`,G6:`<ParallaxEffect mode="pointer" maxOffset={12}>
  <div className="p-4">Nội dung chuyển động chiều sâu 3 lớp theo góc chuột.</div>
</ParallaxEffect>`,G7:`<Marquee
  speedSeconds={22}
  pauseOnHover
  items={['React 19', 'TypeScript', 'Tailwind CSS', 'WAI-ARIA'].map((tag) => (
    <Badge key={tag} variant="outline">{tag}</Badge>
  ))}
/>`,G8:`<TextReveal
  as="h2"
  text="Giao diện tinh gọn giúp người dùng tập trung vào công việc."
  className="text-2xl font-semibold"
/>`,G9:`<TypewriterText
  prefix="Phù hợp cho:"
  words={['Trang quản trị SaaS', 'Cổng khách hàng', 'Ứng dụng nội bộ']}
/>`,G10:`<GlitchText
  text="SYSTEM READY"
  speed="normal"
  intensity="subtle"
  trigger="hover"
/>`,G11:`<HoverAnimation preset="lift">
  <div className="rounded-xl border border-edge-subtle bg-surface-1 p-5">
    Di chuột vào để thẻ nâng nhẹ lên.
  </div>
</HoverAnimation>`,G12:`<ScrollAnimation variant="fade-up" delayMs={80}>
  <div className="rounded-xl border border-edge-subtle bg-surface-1 p-5">
    Khối nội dung hiện mượt khi cuộn tới.
  </div>
</ScrollAnimation>`,H1:`<RevenueOverview
  totalRevenueLabel="12.24 tỷ ₫"
  growthBadge="+18.6%"
  data={[
    { label: 'T9', actual: 1940000000, target: 1850000000 },
    { label: 'T10', actual: 2120000000, target: 2000000000 },
    { label: 'T11', actual: 2480000000, target: 2300000000 },
  ]}
/>`,H2:`<SalesChart
  title="Doanh số theo kênh"
  labels={['T7', 'T8', 'T9', 'T10', 'T11', 'T12']}
  series={[
    { id: 'b2b', name: 'Khách doanh nghiệp', color: '#18181B', values: [42, 48, 51, 58, 63, 72] },
    { id: 'web', name: 'Đăng ký trực tuyến', color: '#3B82F6', values: [28, 31, 35, 39, 44, 50] },
  ]}
/>`,H3:`<CustomerAnalytics
  retentionRate="94.2%"
  segments={[
    { id: 'ent', label: 'Doanh nghiệp', count: 7820, color: '#18181B' },
    { id: 'pro', label: 'Đội nhóm Pro', count: 5940, color: '#3B82F6' },
  ]}
/>`,H4:`<RecentOrders
  orders={recentOrders}
  onSelectOrder={(order) => openOrderDrawer(order)}
/>`,H5:`<TopProducts
  products={[
    { id: '1', name: 'Gói Prism Enterprise', category: 'B2B', unitsSold: 142, revenue: 680000000, sharePercent: 48 },
    { id: '2', name: 'Gói Prism Team Pro', category: 'SaaS', unitsSold: 380, revenue: 390000000, sharePercent: 32 },
  ]}
/>`,H6:`<ActivityOverview
  liveSessions={128}
  hourlyBuckets={hourlyTraffic}
  recentEvents={systemEvents}
/>`,H7:`<CalendarWidget
  initialSelectedDate="2026-12-08"
  events={[
    { id: '1', date: '2026-12-08', timeRange: '14:00 – 15:00', title: 'Họp duyệt giao diện mới' },
  ]}
/>`,H8:`<QuickActions
  columns={2}
  actions={[
    { id: 'new-order', label: 'Tạo đơn hàng', description: 'Lập đơn mới', icon: <Plus className="h-4 w-4" />, onClick: createOrder },
    { id: 'export', label: 'Xuất báo cáo', description: 'Tải file CSV', icon: <Download className="h-4 w-4" />, onClick: exportCsv },
  ]}
/>`,H9:`<KpiCards
  items={[
    { id: 'rev', category: 'revenue', title: 'Tổng doanh thu', value: '2.480.000.000 ₫', changePercent: 18.4, trend: 'up' },
    { id: 'ord', category: 'orders', title: 'Tổng đơn hàng', value: '3,842', changePercent: 11.2, trend: 'up' },
  ]}
/>`,H10:`<FilterPanel
  values={filters}
  statusOptions={[
    { value: 'all', label: 'Tất cả trạng thái' },
    { value: 'paid', label: 'Đã thanh toán' },
  ]}
  onApply={setFilters}
  onReset={resetFilters}
/>`};function j(e,h,s){const o=e==="A1"?"PrimaryButton, SecondaryButton, OutlineButton, GhostButton":e==="A8"?"ToggleButton, ToggleButtonGroup":e==="D11"?"FormValidation, useFormValidation, InputField, PrimaryButton":e==="F1"?"useToast, PrimaryButton":h,c=A[e]??`<${h} />`;return`import { ${o} } from '@/components';

${c}`}const U=a.lazy(()=>C(()=>import("./CoreComponentPreviews-DezNKvlo.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8])).then(e=>({default:e.CoreComponentPreviews}))),R=a.lazy(()=>C(()=>import("./DataAndAppPreviews-DxTyVC3w.js"),__vite__mapDeps([9,1,2,3,4,5,6])).then(e=>({default:e.DataAndAppPreviews}))),M=new Set(["A","B","C","D"]);function G({component:e,onSelectComponent:h}){const[s,o]=a.useState("preview"),[c,d]=a.useState(null);a.useEffect(()=>{o("preview"),d(null)},[e.id]);const p=D.find(t=>t.key===e.group),i=V[e.id],l=j(e.id,e.codeName,e.group),f=l.split(`
`)[0]??`import { ${e.codeName} } from '@/components';`,r=g.findIndex(t=>t.id===e.id),m=r>0?g[r-1]:null,u=r>=0&&r<g.length-1?g[r+1]:null,y=(t,w)=>{var x;(x=navigator.clipboard)==null||x.writeText(w),d(t),window.setTimeout(()=>{d(k=>k===t?null:k)},1500)};return n.jsxs("article",{className:"mx-auto max-w-4xl space-y-10 pb-14",children:[n.jsxs("header",{className:"space-y-4",children:[n.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-fg-tertiary",children:[n.jsx("span",{children:p==null?void 0:p.viTitle}),n.jsx("span",{children:"/"}),n.jsx("span",{className:"font-medium text-fg-primary",children:e.name})]}),n.jsxs("div",{className:"flex flex-wrap items-baseline justify-between gap-3",children:[n.jsx("h1",{className:"text-2xl sm:text-3xl font-semibold tracking-tight text-fg-primary",children:e.name}),n.jsxs("code",{className:"rounded-md border border-edge-subtle bg-subtle px-2.5 py-1 font-mono text-xs text-fg-secondary",children:["<",e.codeName," />"]})]}),n.jsx("p",{className:"text-sm sm:text-base text-fg-secondary leading-relaxed",children:e.summary}),(i==null?void 0:i.whenToUse)&&n.jsxs("div",{className:"rounded-lg border border-edge-subtle bg-subtle/60 px-4 py-3 text-xs sm:text-sm text-fg-secondary leading-relaxed",children:[n.jsx("strong",{className:"font-semibold text-fg-primary",children:"Khi nào nên dùng: "}),i.whenToUse]})]}),n.jsxs("section",{className:"space-y-2","aria-label":"Lệnh Import",children:[n.jsx("h2",{className:"text-xs font-semibold uppercase tracking-wider text-fg-tertiary",children:"1. Lệnh Import"}),n.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-xs text-zinc-200 [color-scheme:dark]",children:[n.jsx("code",{className:"overflow-x-auto font-mono whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",children:f}),n.jsx("button",{type:"button",onClick:()=>y("import",f),className:"prism-focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer",children:c==="import"?n.jsxs(n.Fragment,{children:[n.jsx(b,{className:"h-3.5 w-3.5 text-emerald-400"}),n.jsx("span",{className:"text-emerald-400",children:"Đã chép"})]}):n.jsxs(n.Fragment,{children:[n.jsx(v,{className:"h-3.5 w-3.5"}),n.jsx("span",{children:"Chép"})]})})]})]}),n.jsxs("section",{className:"space-y-3","aria-label":"Xem thử và mã nguồn mẫu",children:[n.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[n.jsxs("div",{className:"inline-flex items-center rounded-lg border border-edge-subtle bg-subtle p-1",children:[n.jsx("button",{type:"button",onClick:()=>o("preview"),className:T("prism-focus-ring rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",s==="preview"?"bg-surface-1 text-fg-primary shadow-tactile":"text-fg-tertiary hover:text-fg-primary"),children:"Xem trực tiếp"}),n.jsx("button",{type:"button",onClick:()=>o("code"),className:T("prism-focus-ring rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",s==="code"?"bg-surface-1 text-fg-primary shadow-tactile":"text-fg-tertiary hover:text-fg-primary"),children:"Code mẫu"})]}),n.jsx("button",{type:"button",onClick:()=>y("jsx",l),className:"prism-focus-ring inline-flex items-center gap-1.5 rounded-lg border border-edge-subtle bg-surface-1 px-3 py-1.5 text-xs font-medium text-fg-secondary transition-colors hover:border-edge-strong hover:text-fg-primary cursor-pointer",children:c==="jsx"?n.jsxs(n.Fragment,{children:[n.jsx(b,{className:"h-3.5 w-3.5 text-success"}),n.jsx("span",{className:"text-success-fg",children:"Đã sao chép Code"})]}):n.jsxs(n.Fragment,{children:[n.jsx(v,{className:"h-3.5 w-3.5"}),n.jsx("span",{children:"Sao chép Code mẫu"})]})})]}),s==="preview"?n.jsx("div",{className:"prism-preview-stage flex min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl border border-edge-subtle p-6 sm:p-10 shadow-tactile",children:n.jsx(a.Suspense,{fallback:n.jsx("div",{className:"h-32 w-full max-w-md rounded-xl prism-shimmer"}),children:n.jsx("div",{className:"prism-stage-enter flex w-full items-center justify-center",children:M.has(e.group)?n.jsx(U,{id:e.id}):n.jsx(R,{id:e.id})},e.id)})}):n.jsxs("div",{className:"overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 [color-scheme:dark]",children:[n.jsxs("div",{className:"flex items-center justify-between border-b border-zinc-800/80 px-4 py-2.5 text-xs text-zinc-400",children:[n.jsxs("span",{className:"font-mono",children:[e.codeName,".example.tsx"]}),n.jsx("button",{type:"button",onClick:()=>y("jsx",l),className:"prism-focus-ring inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer",children:c==="jsx"?n.jsxs(n.Fragment,{children:[n.jsx(b,{className:"h-3.5 w-3.5 text-emerald-400"}),n.jsx("span",{className:"text-emerald-400",children:"Đã chép"})]}):n.jsxs(n.Fragment,{children:[n.jsx(v,{className:"h-3.5 w-3.5"}),n.jsx("span",{children:"Sao chép"})]})})]}),n.jsx("pre",{className:"overflow-x-auto p-4 sm:p-5 font-mono text-xs leading-relaxed text-zinc-200",children:n.jsx("code",{children:l})})]})]}),(i==null?void 0:i.props)&&i.props.length>0&&n.jsxs("section",{className:"space-y-3","aria-label":"Bảng tham chiếu Props",children:[n.jsxs("div",{className:"space-y-1",children:[n.jsx("h2",{className:"text-base font-semibold text-fg-primary",children:"Các thuộc tính (Props) thường dùng"}),n.jsxs("p",{className:"text-xs text-fg-secondary",children:["Truyền các thuộc tính dưới đây vào thẻ ",n.jsxs("code",{className:"font-mono text-fg-primary",children:["<",e.codeName," />"]})," để tùy biến theo dữ liệu thực tế của bạn."]})]}),n.jsx("div",{className:"overflow-x-auto rounded-xl border border-edge-subtle bg-surface-1",children:n.jsxs("table",{className:"w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm",children:[n.jsx("thead",{children:n.jsxs("tr",{className:"border-b border-edge-subtle bg-subtle/60 text-xs font-medium text-fg-secondary",children:[n.jsx("th",{className:"px-4 py-3",children:"Tên Prop"}),n.jsx("th",{className:"px-4 py-3",children:"Kiểu dữ liệu"}),n.jsx("th",{className:"px-4 py-3",children:"Mặc định"}),n.jsx("th",{className:"px-4 py-3",children:"Giải thích cách dùng"})]})}),n.jsx("tbody",{className:"divide-y divide-edge-subtle",children:i.props.map(t=>n.jsxs("tr",{className:"align-top",children:[n.jsx("td",{className:"px-4 py-3 font-mono text-xs font-semibold text-fg-primary whitespace-nowrap",children:t.name}),n.jsx("td",{className:"px-4 py-3 font-mono text-xs text-fg-secondary",children:t.type}),n.jsx("td",{className:"px-4 py-3 font-mono text-xs text-fg-tertiary whitespace-nowrap",children:t.defaultValue??"—"}),n.jsx("td",{className:"px-4 py-3 text-xs sm:text-sm text-fg-secondary leading-relaxed",children:t.description})]},t.name))})]})})]}),n.jsxs("nav",{"aria-label":"Chuyển Component trước hoặc sau",className:"flex items-center justify-between gap-4 border-t border-edge-subtle pt-6",children:[m?n.jsxs("button",{type:"button",onClick:()=>h(m.id),className:"prism-focus-ring group inline-flex items-center gap-2 rounded-lg border border-edge-subtle bg-surface-1 px-3.5 py-2 text-left text-xs font-medium text-fg-secondary transition-colors hover:border-edge-strong hover:text-fg-primary cursor-pointer",children:[n.jsx(P,{className:"h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5"}),n.jsx("span",{className:"truncate",children:m.name})]}):n.jsx("span",{}),u?n.jsxs("button",{type:"button",onClick:()=>h(u.id),className:"prism-focus-ring group inline-flex items-center gap-2 rounded-lg border border-edge-subtle bg-surface-1 px-3.5 py-2 text-right text-xs font-medium text-fg-secondary transition-colors hover:border-edge-strong hover:text-fg-primary cursor-pointer",children:[n.jsx("span",{className:"truncate",children:u.name}),n.jsx(B,{className:"h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"})]}):n.jsx("span",{})]})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,ComponentDocView:G},Symbol.toStringTag,{value:"Module"}));export{P as A,L as C};
