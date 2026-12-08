import{d as s,j as e,e as a}from"./index-Cm8M9HHm.js";import{I as M}from"./ToggleButton-Ad6NFIlG.js";import{C as A}from"./cardShared-BYRKQng2.js";import{R as C}from"./refresh-cw-BLlrd4EX.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]],U=s("ArrowDownRight",D);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],E=s("ArrowUpRight",$);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]],Z=s("DollarSign",I);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]],q=s("Inbox",S);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],F=s("Package",z);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]],G=s("ShoppingBag",H);function J({title:b,subtitle:i,badgeText:n,badgeTone:u="brand",icon:o,headerAction:c,onRefresh:t,isRefreshing:r=!1,isLoading:l=!1,loadingRows:f=3,isEmpty:y=!1,emptyIcon:g,emptyTitle:j="Chưa có dữ liệu hiển thị",emptyDescription:x="Dữ liệu sẽ xuất hiện tại đây ngay khi có bản ghi đầu tiên.",emptyAction:m,footer:h,noPadding:d=!1,variant:v="default",className:w,children:N,...k}){const _={default:"border border-edge-subtle bg-surface-1 shadow-tactile",elevated:"border border-edge-subtle bg-surface-1 shadow-raised",subtle:"border border-edge-subtle bg-subtle/65"};return e.jsxs("section",{"aria-busy":l||r||void 0,className:a("flex flex-col overflow-hidden rounded-[var(--ds-radius-xl)] transition-colors",_[v],w),...k,children:[e.jsxs("header",{className:"flex flex-wrap items-start justify-between gap-3 border-b border-edge-subtle px-5 py-4",children:[e.jsxs("div",{className:"flex min-w-0 items-start gap-3",children:[o&&e.jsx("span",{className:"mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-edge-subtle bg-subtle text-brand",children:o}),e.jsxs("div",{className:"min-w-0 space-y-0.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("h3",{className:"text-base font-semibold text-fg-primary truncate",children:b}),n&&e.jsx(A,{tone:u,children:n})]}),i&&e.jsx("p",{className:"text-xs text-fg-secondary line-clamp-2",children:i})]})]}),(c||t)&&e.jsxs("div",{className:"flex shrink-0 items-center gap-2",children:[c,t&&e.jsx(M,{size:"sm",variant:"ghost",shape:"squircle","aria-label":"Làm mới dữ liệu",tooltipLabel:"Làm mới",onClick:t,disabled:l||r,icon:e.jsx(C,{className:a("h-3.5 w-3.5",r&&"animate-spin text-brand")})})]})]}),e.jsx("div",{className:a("flex-1 min-w-0",!d&&"p-5"),children:l?e.jsxs("div",{role:"status","aria-label":"Đang tải nội dung",className:a("space-y-3",d&&"p-5"),children:[e.jsx("div",{className:"h-6 w-2/5 rounded-[6px] prism-shimmer"}),Array.from({length:f}).map((B,p)=>e.jsx("div",{style:{width:`${94-p%3*14}%`},className:"h-4 rounded-[6px] prism-shimmer"},p))]}):y?e.jsxs("div",{className:a("flex flex-col items-center justify-center text-center py-7 px-4",d&&"m-4"),children:[e.jsx("div",{className:"mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-edge-subtle bg-subtle text-fg-tertiary",children:g??e.jsx(q,{className:"h-5 w-5"})}),e.jsx("p",{className:"text-sm font-semibold text-fg-primary",children:j}),x&&e.jsx("p",{className:"mt-1 max-w-xs text-xs text-fg-secondary leading-relaxed",children:x}),m&&e.jsx("div",{className:"mt-4",children:m})]}):N}),h&&e.jsx("footer",{className:"border-t border-edge-subtle bg-subtle/45 px-5 py-3 text-xs text-fg-secondary",children:h})]})}export{E as A,Z as D,F as P,G as S,U as a,J as b};
