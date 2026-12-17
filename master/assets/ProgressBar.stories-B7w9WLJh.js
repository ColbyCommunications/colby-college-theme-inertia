import i from"./ProgressBar-BNe5F_zi.js";import"./iframe-iK9NNCin.js";import"./preload-helper-CNn__nYE.js";import"./index-I1jVCVBc.js";import"./Context-DYNaH11s.js";import"./TextGroup-BvNN2Vnt.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./noframework.waypoints-DVP5Ss7z.js";import"./ButtonGroup-34-7nPEI.js";import"./Button-BbdjrYEa.js";const{expect:e}=__STORYBOOK_MODULE_TEST__,l=[{button:{title:"Make a Gift",url:"#give",target:""}},{button:{title:"Learn More",url:"#learn-more",target:""}}],c={line_1_metric:75e5,line_1_format:"currency",line_1_metric_color:"#012169",line_1_text:"raised to date",line_1_color:"#012169",line_1_size:"large",line_2_metric:1420,line_2_format:"number",line_2_metric_color:"#012169",line_2_text:"total donors",line_2_color:"#4B5563",line_2_size:"small"},u={line_1_metric:1e7,line_1_format:"currency",line_1_metric_color:"#012169",line_1_text:"goal",line_1_color:"#012169",line_1_size:"large",line_2_metric:75,line_2_format:"percentage",line_2_metric_color:"#012169",line_2_text:"funded",line_2_color:"#4B5563",line_2_size:"small"},_={size:"medium",heading:"Campaign Progress",paragraph:"Every contribution moves us closer to expanding student scholarships and research opportunities.",text_align:"left",value:75,parallel_position:1,parallel_left:c,parallel_right:u,bar_height:"medium",bar_width:"large",bar_color:"#012169",animate_metrics:!1,align_buttons:0,buttons:l},v={title:"Core Components/ProgressBar",component:i,tags:["autodocs"],args:_},o={play:async({canvasElement:r})=>{const a=r.querySelector(".progress-bar");await e(a).toBeTruthy();const t=r.querySelector('[role="progressbar"]');await e(t).toBeTruthy(),await e(t.getAttribute("aria-valuenow")).toBe("75"),await e(t.getAttribute("aria-valuemin")).toBe("0"),await e(t.getAttribute("aria-valuemax")).toBe("100"),await e(t.getAttribute("aria-labelledby")).toBeTruthy()}},n={args:{parallel_position:0,align_buttons:1,text_align:"center",size:"large"},play:async({canvasElement:r})=>{const a=r.querySelector(".progress-bar__buttons");await e(a).toBeTruthy(),await e(a.classList.contains("justify-end")).toBe(!0)}},s={args:{bar_height:"xl",bar_width:"medium",bar_color:"#006644",value:62.5},play:async({canvasElement:r})=>{const a=r.querySelector(".progress-bar__container");await e(a.classList.contains("max-w-2xl")).toBe(!0);const t=r.querySelector('[role="progressbar"]');await e(t.classList.contains("h-10")).toBe(!0),await e(t.getAttribute("aria-valuenow")).toBe("63")}},f=["Default","BottomMetricsRightButtons","CustomDimensionsAndColor"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const root = canvasElement.querySelector(".progress-bar");
    await expect(root).toBeTruthy();
    const bar = canvasElement.querySelector('[role="progressbar"]');
    await expect(bar).toBeTruthy();
    await expect(bar.getAttribute("aria-valuenow")).toBe("75");
    await expect(bar.getAttribute("aria-valuemin")).toBe("0");
    await expect(bar.getAttribute("aria-valuemax")).toBe("100");
    await expect(bar.getAttribute("aria-labelledby")).toBeTruthy();
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    parallel_position: 0,
    align_buttons: 1,
    text_align: "center",
    size: "large"
  },
  play: async ({
    canvasElement
  }) => {
    const buttonsWrapper = canvasElement.querySelector(".progress-bar__buttons");
    await expect(buttonsWrapper).toBeTruthy();
    await expect(buttonsWrapper.classList.contains("justify-end")).toBe(true);
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    bar_height: "xl",
    bar_width: "medium",
    bar_color: "#006644",
    value: 62.5
  },
  play: async ({
    canvasElement
  }) => {
    const container = canvasElement.querySelector(".progress-bar__container");
    await expect(container.classList.contains("max-w-2xl")).toBe(true);
    const bar = canvasElement.querySelector('[role="progressbar"]');
    await expect(bar.classList.contains("h-10")).toBe(true);
    await expect(bar.getAttribute("aria-valuenow")).toBe("63");
  }
}`,...s.parameters?.docs?.source}}};export{n as BottomMetricsRightButtons,s as CustomDimensionsAndColor,o as Default,f as __namedExportsOrder,v as default};
