import{u as T,r as n,j as e,c as y,C as P,a as k}from"./index-CNYnbq3i.js";import{P as v,I as E,S as I,a as B}from"./Checkbox-2ea86tMb.js";import{T as F}from"./ToggleSwitch-BlYJb1wN.js";import{A as z}from"./arrow-right-DlW42NKY.js";import{C as R,a as M}from"./copy-Kj-mibZ2.js";const O=`// src/App.tsx
import '@/styles/index.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/components';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        {/* Đặt các trang ứng dụng của bạn tại đây */}
      </ToastProvider>
    </ThemeProvider>
  );
}`,W=`import {
  PrimaryButton,
  InputField,
  SelectField,
  Modal,
  DataTable,
} from '@/components';`,_=`import { useState } from 'react';
import { InputField, SelectField, ToggleSwitch, PrimaryButton, useToast } from '@/components';

export function InviteMemberForm() {
  const toast = useToast();
  const [email, setEmail] = useState('minh.anh@congty.vn');
  const [role, setRole] = useState('editor');
  const [sendWelcome, setSendWelcome] = useState(true);

  const handleInvite = () => {
    if (!email.includes('@')) {
      toast.error('Email chưa hợp lệ', 'Vui lòng nhập đúng định dạng email.');
      return;
    }
    toast.success('Đã gửi lời mời', \`Đã mời \${email} với quyền \${role}.\`);
  };

  return (
    <div className="max-w-md space-y-4 rounded-xl border border-edge-subtle bg-surface-1 p-6">
      <div>
        <h3 className="text-base font-semibold text-fg-primary">Mời thành viên mới</h3>
        <p className="text-xs text-fg-secondary">Cấp quyền truy cập nhanh vào không gian làm việc.</p>
      </div>

      <InputField
        label="Địa chỉ Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="ten@congty.vn"
      />

      <SelectField
        label="Vai trò"
        searchable={false}
        clearable={false}
        value={role}
        onChange={(v) => setRole(String(v))}
        options={[
          { value: 'admin', label: 'Quản trị viên (Toàn quyền)' },
          { value: 'editor', label: 'Biên tập viên (Chỉnh sửa)' },
          { value: 'viewer', label: 'Người xem (Chỉ đọc)' },
        ]}
      />

      <ToggleSwitch
        checked={sendWelcome}
        onChange={setSendWelcome}
        label="Gửi kèm email hướng dẫn bắt đầu"
      />

      <PrimaryButton fullWidth onClick={handleInvite}>
        Gửi lời mời
      </PrimaryButton>
    </div>
  );
}`;function g({code:s,id:c,copiedId:r,onCopy:d}){const i=r===c;return e.jsxs("div",{className:"relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100 [color-scheme:dark]",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-zinc-800/80 px-3.5 py-2 text-xs text-zinc-400",children:[e.jsx("span",{className:"font-mono",children:"TSX"}),e.jsx("button",{type:"button",onClick:()=>d(c,s),className:"prism-focus-ring inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer",children:i?e.jsxs(e.Fragment,{children:[e.jsx(R,{className:"h-3.5 w-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Đã chép"})]}):e.jsxs(e.Fragment,{children:[e.jsx(M,{className:"h-3.5 w-3.5"}),e.jsx("span",{children:"Sao chép"})]})})]}),e.jsx("pre",{className:"overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200",children:e.jsx("code",{children:s})})]})}function Q({onSelectComponent:s}){const c=T(),[r,d]=n.useState(null),[i,b]=n.useState("preview"),[m,j]=n.useState("minh.anh@congty.vn"),[p,N]=n.useState("editor"),[C,w]=n.useState(!0),[f,h]=n.useState(""),u=(t,a)=>{var l;(l=navigator.clipboard)==null||l.writeText(a),d(t),window.setTimeout(()=>{d(x=>x===t?null:x)},1600)},S=()=>{if(!m.trim()||!m.includes("@")){h("Vui lòng nhập đúng định dạng email (ví dụ: ten@congty.vn).");return}h("");const t=p==="admin"?"Quản trị viên":p==="editor"?"Biên tập viên":"Người xem";c.success("Đã gửi lời mời thành công",`${m} · Quyền: ${t}`)};return e.jsxs("div",{className:"mx-auto max-w-3xl space-y-12 pb-12",children:[e.jsxs("header",{className:"space-y-3 border-b border-edge-subtle pb-8",children:[e.jsx("p",{className:"text-xs font-medium text-fg-tertiary",children:"Hướng dẫn sử dụng"}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-semibold tracking-tight text-fg-primary",children:"Bắt đầu với Prism UI trong 3 bước"}),e.jsx("p",{className:"text-sm sm:text-base text-fg-secondary leading-relaxed",children:"Prism UI là bộ thành phần giao diện React dựng sẵn (Nút bấm, Biểu mẫu, Bảng dữ liệu, Hộp thoại, Biểu đồ). Chọn bất kỳ Component nào ở thanh menu bên trái để xem giao diện thực tế, chép code mẫu và tra cứu bảng Props."}),e.jsx("div",{className:"pt-2",children:e.jsx(v,{size:"sm",onClick:()=>s("A1"),rightIcon:e.jsx(z,{className:"h-3.5 w-3.5"}),children:"Xem Component đầu tiên (Button)"})})]}),e.jsxs("section",{className:"space-y-8","aria-label":"3 bước sử dụng",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:"inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fg-primary text-xs font-semibold text-canvas",children:"1"}),e.jsx("h2",{className:"text-base sm:text-lg font-semibold text-fg-primary",children:"Bọc Provider ở gốc ứng dụng"})]}),e.jsxs("p",{className:"pl-8.5 text-sm text-fg-secondary leading-relaxed",children:["Mở file gốc ",e.jsx("code",{className:"rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary",children:"src/App.tsx"}),", nạp CSS hệ thống và bọc ứng dụng bằng ",e.jsx("code",{className:"rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary",children:"ThemeProvider"})," cùng ",e.jsx("code",{className:"rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary",children:"ToastProvider"})," một lần duy nhất."]}),e.jsx("div",{className:"pl-0 sm:pl-8.5",children:e.jsx(g,{id:"step-1",code:O,copiedId:r,onCopy:u})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:"inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fg-primary text-xs font-semibold text-canvas",children:"2"}),e.jsx("h2",{className:"text-base sm:text-lg font-semibold text-fg-primary",children:"Import đúng Component bạn cần"})]}),e.jsxs("p",{className:"pl-8.5 text-sm text-fg-secondary leading-relaxed",children:["Toàn bộ thư viện đều xuất từ một đường dẫn duy nhất là ",e.jsx("code",{className:"rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary",children:"@/components"}),". Bạn không cần nhớ đường dẫn thư mục con phức tạp."]}),e.jsx("div",{className:"pl-0 sm:pl-8.5",children:e.jsx(g,{id:"step-2",code:W,copiedId:r,onCopy:u})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:"inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fg-primary text-xs font-semibold text-canvas",children:"3"}),e.jsx("h2",{className:"text-base sm:text-lg font-semibold text-fg-primary",children:"Truyền dữ liệu qua Props và sử dụng ngay"})]}),e.jsxs("p",{className:"pl-8.5 text-sm text-fg-secondary leading-relaxed",children:["Dưới đây là ví dụ ghép 4 Component (",e.jsx("code",{className:"rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary",children:"InputField"}),", ",e.jsx("code",{className:"rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary",children:"SelectField"}),", ",e.jsx("code",{className:"rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary",children:"ToggleSwitch"}),", ",e.jsx("code",{className:"rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary",children:"PrimaryButton"}),") thành một form mời thành viên hoàn chỉnh. Hãy bấm thử trực tiếp hoặc chuyển sang tab ",e.jsx("strong",{children:"Code mẫu"}),"."]}),e.jsxs("div",{className:"pl-0 sm:pl-8.5 space-y-3",children:[e.jsxs("div",{className:"inline-flex items-center rounded-lg border border-edge-subtle bg-subtle p-1",children:[e.jsx("button",{type:"button",onClick:()=>b("preview"),className:y("prism-focus-ring rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",i==="preview"?"bg-surface-1 text-fg-primary shadow-tactile":"text-fg-tertiary hover:text-fg-primary"),children:"Xem trực tiếp"}),e.jsx("button",{type:"button",onClick:()=>b("code"),className:y("prism-focus-ring rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",i==="code"?"bg-surface-1 text-fg-primary shadow-tactile":"text-fg-tertiary hover:text-fg-primary"),children:"Code mẫu"})]}),i==="preview"?e.jsx("div",{className:"prism-preview-stage flex items-center justify-center rounded-2xl border border-edge-subtle p-6 sm:p-10 shadow-tactile",children:e.jsxs("div",{className:"w-full max-w-md space-y-4 rounded-2xl border border-edge-subtle bg-surface-1 p-6 shadow-floating",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("h3",{className:"text-base font-semibold text-fg-primary",children:"Mời thành viên mới"}),e.jsx("p",{className:"text-xs text-fg-secondary",children:"Cấp quyền truy cập nhanh vào không gian làm việc của nhóm."})]}),e.jsx(E,{label:"Địa chỉ Email",value:m,errorMessage:f,onChange:t=>{j(t.target.value),f&&h("")},placeholder:"ten@congty.vn"}),e.jsx(I,{label:"Vai trò",searchable:!1,clearable:!1,value:p,onChange:t=>N(String(t)),options:[{value:"admin",label:"Quản trị viên (Toàn quyền)"},{value:"editor",label:"Biên tập viên (Chỉnh sửa)"},{value:"viewer",label:"Người xem (Chỉ đọc)"}]}),e.jsx(F,{checked:C,onChange:w,label:"Gửi kèm email hướng dẫn bắt đầu"}),e.jsx(v,{fullWidth:!0,leftIcon:e.jsx(B,{className:"h-3.5 w-3.5"}),onClick:S,children:"Gửi lời mời"})]})}):e.jsx(g,{id:"step-3",code:_,copiedId:r,onCopy:u})]})]})]}),e.jsxs("section",{className:"space-y-4 border-t border-edge-subtle pt-8",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-lg font-semibold text-fg-primary",children:"Chọn nhanh theo nhóm nhu cầu"}),e.jsx("p",{className:"mt-1 text-sm text-fg-secondary",children:"Bấm vào bất kỳ Component nào bên dưới để mở trang hướng dẫn riêng của nó."})]}),e.jsx("div",{className:"grid grid-cols-1 gap-3.5 sm:grid-cols-2",children:P.map(t=>{const a=k.filter(o=>o.group===t.key),l=a[0],x=a.slice(0,3);return e.jsxs("div",{className:"flex flex-col justify-between gap-3 rounded-xl border border-edge-subtle bg-surface-1 p-5 transition-colors hover:border-edge-default",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("button",{type:"button",onClick:()=>l&&s(l.id),className:"text-sm font-semibold text-fg-primary hover:underline cursor-pointer text-left",children:t.viTitle}),e.jsxs("span",{className:"text-xs text-fg-tertiary",children:[a.length," mẫu"]})]}),e.jsx("p",{className:"text-xs text-fg-secondary leading-relaxed",children:t.description})]}),e.jsx("div",{className:"flex flex-wrap items-center gap-1.5 pt-1",children:x.map(o=>e.jsx("button",{type:"button",onClick:()=>s(o.id),className:"prism-focus-ring rounded-md border border-edge-subtle bg-subtle px-2 py-1 text-xs font-medium text-fg-secondary transition-colors hover:border-edge-strong hover:text-fg-primary cursor-pointer",children:o.name},o.id))})]},t.key)})})]})]})}export{Q as GettingStartedView};
