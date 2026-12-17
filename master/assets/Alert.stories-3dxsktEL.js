import{_ as o}from"./Alert-BoUK6o8c.js";import"./iframe-iK9NNCin.js";import"./preload-helper-CNn__nYE.js";import"./ButtonGroup-34-7nPEI.js";import"./Button-BbdjrYEa.js";const{expect:l}=__STORYBOOK_MODULE_TEST__,p={title:"Core Components/Alert",component:o,argTypes:{type:{control:"select",options:["info","emergency"]},buttonType:{control:"select",options:["dark","light"]},buttonSize:{control:"select",options:["small","medium","large"]}}},n={label:"Alert",primary:!0,heading:"Alert",paragraph:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",buttons:[{button:{size:"small",title:"button1",url:"https://www.colby.edu"}}],buttonType:"dark",buttonSize:"small"},e={name:"Info",args:{...n,type:"info"},play:async({canvas:a})=>{}},t={name:"Emergency",args:{...n,type:"emergency"},play:async({canvas:a})=>{}},u=["Primary","Secondary"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  // 👇 Rename this story
  name: "Info",
  args: {
    ...globalArgs,
    type: "info"
  },
  play: async ({
    canvas
  }) => {
    if (import.meta.env.MODE !== 'test') return;
    // The Alert component renders heading with a trailing colon: "Alert:"
    await expect(canvas.getByText("Alert:")).toBeInTheDocument();
    await expect(canvas.getByText("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.")).toBeInTheDocument();
    await expect(canvas.getByText("button1")).toBeInTheDocument();
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  // 👇 Rename this story
  name: "Emergency",
  args: {
    ...globalArgs,
    type: "emergency"
  },
  play: async ({
    canvas
  }) => {
    if (import.meta.env.MODE !== 'test') return;
    // The Alert component renders heading with a trailing colon: "Alert:"
    await expect(canvas.getByText("Alert:")).toBeInTheDocument();
    await expect(canvas.getByText("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.")).toBeInTheDocument();
  }
}`,...t.parameters?.docs?.source}}};export{e as Primary,t as Secondary,u as __namedExportsOrder,p as default};
