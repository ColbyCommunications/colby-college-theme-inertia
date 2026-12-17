import t from"./BlockQuote-a0KEM1My.js";import"./iframe-iK9NNCin.js";import"./preload-helper-CNn__nYE.js";const{expect:s}=__STORYBOOK_MODULE_TEST__,c={title:"Core Components/Block Quote",component:t},e={name:"Default",args:{quote:"The only thing we have to fear is fear itself"},play:async({canvas:a})=>{}},i=["Primary"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Default",
  args: {
    quote: "The only thing we have to fear is fear itself"
  },
  play: async ({
    canvas
  }) => {
    if (import.meta.env.MODE !== 'test') return;
    await expect(canvas.getByText("The only thing we have to fear is fear itself")).toBeInTheDocument();
  }
}`,...e.parameters?.docs?.source}}};export{e as Primary,i as __namedExportsOrder,c as default};
