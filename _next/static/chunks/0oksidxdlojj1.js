(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,17499,e=>{e.v(t=>Promise.all(["static/chunks/1_mm4qzmigp9f.js"].map(t=>e.l(t))).then(()=>t(20906)))},14984,e=>{"use strict";var t=e.i(43476),l=e.i(71645),a=e.i(75157);e.s(["default",0,function({text:e,getText:o,label:n="Copy",className:r}){let[s,d]=(0,l.useState)(!1),c=(0,l.useRef)(null);(0,l.useEffect)(()=>()=>{c.current&&window.clearTimeout(c.current)},[]);let i=async()=>{let t=o?o():e??"";try{await navigator.clipboard.writeText(t)}catch{let e=document.createElement("textarea");e.value=t,e.setAttribute("readonly",""),e.style.position="absolute",e.style.left="-9999px",document.body.appendChild(e),e.select();try{document.execCommand("copy")}catch{}document.body.removeChild(e)}d(!0),c.current&&window.clearTimeout(c.current),c.current=window.setTimeout(()=>d(!1),2e3)};return(0,t.jsx)("button",{type:"button",onClick:i,className:(0,a.cn)("btn btn-secondary",r),children:s?"Copied ✓":n})}])},89507,e=>{"use strict";var t=e.i(43476),l=e.i(75157);e.s(["default",0,function({content:e,filename:a,label:o="Download",mimeType:n="text/plain",className:r,disabled:s}){return(0,t.jsx)("button",{type:"button",onClick:()=>{if(s)return;let t="function"==typeof e?e():e,l=t instanceof Blob?t:new Blob([t],{type:n}),o=URL.createObjectURL(l),r=document.createElement("a");r.href=o,r.download=a,document.body.appendChild(r),r.click(),document.body.removeChild(r),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)},disabled:s,className:(0,l.cn)("btn btn-secondary",r),children:o})}])},36055,e=>{"use strict";var t=e.i(43476),l=e.i(71645),a=e.i(14984),o=e.i(89507);let n=`# Welcome to Markdown

This is a **live preview** — type Markdown on the left and see the HTML on the right.

## Features

- Lists, *italics*, and \`inline code\`
- [Links](https://toolskit.lol) and images
- Blockquotes and code blocks

> Markdown is a lightweight way to write formatted text.

\`\`\`js
const hello = 'world';
console.log(hello);
\`\`\`

1. Numbered lists work too
2. Just like this one
`;e.s(["default",0,function(){let[r,s]=(0,l.useState)(""),[d,c]=(0,l.useState)(""),[i,u]=(0,l.useState)(null);return(0,l.useEffect)(()=>{let t=!1,l=window.setTimeout(async()=>{if(!r.trim())return void c("");try{let{marked:l}=await e.A(17499),a=String(await l.parse(r));t||(c(a),u(null))}catch{t||u("Could not render that Markdown.")}},250);return()=>{t=!0,window.clearTimeout(l)}},[r]),(0,t.jsxs)("div",{className:"space-y-6",children:[(0,t.jsxs)("div",{className:"card space-y-4",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"label",htmlFor:"md-input",children:"Markdown input"}),(0,t.jsx)("textarea",{id:"md-input",className:"textarea font-mono text-sm",rows:12,placeholder:"Type or paste Markdown here…",value:r,onChange:e=>s(e.target.value)})]}),(0,t.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,t.jsx)("button",{type:"button",className:"btn btn-secondary",onClick:()=>s(n),children:"Load sample"}),(0,t.jsx)("button",{type:"button",className:"btn btn-secondary",onClick:()=>s(""),children:"Clear"})]}),i&&(0,t.jsx)("p",{role:"alert",className:"text-sm text-red-600 dark:text-red-400",children:i}),(0,t.jsx)("p",{className:"text-sm text-[#666] dark:text-[#A3A3A3]",children:"The preview renders your own trusted input locally — nothing is uploaded."})]}),d&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("div",{className:"card space-y-3",children:[(0,t.jsx)("p",{className:"label",children:"Rendered preview"}),(0,t.jsx)("div",{className:"rounded-lg border border-[#E5E5E5] bg-white p-6 dark:border-[#2A2A2A] dark:bg-[#111]",children:(0,t.jsx)("div",{className:"space-y-3 text-[15px] leading-relaxed text-[#111] dark:text-[#F5F5F5] [&_a]:text-blue-600 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-[#DDD] [&_blockquote]:pl-4 [&_blockquote]:italic [&_code]:rounded [&_code]:bg-[#F5F5F5] [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_code]:dark:bg-[#262626] [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-bold [&_h3]:text-lg [&_h3]:font-bold [&_img]:max-w-full [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-[#F5F5F5] [&_pre]:p-4 [&_pre]:dark:bg-[#262626] [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_ul]:list-disc [&_ul]:pl-6",dangerouslySetInnerHTML:{__html:d}})})]}),(0,t.jsxs)("div",{className:"card space-y-4",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"label",htmlFor:"md-html-output",children:"Generated HTML"}),(0,t.jsx)("textarea",{id:"md-html-output",className:"textarea font-mono text-sm",rows:10,readOnly:!0,value:d})]}),(0,t.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,t.jsx)(a.default,{text:d,label:"Copy HTML",className:"btn btn-primary"}),(0,t.jsx)(o.default,{content:`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Converted Markdown</title>
</head>
<body>
${d}</body>
</html>
`,filename:"converted.html",mimeType:"text/html",label:"Download .html",className:"btn btn-secondary"})]})]})]})]})}])},7179,function(e){e.n(e.i(36055))}]);