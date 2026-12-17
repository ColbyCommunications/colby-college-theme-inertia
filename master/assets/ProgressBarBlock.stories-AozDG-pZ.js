import n from"./ProgressBar-BNe5F_zi.js";import"./iframe-iK9NNCin.js";import"./preload-helper-CNn__nYE.js";import"./index-I1jVCVBc.js";import"./Context-DYNaH11s.js";import"./TextGroup-BvNN2Vnt.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./noframework.waypoints-DVP5Ss7z.js";import"./ButtonGroup-34-7nPEI.js";import"./Button-BbdjrYEa.js";const{expect:t}=__STORYBOOK_MODULE_TEST__,y={title:"Blocks/ProgressBar",component:n,tags:["!autodocs"],parameters:{docs:{description:{component:"WordPress ACF block (`acf/progress-bar`). Displays a labeled progress indicator with optional parallel metrics, scroll animation, and action buttons."}}},argTypes:{heading:{name:"Heading",control:{type:"text"},table:{category:"Wordpress Fields",defaultValue:{summary:'""'}}},size:{name:"Size",control:{type:"inline-radio"},options:["medium","large"],table:{category:"Wordpress Fields",defaultValue:{summary:"medium"}}},text_align:{name:"Text Alignment",control:{type:"select"},options:["left","center"],table:{category:"Wordpress Fields",defaultValue:{summary:"left"}}},paragraph:{name:"Paragraph",control:{type:"text"},table:{category:"Wordpress Fields",defaultValue:{summary:'""'}}},value:{name:"Bar Fill Percentage (0 - 100)",control:{type:"number",min:0,max:100,step:1},table:{category:"Wordpress Fields",defaultValue:{summary:"0"}}},parallel_position:{name:"Parallel Metrics Position",control:{type:"select"},options:["top","bottom"],table:{category:"Wordpress Fields",defaultValue:{summary:"top"}}},bar_height:{name:"Bar Height",control:{type:"inline-radio"},options:["small","medium","large","xl"],table:{category:"Wordpress Fields",defaultValue:{summary:"medium"}}},bar_width:{name:"Bar Width",control:{type:"inline-radio"},options:["small","medium","large","xl"],table:{category:"Wordpress Fields",defaultValue:{summary:"large"}}},bar_color:{name:"Bar Color",control:{type:"color"},table:{category:"Wordpress Fields",defaultValue:{summary:"#012169"}}},animate_metrics:{name:"Animate Metrics",control:{type:"boolean"},table:{category:"Wordpress Fields",defaultValue:{summary:"true"}}},align_buttons:{name:"Align Buttons",control:{type:"select"},options:["left","right"],table:{category:"Wordpress Fields",defaultValue:{summary:"left"}}},parallel_left:{table:{disable:!0}},parallel_right:{table:{disable:!0}},buttons:{table:{disable:!0}}}},e={name:"ProgressBar",args:{size:"medium",heading:"Campaign Progress",paragraph:"Every contribution moves us closer to expanding student scholarships and research opportunities.",text_align:"left",value:75,parallel_position:"top",parallel_left:{line_1_metric:75e5,line_1_format:"currency",line_1_metric_color:"#012169",line_1_text:"raised to date",line_1_color:"#012169",line_1_size:"large",line_2_metric:1420,line_2_format:"number",line_2_metric_color:"#012169",line_2_text:"total donors",line_2_color:"#4B5563",line_2_size:"small"},parallel_right:{line_1_metric:1e7,line_1_format:"currency",line_1_metric_color:"#012169",line_1_text:"goal",line_1_color:"#012169",line_1_size:"large",line_2_metric:75,line_2_format:"percentage",line_2_metric_color:"#012169",line_2_text:"funded",line_2_color:"#4B5563",line_2_size:"small"},bar_height:"medium",bar_width:"large",bar_color:"#012169",animate_metrics:!1,align_buttons:"left",buttons:[{button:{title:"Make a Gift",url:"#give",target:""}},{button:{title:"Learn More",url:"#learn-more",target:""}}]},play:async({canvasElement:r})=>{const a=r.querySelector(".progress-bar");await t(a).toBeTruthy();const l=r.querySelector('[role="progressbar"]');await t(l).toBeTruthy()}},b=["Primary"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "ProgressBar",
  args: {
    size: "medium",
    heading: "Campaign Progress",
    paragraph: "Every contribution moves us closer to expanding student scholarships and research opportunities.",
    text_align: "left",
    value: 75,
    parallel_position: "top",
    parallel_left: {
      line_1_metric: 7500000,
      line_1_format: "currency",
      line_1_metric_color: "#012169",
      line_1_text: "raised to date",
      line_1_color: "#012169",
      line_1_size: "large",
      line_2_metric: 1420,
      line_2_format: "number",
      line_2_metric_color: "#012169",
      line_2_text: "total donors",
      line_2_color: "#4B5563",
      line_2_size: "small"
    },
    parallel_right: {
      line_1_metric: 10000000,
      line_1_format: "currency",
      line_1_metric_color: "#012169",
      line_1_text: "goal",
      line_1_color: "#012169",
      line_1_size: "large",
      line_2_metric: 75,
      line_2_format: "percentage",
      line_2_metric_color: "#012169",
      line_2_text: "funded",
      line_2_color: "#4B5563",
      line_2_size: "small"
    },
    bar_height: "medium",
    bar_width: "large",
    bar_color: "#012169",
    animate_metrics: false,
    align_buttons: "left",
    buttons: [{
      button: {
        title: "Make a Gift",
        url: "#give",
        target: ""
      }
    }, {
      button: {
        title: "Learn More",
        url: "#learn-more",
        target: ""
      }
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const root = canvasElement.querySelector(".progress-bar");
    await expect(root).toBeTruthy();
    const bar = canvasElement.querySelector('[role="progressbar"]');
    await expect(bar).toBeTruthy();
  }
}`,...e.parameters?.docs?.source}}};export{e as Primary,b as __namedExportsOrder,y as default};
