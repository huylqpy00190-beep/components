import { ShowcaseShell } from '@/showcase/ShowcaseShell';

/**
 * Trang Component Showcase độc lập:
 * - Tách biệt hoàn toàn dữ liệu minh họa (SHOWCASE_DEMO_*) và trạng thái giao diện riêng.
 * - Có thể gắn vào một route riêng (ví dụ: '/ui-showcase') trong bất kỳ ứng dụng thực tế nào
 *   mà không làm ảnh hưởng đến các trang nghiệp vụ, xác thực hay Database.
 */
export function ComponentShowcasePage() {
  return <ShowcaseShell />;
}

export default ComponentShowcasePage;
