import l from"./Mosaic-DIAiSMvu.js";import"./iframe-iK9NNCin.js";import"./preload-helper-CNn__nYE.js";import"./MediaItem-B_2XAAm4.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./CtaCard-BQkGuXNd.js";import"./Context-DYNaH11s.js";import"./TextGroup-BvNN2Vnt.js";import"./noframework.waypoints-DVP5Ss7z.js";import"./index-I1jVCVBc.js";import"./ButtonGroup-34-7nPEI.js";import"./Button-BbdjrYEa.js";import"./BlockQuote-a0KEM1My.js";import"./MediaContextCard-DYBmnnus.js";import"./Paragraph-BwBU4Zt3.js";const{expect:S}=__STORYBOOK_MODULE_TEST__,a=(e={})=>({acf_fc_layout:"media_item",col_span_2:"1",col_span_3:"1",col_span_4:"1",image:{url:"https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",alt:"Historic campus building framed by autumn trees",width:800,height:600},caption:"Miller Library quad during peak fall foliage.",...e}),i=(e={})=>({acf_fc_layout:"media_context_card",col_span_2:"1",col_span_3:"1",col_span_4:"1",image:{url:"https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",alt:"Students collaborating in a science laboratory",width:800,height:500},eyebrow:"Academics",heading:"Undergraduate Research Fellows",paragraph:"Students work directly alongside faculty mentors on multi-year environmental and computational studies.",cta:{title:"Explore Labs",url:"#research",target:""},...e}),r=(e={})=>({acf_fc_layout:"cta_card",col_span_2:"1",col_span_3:"1",col_span_4:"1",heading:"Experience Campus in Person",paragraph:"Schedule a student-led walking tour or attend an upcoming virtual information session.",buttons:[{button:{title:"Plan Your Visit",url:"#visit",target:""}}],theme:"dark",...e}),c=(e={})=>({acf_fc_layout:"block_quote",col_span_2:"1",col_span_3:"1",col_span_4:"1",quote:"The interdisciplinary curriculum gave me the confidence to bridge environmental science and public policy.",attribution:"Maya Lin '26",role:"Environmental Studies Major",...e}),s=[a({col_span_2:"2",col_span_3:"2",col_span_4:"2",image:{url:"https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",alt:"Panoramic aerial view of campus",width:1200,height:800},caption:"Featured panoramic view across the main academic green."}),r(),c(),i(),a({image:{url:"https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",alt:"Student studying in the reading room",width:600,height:800},caption:"Quiet afternoon study hours."}),a({col_span_3:"2",col_span_4:"2",image:{url:"https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",alt:"Performance arts center exterior at dusk",width:1e3,height:600},caption:"Evening showcase at the Gordon Center for Creative and Performing Arts."})],v={title:"Core Components/Mosaic",component:l,tags:["autodocs"],argTypes:{columns:{control:{type:"inline-radio"},options:["2","3","4"],description:"Maximum desktop grid columns (lg breakpoint)."},min_columns:{control:{type:"inline-radio"},options:["1","2","3"],description:"Minimum mobile grid columns (base breakpoint)."},gap:{control:{type:"inline-radio"},options:["small","medium","large"],description:"Horizontal column gap and vertical bottom spacing between mosaic tiles."},items:{control:"object",description:"Array of flexible content layout items (media_item, media_context_card, cta_card, block_quote) with responsive col_span_2/3/4 settings."}},args:{columns:"3",min_columns:"1",gap:"medium",items:s}},o={name:"Default (3 Columns, Mixed Layouts)",args:{columns:"3",min_columns:"1",gap:"medium",items:s}},n={name:"2 Columns (Compact Spacing)",args:{columns:"2",min_columns:"1",gap:"small",items:s.slice(0,4)}},t={name:"4 Columns (Wide Desktop, Large Spacing)",args:{columns:"4",min_columns:"2",gap:"large",items:[a({col_span_4:"2"}),i({col_span_4:"2"}),r({col_span_4:"1"}),c({col_span_4:"2"}),a({col_span_4:"1"}),a({col_span_4:"4"})]}},D=["DefaultThreeColumns","TwoColumnEditorial","FourColumnDense"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Default (3 Columns, Mixed Layouts)",
  args: {
    columns: "3",
    min_columns: "1",
    gap: "medium",
    items: mixedMosaicItems
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "2 Columns (Compact Spacing)",
  args: {
    columns: "2",
    min_columns: "1",
    gap: "small",
    items: mixedMosaicItems.slice(0, 4)
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "4 Columns (Wide Desktop, Large Spacing)",
  args: {
    columns: "4",
    min_columns: "2",
    gap: "large",
    items: [sampleMediaItem({
      col_span_4: "2"
    }), sampleMediaContextCard({
      col_span_4: "2"
    }), sampleCtaCard({
      col_span_4: "1"
    }), sampleBlockQuote({
      col_span_4: "2"
    }), sampleMediaItem({
      col_span_4: "1"
    }), sampleMediaItem({
      col_span_4: "4"
    })]
  }
}`,...t.parameters?.docs?.source}}};export{o as DefaultThreeColumns,t as FourColumnDense,n as TwoColumnEditorial,D as __namedExportsOrder,v as default};
