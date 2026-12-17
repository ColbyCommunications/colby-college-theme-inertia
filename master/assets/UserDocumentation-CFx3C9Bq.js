import{u as t,j as e,M as s,C as o}from"./blocks-pEsmPAGu.js";import{Primary as d}from"./PopOpenSectionBlock.stories-D3g-MLLt.js";import"./preload-helper-CNn__nYE.js";import"./_commonjsHelpers-CE1G-McA.js";import"./iframe-iK9NNCin.js";import"./PopOpenSection-C9uXG_-a.js";import"./Context-DYNaH11s.js";import"./TextGroup-BvNN2Vnt.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./noframework.waypoints-DVP5Ss7z.js";import"./index-I1jVCVBc.js";import"./ButtonGroup-34-7nPEI.js";import"./Button-BbdjrYEa.js";import"./Heading-C1rK8in_.js";import"./Paragraph-BwBU4Zt3.js";import"./Accordion-C8SQFJr4.js";import"./Icon-DpayzWcl.js";import"./ContextSection-DDB-MaMd.js";import"./Grid-DFUbjNGi.js";import"./MediaItem-B_2XAAm4.js";import"./CtaCard-BQkGuXNd.js";import"./BlockQuote-a0KEM1My.js";import"./MediaContextCard-DYBmnnus.js";import"./Embed-DiuxV6JJ.js";function r(i){const n={code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:"Blocks/PopOpenSection/Documentation"}),`
`,e.jsx(n.h1,{id:"popopensection",children:"PopOpenSection"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.strong,{children:"Pop Open Section"})," (",e.jsx(n.code,{children:"acf/pop-open-section"}),") block displays introductory content (a superheading, heading, paragraph, and action button) on the page while keeping supplementary details tucked inside a slide-out side drawer. When a visitor clicks the button, the drawer opens to reveal rich flexible content blocks without leaving the page."]}),`
`,e.jsx(n.h2,{id:"when-to-use-this-block",children:"When to Use This Block"}),`
`,e.jsx(n.p,{children:"Use this block when you want to keep a page clean and scannable while still offering deep-dive information on demand."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Example uses:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Summarizing an academic program, department, or initiative with full FAQs, requirements, and contact details in the drawer."}),`
`,e.jsx(n.li,{children:"Pairing a concise editorial teaser with extended policy, process, or timeline details."}),`
`,e.jsx(n.li,{children:"Presenting event highlights on the page while housing the full schedule or speaker bio grid inside the drawer."}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(n.h2,{id:"preview",children:"Preview"}),`
`,e.jsx(o,{of:d}),`
`,e.jsx(n.h2,{id:"layout--drawer-breakdown",children:"Layout & Drawer Breakdown"}),`
`,e.jsx(n.h3,{id:"context-tab-on-page-content",children:"Context Tab (On-Page Content)"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Text Alignment:"})," Aligns the superheading, heading, paragraph, and button ",e.jsx(n.code,{children:"Left"})," (default) or ",e.jsx(n.code,{children:"Center"})," within the block."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Component Alignment:"})," Positions the 8-column container ",e.jsx(n.code,{children:"Left"})," (default) or ",e.jsx(n.code,{children:"Center"})," across the 12-column page grid."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Size:"})," Choose between ",e.jsx(n.code,{children:"Medium"})," (default) and ",e.jsx(n.code,{children:"Large"})," typography and button sizing."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Superheading, Heading & Paragraph:"})," Standard introductory copy. ",e.jsx(n.strong,{children:"Heading"})," is required."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Button Text:"})," Label for the trigger button that opens the drawer (required; defaults to ",e.jsx(n.code,{children:"Learn More"}),")."]}),`
`]}),`
`,e.jsx(n.h3,{id:"drawer-tab-slide-out-content",children:"Drawer Tab (Slide-Out Content)"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Drawer Side:"})," Choose whether the drawer slides in from the ",e.jsx(n.code,{children:"Right"})," (default) or ",e.jsx(n.code,{children:"Left"})," side of the viewport."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Drawer Header:"})," Optional custom title shown at the top of the drawer. If left blank, it automatically falls back to the main ",e.jsx(n.strong,{children:"Heading"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Drawer Items:"})," A flexible content area where you can stack any combination of:",`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Heading"})," (",e.jsx(n.code,{children:"h2"}),"–",e.jsx(n.code,{children:"h6"}),")"]}),`
`,e.jsx(n.li,{children:e.jsx(n.strong,{children:"Paragraph"})}),`
`,e.jsx(n.li,{children:e.jsx(n.strong,{children:"Accordion"})}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Context Section"})," (with its own alignment and size controls)"]}),`
`,e.jsx(n.li,{children:e.jsx(n.strong,{children:"Grid"})}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["The trigger button includes ",e.jsx(n.code,{children:'role="button"'}),", ",e.jsx(n.code,{children:'aria-haspopup="dialog"'}),", and a dynamic ",e.jsx(n.code,{children:"aria-expanded"})," state that updates when the drawer opens or closes."]}),`
`,e.jsxs(n.li,{children:["Keep heading levels inside the drawer logically nested (",e.jsx(n.code,{children:"h2"})," → ",e.jsx(n.code,{children:"h3"})," → ",e.jsx(n.code,{children:"h4"}),") so screen-reader users can navigate the drawer outline easily."]}),`
`,e.jsxs(n.li,{children:["Ensure any images added inside drawer ",e.jsx(n.strong,{children:"Grid"})," or ",e.jsx(n.strong,{children:"Context Section"})," blocks include descriptive alt text."]}),`
`,e.jsxs(n.li,{children:["Use clear, action-oriented ",e.jsx(n.strong,{children:"Button Text"})," (e.g., ",e.jsx(n.em,{children:"Read Program Guidelines"})," rather than ",e.jsx(n.em,{children:"Click Here"}),")."]}),`
`]}),`
`,e.jsx(n.h2,{id:"tips-for-best-results",children:"Tips for Best Results"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Keep the on-page ",e.jsx(n.strong,{children:"Heading"})," and ",e.jsx(n.strong,{children:"Paragraph"})," concise—just enough context to motivate visitors to click the button."]}),`
`,e.jsxs(n.li,{children:["If your on-page heading is long or marketing-focused, set a shorter ",e.jsx(n.strong,{children:"Drawer Header"})," for cleaner orientation inside the slide-out panel."]}),`
`,e.jsxs(n.li,{children:["Avoid overloading a single drawer with too many nested sections; group related details with ",e.jsx(n.strong,{children:"Heading"})," blocks or ",e.jsx(n.strong,{children:"Accordion"})," items for readability."]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-[cite:"})})]})}function M(i={}){const{wrapper:n}={...t(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(r,{...i})}):r(i)}export{M as default};
