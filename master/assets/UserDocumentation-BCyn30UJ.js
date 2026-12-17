import{u as s,j as e,M as l,C as t}from"./blocks-pEsmPAGu.js";import{Primary as o}from"./ProgressBarBlock.stories-AozDG-pZ.js";import"./preload-helper-CNn__nYE.js";import"./_commonjsHelpers-CE1G-McA.js";import"./iframe-iK9NNCin.js";import"./ProgressBar-BNe5F_zi.js";import"./index-I1jVCVBc.js";import"./Context-DYNaH11s.js";import"./TextGroup-BvNN2Vnt.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./noframework.waypoints-DVP5Ss7z.js";import"./ButtonGroup-34-7nPEI.js";import"./Button-BbdjrYEa.js";function i(r){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...s(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{title:"Blocks/ProgressBar/Documentation"}),`
`,e.jsx(n.h1,{id:"progressbar",children:"ProgressBar"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.strong,{children:"Progress Bar"})," (",e.jsx(n.code,{children:"acf/progress-bar"}),") block displays a visual progress indicator with an optional heading and paragraph, up to two lines of formatted metrics on the left and right, optional scroll-triggered animation, and action buttons underneath."]}),`
`,e.jsx(n.h2,{id:"when-to-use-this-block",children:"When to Use This Block"}),`
`,e.jsx(n.p,{children:"Use this block whenever you want to highlight progress toward a measurable goal or milestone."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Example uses:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Fundraising or giving campaign trackers showing dollars raised, donor count, and goal completion."}),`
`,e.jsx(n.li,{children:"Project or sustainability milestone updates (e.g., percentage of a campus initiative completed)."}),`
`,e.jsx(n.li,{children:"Enrollment, participation, or completion rate callouts."}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(n.h2,{id:"preview",children:"Preview"}),`
`,e.jsx(t,{of:o}),`
`,e.jsx(n.h2,{id:"layout--option-breakdown",children:"Layout & Option Breakdown"}),`
`,e.jsx(n.h3,{id:"header-content",children:"Header Content"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Heading:"})," Optional title above the progress bar."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Size:"})," Choose ",e.jsx(n.code,{children:"Medium"})," (default) or ",e.jsx(n.code,{children:"Large"})," for the header context and button group."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Text Alignment:"})," Aligns the heading and paragraph ",e.jsx(n.code,{children:"Left"})," (default) or ",e.jsx(n.code,{children:"Center"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Paragraph:"})," Optional supporting text below the heading."]}),`
`]}),`
`,e.jsx(n.h3,{id:"bar--animation-controls",children:"Bar & Animation Controls"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Bar Fill Percentage (0 - 100):"})," Controls the filled width of the bar (values outside ",e.jsx(n.code,{children:"0–100"})," are automatically clamped)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Bar Height:"})," ",e.jsx(n.code,{children:"Small"}),", ",e.jsx(n.code,{children:"Medium"})," (default), ",e.jsx(n.code,{children:"Large"}),", or ",e.jsx(n.code,{children:"XL"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Bar Width:"})," ",e.jsx(n.code,{children:"Small"}),", ",e.jsx(n.code,{children:"Medium"}),", ",e.jsx(n.code,{children:"Large"})," (default), or ",e.jsx(n.code,{children:"XL"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Bar Color:"})," Custom hex color for the filled bar (defaults to ",e.jsx(n.code,{children:"#012169"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Animate Metrics:"})," When enabled (default), the bar fill and numeric metrics smoothly animate into view as the visitor scrolls."]}),`
`]}),`
`,e.jsx(n.h3,{id:"parallel-metrics",children:"Parallel Metrics"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Parallel Metrics Position:"})," Toggle whether the left and right metric rows appear at the ",e.jsx(n.strong,{children:"Top"})," (default) or ",e.jsx(n.strong,{children:"Bottom"})," of the bar."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Parallel Left / Parallel Right:"})," Each side supports up to 2 lines, and each line can include:",`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Metric"})," (number) formatted as ",e.jsx(n.code,{children:"Number"}),", ",e.jsx(n.code,{children:"Percentage (%)"}),", or ",e.jsx(n.code,{children:"Currency ($)"})]}),`
`,e.jsx(n.li,{children:e.jsx(n.strong,{children:"Metric Color"})}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Text"})," label and ",e.jsx(n.strong,{children:"Text Color"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Size"})," (",e.jsx(n.code,{children:"Small"}),", ",e.jsx(n.code,{children:"Medium"}),", ",e.jsx(n.code,{children:"Large"}),", or ",e.jsx(n.code,{children:"XL"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(n.h3,{id:"buttons",children:"Buttons"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Align Buttons:"})," Aligns the optional button group to the ",e.jsx(n.code,{children:"Left"})," (default) or ",e.jsx(n.code,{children:"Right"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Buttons:"})," Add one or more call-to-action links beneath the progress bar."]}),`
`]}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["The bar uses semantic ",e.jsx(n.code,{children:'role="progressbar"'})," with ",e.jsx(n.code,{children:'aria-valuemin="0"'}),", ",e.jsx(n.code,{children:'aria-valuemax="100"'}),", and dynamic ",e.jsx(n.code,{children:"aria-valuenow"}),"."]}),`
`,e.jsxs(n.li,{children:["When a ",e.jsx(n.strong,{children:"Heading"})," is provided, the bar is linked to it via ",e.jsx(n.code,{children:"aria-labelledby"}),"; otherwise it falls back to a descriptive ",e.jsx(n.code,{children:"aria-label"})," (e.g., ",e.jsx(n.code,{children:"Progress: 75%"}),")."]}),`
`,e.jsx(n.li,{children:"Ensure strong color contrast between custom metric/text colors and the page background."}),`
`]}),`
`,e.jsx(n.h2,{id:"tips-for-best-results",children:"Tips for Best Results"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Pair the ",e.jsx(n.strong,{children:"Bar Fill Percentage"})," with a matching ",e.jsx(n.strong,{children:"Percentage (%)"})," or ",e.jsx(n.strong,{children:"Currency ($)"})," metric in ",e.jsx(n.strong,{children:"Parallel Left"})," / ",e.jsx(n.strong,{children:"Parallel Right"})," so the visual bar is immediately clear in context."]}),`
`,e.jsxs(n.li,{children:["Keep ",e.jsx(n.strong,{children:"Parallel Left"})," and ",e.jsx(n.strong,{children:"Parallel Right"})," text labels brief so they don't crowd on smaller screens."]}),`
`,e.jsx(n.li,{children:"Use decimal values in metrics only when precision matters (the component automatically preserves the number of decimal places you enter)."}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-[cite:"})})]})}function P(r={}){const{wrapper:n}={...s(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(i,{...r})}):i(r)}export{P as default};
