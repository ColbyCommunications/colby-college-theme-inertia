import m from"./PopOpenSection-C9uXG_-a.js";import"./iframe-iK9NNCin.js";import"./preload-helper-CNn__nYE.js";import"./Context-DYNaH11s.js";import"./TextGroup-BvNN2Vnt.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./noframework.waypoints-DVP5Ss7z.js";import"./index-I1jVCVBc.js";import"./ButtonGroup-34-7nPEI.js";import"./Button-BbdjrYEa.js";import"./Heading-C1rK8in_.js";import"./Paragraph-BwBU4Zt3.js";import"./Accordion-C8SQFJr4.js";import"./Icon-DpayzWcl.js";import"./ContextSection-DDB-MaMd.js";import"./Grid-DFUbjNGi.js";import"./MediaItem-B_2XAAm4.js";import"./CtaCard-BQkGuXNd.js";import"./BlockQuote-a0KEM1My.js";import"./MediaContextCard-DYBmnnus.js";import"./Embed-DiuxV6JJ.js";const{expect:t,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,g="https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",h=[{acf_fc_layout:"heading",heading:"Program Overview",level:"h2"},{acf_fc_layout:"paragraph",paragraph:"<p>Students engage with faculty mentors across interdisciplinary labs, studios, and fieldwork opportunities throughout the academic year.</p>"},{acf_fc_layout:"context_section",align:"left",size:"medium",subheading:"Quick Facts",heading:"Interdisciplinary Learning",paragraph:"<p>Combine foundational theory with hands-on research starting in your first semester.</p>"},{acf_fc_layout:"accordion",items:[{heading:"How do I apply?",paragraph:"<p>Submit your application through the student portal before the priority deadline.</p>"},{heading:"Are fellowships available?",paragraph:"<p>Yes, need-based and merit fellowships are awarded annually to qualifying students.</p>"}]},{acf_fc_layout:"grid",columns:2,items:[{image:g,heading:"Research Labs",paragraph:"<p>State-of-the-art facilities open to undergraduates.</p>"},{image:g,heading:"Global Study",paragraph:"<p>Partner programs across more than 40 countries.</p>"}]}],y={hero:!1,text_align:"left",component_align:"left",size:"medium",subheading:"Explore Further",heading:"Academic Opportunities",paragraph:"<p>Discover how our curriculum connects classroom theory with real-world impact across disciplines.</p>",button_text:"Learn More",drawer_side:"right",drawer_heading:"",drawer_items:h,items:[]},z={title:"Core Components/PopOpenSection",component:m,tags:["autodocs"],args:y},o={play:async({canvasElement:e})=>{const a=d(e),n=e.querySelector(".pop-open-section");await t(n).toBeTruthy();const r=a.getByRole("button",{name:"Learn More"});await t(r).toBeTruthy(),await t(r.getAttribute("aria-haspopup")).toBe("dialog"),await t(r.getAttribute("aria-expanded")).toBe("false"),await u.click(r),await t(r.getAttribute("aria-expanded")).toBe("true")}},s={args:{text_align:"center",component_align:"center",size:"large",button_text:"View Details"},play:async({canvasElement:e})=>{const a=e.querySelector(".md\\:col-span-8");await t(a.classList.contains("md:col-start-3")).toBe(!0);const n=e.querySelector(".mt-6.flex");await t(n.classList.contains("justify-center")).toBe(!0)}},i={args:{hero:!0,size:"large"},play:async({canvasElement:e})=>{const a=e.querySelector(".pop-open-section__inner");await t(a.classList.contains("my-24")).toBe(!0)}},c={args:{drawer_side:"left",drawer_heading:"Custom Drawer Title",button_text:"Open Left Drawer"},play:async({canvasElement:e})=>{const n=d(e).getByRole("button",{name:"Open Left Drawer"});await u.click(n),await t(n.getAttribute("aria-expanded")).toBe("true")}},p={args:{drawer_items:[],items:[{acf_fc_layout:"heading",heading:"<h3>Already Wrapped Heading</h3>",level:"h2"},{acf_fc_layout:"paragraph",paragraph:"<p>Rendered via the fallback <code>items</code> prop when <code>drawer_items</code> is empty.</p>"}]},play:async({canvasElement:e})=>{const a=e.querySelector(".pop-open-section");await t(a).toBeTruthy()}},l={args:{subheading:"",heading:"Minimal Section",paragraph:"",button_text:"Open",drawer_items:[],items:[]},play:async({canvasElement:e})=>{const n=d(e).getByRole("button",{name:"Open"});await t(n).toBeTruthy()}},I=["Default","CenteredLarge","HeroSpacing","LeftDrawerWithCustomHeading","RawHtmlHeadingAndFallbackItems","EmptyDrawer"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const section = canvasElement.querySelector(".pop-open-section");
    await expect(section).toBeTruthy();
    const trigger = canvas.getByRole("button", {
      name: "Learn More"
    });
    await expect(trigger).toBeTruthy();
    await expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
    await expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await userEvent.click(trigger);
    await expect(trigger.getAttribute("aria-expanded")).toBe("true");
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    text_align: "center",
    component_align: "center",
    size: "large",
    button_text: "View Details"
  },
  play: async ({
    canvasElement
  }) => {
    const container = canvasElement.querySelector(".md\\\\:col-span-8");
    await expect(container.classList.contains("md:col-start-3")).toBe(true);
    const buttonWrapper = canvasElement.querySelector(".mt-6.flex");
    await expect(buttonWrapper.classList.contains("justify-center")).toBe(true);
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    hero: true,
    size: "large"
  },
  play: async ({
    canvasElement
  }) => {
    const inner = canvasElement.querySelector(".pop-open-section__inner");
    await expect(inner.classList.contains("my-24")).toBe(true);
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    drawer_side: "left",
    drawer_heading: "Custom Drawer Title",
    button_text: "Open Left Drawer"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Open Left Drawer"
    });
    await userEvent.click(trigger);
    await expect(trigger.getAttribute("aria-expanded")).toBe("true");
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    drawer_items: [],
    items: [{
      acf_fc_layout: "heading",
      heading: "<h3>Already Wrapped Heading</h3>",
      level: "h2"
    }, {
      acf_fc_layout: "paragraph",
      paragraph: "<p>Rendered via the fallback <code>items</code> prop when <code>drawer_items</code> is empty.</p>"
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const section = canvasElement.querySelector(".pop-open-section");
    await expect(section).toBeTruthy();
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    subheading: "",
    heading: "Minimal Section",
    paragraph: "",
    button_text: "Open",
    drawer_items: [],
    items: []
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Open"
    });
    await expect(trigger).toBeTruthy();
  }
}`,...l.parameters?.docs?.source}}};export{s as CenteredLarge,o as Default,l as EmptyDrawer,i as HeroSpacing,c as LeftDrawerWithCustomHeading,p as RawHtmlHeadingAndFallbackItems,I as __namedExportsOrder,z as default};
