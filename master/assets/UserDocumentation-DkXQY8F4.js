import{u as r,j as e,M as t}from"./blocks-pEsmPAGu.js";import"./preload-helper-CNn__nYE.js";import"./_commonjsHelpers-CE1G-McA.js";import"./iframe-iK9NNCin.js";function i(s){const n={code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...r(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Blocks/Grid/Documentation"}),`
`,e.jsx(n.h1,{id:"grid",children:"Grid"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.strong,{children:"Grid"})," block (",e.jsx(n.code,{children:"acf/grid"}),") is a flexible, even-row structural layout supporting up to 8 columns on desktop. It lets content editors combine ",e.jsx(n.strong,{children:"Images"}),", ",e.jsx(n.strong,{children:"CTA Cards"}),", ",e.jsx(n.strong,{children:"Block Quotes"}),", and ",e.jsx(n.strong,{children:"Media Context Cards"})," into cohesive, responsive multi-column grids with per-item column spanning."]}),`
`,e.jsx(n.h2,{id:"when-to-use-this-block",children:"When to Use This Block"}),`
`,e.jsx(n.p,{children:"Use the Grid block when you want to arrange related visual and editorial content in a balanced, responsive matrix:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Showcasing a mix of photography, call-to-action cards, and pull quotes in a single section"}),`
`,e.jsx(n.li,{children:"Building multi-column galleries or feature bento-style layouts using custom column spans"}),`
`,e.jsx(n.li,{children:"Creating uniform rows of square, landscape, or portrait cards"}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.em,{children:"Example uses:"})," Department highlights, campus photo essays paired with quotes, or landing-page feature matrices combining imagery and calls to action."]}),`
`,e.jsx(n.h2,{id:"layout--mode-breakdown",children:"Layout / Mode Breakdown"}),`
`,e.jsx(n.h3,{id:"grid-settings",children:"Grid Settings"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Columns (Desktop):"})," Choose ",e.jsx(n.code,{children:"2"})," through ",e.jsx(n.code,{children:"8"})," columns (",e.jsx(n.code,{children:"4"})," by default). The grid scales progressively across mobile, ",e.jsx(n.code,{children:"sm"}),", ",e.jsx(n.code,{children:"md"}),", and ",e.jsx(n.code,{children:"lg"})," breakpoints."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Minimum Columns (Mobile):"})," Choose ",e.jsx(n.code,{children:"1"}),", ",e.jsx(n.code,{children:"2"}),", ",e.jsx(n.code,{children:"3"}),", or ",e.jsx(n.code,{children:"4"})," columns (",e.jsx(n.code,{children:"1"})," by default) to control how tightly items stack on narrow screens."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Spacing:"})," Choose ",e.jsx(n.code,{children:"None"}),", ",e.jsx(n.code,{children:"Small"}),", ",e.jsx(n.code,{children:"Medium"})," (default), or ",e.jsx(n.code,{children:"Large"})," gutter spacing between cells."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Row Height:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Match Tallest in Row (",e.jsx(n.code,{children:"stretch"}),", default):"]})," All items in a row stretch to match the tallest item."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Uniform Square (",e.jsx(n.code,{children:"square"}),"):"]})," Applies a ",e.jsx(n.code,{children:"1:1"})," aspect ratio to 1-column items."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Uniform Landscape (",e.jsx(n.code,{children:"landscape"}),"):"]})," Applies a ",e.jsx(n.code,{children:"4:3"})," aspect ratio to 1-column items."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Uniform Portrait (",e.jsx(n.code,{children:"portrait"}),"):"]})," Applies a ",e.jsx(n.code,{children:"3:4"})," aspect ratio to 1-column items."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.em,{children:"Note:"})," Multi-column items automatically stretch to align with their 1-column neighbors when a uniform aspect ratio is selected."]}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(n.h3,{id:"supported-grid-items--column-span",children:"Supported Grid Items & Column Span"}),`
`,e.jsxs(n.p,{children:["Each item added to the ",e.jsx(n.strong,{children:"Grid Items"})," flexible content area supports a ",e.jsx(n.strong,{children:"Column Span"})," selector tailored to the active ",e.jsx(n.strong,{children:"Columns (Desktop)"})," setting (e.g., 1–4 columns when a 4-column grid is active):"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Image (",e.jsx(n.code,{children:"media_item"}),"):"]})," Displays a photo or video that fills its cell using ",e.jsx(n.code,{children:"object-cover"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["CTA Card (",e.jsx(n.code,{children:"cta_card"}),"):"]})," Displays a heading, body paragraph, and action button(s)."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Block Quote (",e.jsx(n.code,{children:"block_quote"}),"):"]})," Highlights a featured quote and attribution."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Media Context Card (",e.jsx(n.code,{children:"media_context_card"}),"):"]})," Pairs media with contextual text and a CTA link."]}),`
`]}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Alt Text:"})," Always provide descriptive ",e.jsx(n.code,{children:"alt"})," text for every Image and Media Context Card so screen reader users understand the visual content."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Heading & Link Clarity:"}),' Use concise, meaningful button and link labels on CTA Cards and Media Context Cards instead of generic text like "Click here."']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Semantic Structure:"})," The block wraps content in a ",e.jsx(n.code,{children:"<section>"})," landmark and uses CSS Grid for layout rather than tables, preserving natural DOM reading and keyboard tab order."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Contrast:"})," Ensure text overlaid on or adjacent to imagery maintains sufficient color contrast against its background."]}),`
`]}),`
`,e.jsx(n.h2,{id:"tips-for-best-results",children:"Tips for Best Results"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Balance your rows:"})," Keep the sum of column spans in each row equal to your ",e.jsx(n.strong,{children:"Columns (Desktop)"})," count to avoid trailing empty slots."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Watch mobile density:"})," Avoid setting ",e.jsx(n.strong,{children:"Minimum Columns (Mobile)"})," above ",e.jsx(n.code,{children:"2"})," when mixing text-heavy cards (CTA Cards or Block Quotes), as narrow columns can cause awkward line wrapping."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Choose matching crop ratios:"})," Because images use ",e.jsx(n.code,{children:"object-cover"})," to fill cells, select ",e.jsx(n.strong,{children:"Row Height"})," presets that closely match your source photography orientation to prevent excessive cropping."]}),`
`]})]})}function a(s={}){const{wrapper:n}={...r(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{a as default};
