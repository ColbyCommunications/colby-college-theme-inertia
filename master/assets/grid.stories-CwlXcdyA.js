import u from"./Grid-DFUbjNGi.js";import"./iframe-iK9NNCin.js";import"./preload-helper-CNn__nYE.js";import"./MediaItem-B_2XAAm4.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./CtaCard-BQkGuXNd.js";import"./Context-DYNaH11s.js";import"./TextGroup-BvNN2Vnt.js";import"./noframework.waypoints-DVP5Ss7z.js";import"./index-I1jVCVBc.js";import"./ButtonGroup-34-7nPEI.js";import"./Button-BbdjrYEa.js";import"./BlockQuote-a0KEM1My.js";import"./MediaContextCard-DYBmnnus.js";import"./Paragraph-BwBU4Zt3.js";import"./ContextSection-DDB-MaMd.js";import"./Embed-DiuxV6JJ.js";const{expect:e}=__STORYBOOK_MODULE_TEST__,s="https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",i=[{acf_fc_layout:"media_item",col_span_4:"2",media:{url:s,alt:"Aerial view of the Gordon Center for Creative and Performing Arts"},image:{url:s,alt:"Aerial view of the Gordon Center for Creative and Performing Arts"},caption:"Gordon Center for Creative and Performing Arts"},{acf_fc_layout:"cta_card",col_span_4:"1",heading:"Visit Campus",paragraph:"Explore our facilities, meet faculty, and experience campus life firsthand.",buttons:[{button:{title:"Schedule a Visit",url:"#visit",target:""}}]},{acf_fc_layout:"block_quote",col_span_4:"1",quote:"A vibrant community where interdisciplinary inquiry meets creative expression.",author:"Colby College"},{acf_fc_layout:"media_context_card",col_span_4:"2",heading:"Interdisciplinary Research",paragraph:"Students collaborate across departments on real-world challenges from day one.",image:{url:s,alt:"Campus aerial landscape"},cta:{title:"Learn More",url:"#research",target:""}},{acf_fc_layout:"media_item",col_span_4:"2",image:{url:s,alt:"Scenic aerial view of campus buildings"}}],G={title:"Core Components/Grid",component:u,tags:["autodocs"],argTypes:{columns:{control:{type:"select"},options:["2","3","4","5","6","7","8"],description:"Maximum number of columns at desktop (lg) breakpoint."},min_columns:{control:{type:"inline-radio"},options:["1","2","3","4"],description:"Minimum number of columns at mobile (base) breakpoint."},gap:{control:{type:"inline-radio"},options:["none","small","medium","large"],description:"Spacing between grid items."},row_style:{control:{type:"select"},options:["stretch","square","landscape","portrait"],description:"Row height behavior. Aspect ratios apply to 1-column items only."},items:{control:{type:"object"},description:"Flexible content items rendered inside the grid."}}},o={args:{columns:"4",min_columns:"1",gap:"medium",row_style:"stretch",items:i},play:async({canvasElement:n})=>{const t=n.querySelector(".grid-block__inner"),a=n.querySelectorAll(".grid-block__item");await e(t).toBeInTheDocument(),await e(t.classList.contains("lg:grid-cols-4")).toBe(!0),await e(t.classList.contains("grid-cols-1")).toBe(!0),await e(t.classList.contains("gap-4")).toBe(!0),await e(a.length).toBe(i.length),await e(a[0].classList.contains("lg:col-span-2")).toBe(!0)}},r={args:{columns:"8",min_columns:"2",gap:"small",row_style:"stretch",items:Array.from({length:8},(n,t)=>({acf_fc_layout:"media_item",col_span_8:t===0?"2":"1",image:{url:s,alt:`Grid gallery item ${t+1}`}}))},play:async({canvasElement:n})=>{const t=n.querySelector(".grid-block__inner"),a=n.querySelectorAll(".grid-block__item");await e(t.classList.contains("lg:grid-cols-8")).toBe(!0),await e(t.classList.contains("grid-cols-2")).toBe(!0),await e(t.classList.contains("gap-3")).toBe(!0),await e(a.length).toBe(8),await e(a[0].classList.contains("lg:col-span-2")).toBe(!0)}},c={args:{columns:"4",min_columns:"1",gap:"large",row_style:"square",items:[{acf_fc_layout:"media_item",col_span_4:"1",image:{url:s,alt:"Single column square item"}},{acf_fc_layout:"media_item",col_span_4:"2",image:{url:s,alt:"Two column stretched item"}},{acf_fc_layout:"cta_card",col_span_4:"1",heading:"Explore",paragraph:"Uniform 1:1 ratio applies to single-column cells.",buttons:[{button:{title:"View All",url:"#view",target:""}}]}]},play:async({canvasElement:n})=>{const t=n.querySelector(".grid-block__inner"),a=n.querySelectorAll(".grid-block__item");await e(t.classList.contains("sm:gap-8")).toBe(!0),await e(a[0].classList.contains("aspect-square")).toBe(!0),await e(a[1].classList.contains("aspect-square")).toBe(!1),await e(a[2].classList.contains("aspect-square")).toBe(!0)}},l={args:{columns:"3",min_columns:"1",gap:"none",row_style:"landscape",items:[{acf_fc_layout:"media_item",col_span_3:"1",image:{url:s,alt:"Landscape item 1"}},{acf_fc_layout:"media_item",col_span_3:"1",image:{url:s,alt:"Landscape item 2"}},{acf_fc_layout:"media_item",col_span_3:"1",image:{url:s,alt:"Landscape item 3"}}]},play:async({canvasElement:n})=>{const t=n.querySelector(".grid-block__inner"),a=n.querySelectorAll(".grid-block__item");await e(t.classList.contains("gap-0")).toBe(!0),await e(a[0].classList.contains("aspect-[4/3]")).toBe(!0)}},m={args:{columns:"3",min_columns:"2",gap:"medium",row_style:"portrait",items:[{acf_fc_layout:"unknown_layout",col_span_3:"5",image:{url:s,alt:"Fallback media item"}},{acf_fc_layout:"media_item",col_span_3:"1",image:{url:s,alt:"Portrait item"}}]},play:async({canvasElement:n})=>{const t=n.querySelectorAll(".grid-block__item");await e(t[0].classList.contains("lg:col-span-3")).toBe(!0),await e(t[0].classList.contains("col-span-2")).toBe(!0),await e(t[1].classList.contains("aspect-[3/4]")).toBe(!0)}},p={args:{columns:"4",min_columns:"1",gap:"medium",row_style:"stretch",items:[]},play:async({canvasElement:n})=>{const t=n.querySelector(".grid-block"),a=n.querySelector(".grid-block__inner");await e(t).toBeInTheDocument(),await e(a).not.toBeInTheDocument()}},C=["sampleGridItems","Default","EightColumnDense","UniformSquareAspect","LandscapeNoGap","SpanClampingAndFallback","EmptyState"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`[{
  acf_fc_layout: "media_item",
  col_span_4: "2",
  media: {
    url: DEFAULT_IMAGE,
    alt: "Aerial view of the Gordon Center for Creative and Performing Arts"
  },
  image: {
    url: DEFAULT_IMAGE,
    alt: "Aerial view of the Gordon Center for Creative and Performing Arts"
  },
  caption: "Gordon Center for Creative and Performing Arts"
}, {
  acf_fc_layout: "cta_card",
  col_span_4: "1",
  heading: "Visit Campus",
  paragraph: "Explore our facilities, meet faculty, and experience campus life firsthand.",
  buttons: [{
    button: {
      title: "Schedule a Visit",
      url: "#visit",
      target: ""
    }
  }]
}, {
  acf_fc_layout: "block_quote",
  col_span_4: "1",
  quote: "A vibrant community where interdisciplinary inquiry meets creative expression.",
  author: "Colby College"
}, {
  acf_fc_layout: "media_context_card",
  col_span_4: "2",
  heading: "Interdisciplinary Research",
  paragraph: "Students collaborate across departments on real-world challenges from day one.",
  image: {
    url: DEFAULT_IMAGE,
    alt: "Campus aerial landscape"
  },
  cta: {
    title: "Learn More",
    url: "#research",
    target: ""
  }
}, {
  acf_fc_layout: "media_item",
  col_span_4: "2",
  image: {
    url: DEFAULT_IMAGE,
    alt: "Scenic aerial view of campus buildings"
  }
}]`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    columns: "4",
    min_columns: "1",
    gap: "medium",
    row_style: "stretch",
    items: sampleGridItems
  },
  play: async ({
    canvasElement
  }) => {
    const inner = canvasElement.querySelector(".grid-block__inner");
    const items = canvasElement.querySelectorAll(".grid-block__item");
    await expect(inner).toBeInTheDocument();
    await expect(inner.classList.contains("lg:grid-cols-4")).toBe(true);
    await expect(inner.classList.contains("grid-cols-1")).toBe(true);
    await expect(inner.classList.contains("gap-4")).toBe(true);
    await expect(items.length).toBe(sampleGridItems.length);
    await expect(items[0].classList.contains("lg:col-span-2")).toBe(true);
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    columns: "8",
    min_columns: "2",
    gap: "small",
    row_style: "stretch",
    items: Array.from({
      length: 8
    }, (_, index) => ({
      acf_fc_layout: "media_item",
      col_span_8: index === 0 ? "2" : "1",
      image: {
        url: DEFAULT_IMAGE,
        alt: \`Grid gallery item \${index + 1}\`
      }
    }))
  },
  play: async ({
    canvasElement
  }) => {
    const inner = canvasElement.querySelector(".grid-block__inner");
    const items = canvasElement.querySelectorAll(".grid-block__item");
    await expect(inner.classList.contains("lg:grid-cols-8")).toBe(true);
    await expect(inner.classList.contains("grid-cols-2")).toBe(true);
    await expect(inner.classList.contains("gap-3")).toBe(true);
    await expect(items.length).toBe(8);
    await expect(items[0].classList.contains("lg:col-span-2")).toBe(true);
  }
}`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    columns: "4",
    min_columns: "1",
    gap: "large",
    row_style: "square",
    items: [{
      acf_fc_layout: "media_item",
      col_span_4: "1",
      image: {
        url: DEFAULT_IMAGE,
        alt: "Single column square item"
      }
    }, {
      acf_fc_layout: "media_item",
      col_span_4: "2",
      image: {
        url: DEFAULT_IMAGE,
        alt: "Two column stretched item"
      }
    }, {
      acf_fc_layout: "cta_card",
      col_span_4: "1",
      heading: "Explore",
      paragraph: "Uniform 1:1 ratio applies to single-column cells.",
      buttons: [{
        button: {
          title: "View All",
          url: "#view",
          target: ""
        }
      }]
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const inner = canvasElement.querySelector(".grid-block__inner");
    const items = canvasElement.querySelectorAll(".grid-block__item");
    await expect(inner.classList.contains("sm:gap-8")).toBe(true);
    await expect(items[0].classList.contains("aspect-square")).toBe(true);
    await expect(items[1].classList.contains("aspect-square")).toBe(false);
    await expect(items[2].classList.contains("aspect-square")).toBe(true);
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    columns: "3",
    min_columns: "1",
    gap: "none",
    row_style: "landscape",
    items: [{
      acf_fc_layout: "media_item",
      col_span_3: "1",
      image: {
        url: DEFAULT_IMAGE,
        alt: "Landscape item 1"
      }
    }, {
      acf_fc_layout: "media_item",
      col_span_3: "1",
      image: {
        url: DEFAULT_IMAGE,
        alt: "Landscape item 2"
      }
    }, {
      acf_fc_layout: "media_item",
      col_span_3: "1",
      image: {
        url: DEFAULT_IMAGE,
        alt: "Landscape item 3"
      }
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const inner = canvasElement.querySelector(".grid-block__inner");
    const items = canvasElement.querySelectorAll(".grid-block__item");
    await expect(inner.classList.contains("gap-0")).toBe(true);
    await expect(items[0].classList.contains("aspect-[4/3]")).toBe(true);
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    columns: "3",
    min_columns: "2",
    gap: "medium",
    row_style: "portrait",
    items: [{
      acf_fc_layout: "unknown_layout",
      col_span_3: "5",
      image: {
        url: DEFAULT_IMAGE,
        alt: "Fallback media item"
      }
    }, {
      acf_fc_layout: "media_item",
      col_span_3: "1",
      image: {
        url: DEFAULT_IMAGE,
        alt: "Portrait item"
      }
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const items = canvasElement.querySelectorAll(".grid-block__item");

    // col_span_3="5" should clamp to max columns (3) on lg and base (2) on mobile
    await expect(items[0].classList.contains("lg:col-span-3")).toBe(true);
    await expect(items[0].classList.contains("col-span-2")).toBe(true);
    await expect(items[1].classList.contains("aspect-[3/4]")).toBe(true);
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    columns: "4",
    min_columns: "1",
    gap: "medium",
    row_style: "stretch",
    items: []
  },
  play: async ({
    canvasElement
  }) => {
    const section = canvasElement.querySelector(".grid-block");
    const inner = canvasElement.querySelector(".grid-block__inner");
    await expect(section).toBeInTheDocument();
    await expect(inner).not.toBeInTheDocument();
  }
}`,...p.parameters?.docs?.source}}};export{o as Default,r as EightColumnDense,p as EmptyState,l as LandscapeNoGap,m as SpanClampingAndFallback,c as UniformSquareAspect,C as __namedExportsOrder,G as default,i as sampleGridItems};
