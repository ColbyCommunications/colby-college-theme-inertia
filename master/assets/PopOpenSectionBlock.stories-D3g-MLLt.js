import s from"./PopOpenSection-C9uXG_-a.js";import"./iframe-iK9NNCin.js";import"./preload-helper-CNn__nYE.js";import"./Context-DYNaH11s.js";import"./TextGroup-BvNN2Vnt.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./noframework.waypoints-DVP5Ss7z.js";import"./index-I1jVCVBc.js";import"./ButtonGroup-34-7nPEI.js";import"./Button-BbdjrYEa.js";import"./Heading-C1rK8in_.js";import"./Paragraph-BwBU4Zt3.js";import"./Accordion-C8SQFJr4.js";import"./Icon-DpayzWcl.js";import"./ContextSection-DDB-MaMd.js";import"./Grid-DFUbjNGi.js";import"./MediaItem-B_2XAAm4.js";import"./CtaCard-BQkGuXNd.js";import"./BlockQuote-a0KEM1My.js";import"./MediaContextCard-DYBmnnus.js";import"./Embed-DiuxV6JJ.js";const{expect:t,within:p}=__STORYBOOK_MODULE_TEST__,r="https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",P={title:"Blocks/PopOpenSection",component:s,tags:["!autodocs"],parameters:{docs:{description:{component:"WordPress ACF block (`acf/pop-open-section`). Displays introductory context with a button that opens a side drawer containing flexible content blocks."}}},argTypes:{text_align:{name:"Text Alignment",control:{type:"inline-radio"},options:["left","center"],table:{category:"Wordpress Fields",defaultValue:{summary:"left"}}},component_align:{name:"Component Alignment",control:{type:"inline-radio"},options:["left","center"],table:{category:"Wordpress Fields",defaultValue:{summary:"left"}}},size:{name:"Size",control:{type:"inline-radio"},options:["medium","large"],table:{category:"Wordpress Fields",defaultValue:{summary:"medium"}}},subheading:{name:"Superheading",control:{type:"text"},table:{category:"Wordpress Fields",defaultValue:{summary:'""'}}},heading:{name:"Heading",control:{type:"text"},table:{category:"Wordpress Fields",defaultValue:{summary:'""'}}},paragraph:{name:"Paragraph",control:{type:"text"},table:{category:"Wordpress Fields",defaultValue:{summary:'""'}}},button_text:{name:"Button Text",control:{type:"text"},table:{category:"Wordpress Fields",defaultValue:{summary:"Learn More"}}},drawer_side:{name:"Drawer Side",control:{type:"inline-radio"},options:["left","right"],table:{category:"Wordpress Fields",defaultValue:{summary:"right"}}},drawer_heading:{name:"Drawer Header",control:{type:"text"},table:{category:"Wordpress Fields",defaultValue:{summary:'""'}}},drawer_items:{table:{disable:!0}},items:{table:{disable:!0}},hero:{table:{disable:!0}}}},e={name:"PopOpenSection",args:{hero:!1,text_align:"left",component_align:"left",size:"medium",subheading:"Explore Further",heading:"Academic Opportunities",paragraph:"<p>Discover how our curriculum connects classroom theory with real-world impact across disciplines.</p>",button_text:"Learn More",drawer_side:"right",drawer_heading:"",drawer_items:[{acf_fc_layout:"heading",heading:"Program Overview",level:"h2"},{acf_fc_layout:"paragraph",paragraph:"<p>Students engage with faculty mentors across interdisciplinary labs, studios, and fieldwork opportunities throughout the academic year.</p>"},{acf_fc_layout:"context_section",align:"left",size:"medium",subheading:"Quick Facts",heading:"Interdisciplinary Learning",paragraph:"<p>Combine foundational theory with hands-on research starting in your first semester.</p>"},{acf_fc_layout:"accordion",items:[{heading:"How do I apply?",paragraph:"<p>Submit your application through the student portal before the priority deadline.</p>"},{heading:"Are fellowships available?",paragraph:"<p>Yes, need-based and merit fellowships are awarded annually to qualifying students.</p>"}]},{acf_fc_layout:"grid",columns:2,items:[{image:r,heading:"Research Labs",paragraph:"<p>State-of-the-art facilities open to undergraduates.</p>"},{image:r,heading:"Global Study",paragraph:"<p>Partner programs across more than 40 countries.</p>"}]}]},play:async({canvasElement:a})=>{const n=p(a),o=a.querySelector(".pop-open-section");await t(o).toBeTruthy();const i=n.getByRole("button",{name:"Learn More"});await t(i).toBeTruthy()}},B=["Primary"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "PopOpenSection",
  args: {
    hero: false,
    text_align: "left",
    component_align: "left",
    size: "medium",
    subheading: "Explore Further",
    heading: "Academic Opportunities",
    paragraph: "<p>Discover how our curriculum connects classroom theory with real-world impact across disciplines.</p>",
    button_text: "Learn More",
    drawer_side: "right",
    drawer_heading: "",
    drawer_items: [{
      acf_fc_layout: "heading",
      heading: "Program Overview",
      level: "h2"
    }, {
      acf_fc_layout: "paragraph",
      paragraph: "<p>Students engage with faculty mentors across interdisciplinary labs, studios, and fieldwork opportunities throughout the academic year.</p>"
    }, {
      acf_fc_layout: "context_section",
      align: "left",
      size: "medium",
      subheading: "Quick Facts",
      heading: "Interdisciplinary Learning",
      paragraph: "<p>Combine foundational theory with hands-on research starting in your first semester.</p>"
    }, {
      acf_fc_layout: "accordion",
      items: [{
        heading: "How do I apply?",
        paragraph: "<p>Submit your application through the student portal before the priority deadline.</p>"
      }, {
        heading: "Are fellowships available?",
        paragraph: "<p>Yes, need-based and merit fellowships are awarded annually to qualifying students.</p>"
      }]
    }, {
      acf_fc_layout: "grid",
      columns: 2,
      items: [{
        image: DEFAULT_IMAGE,
        heading: "Research Labs",
        paragraph: "<p>State-of-the-art facilities open to undergraduates.</p>"
      }, {
        image: DEFAULT_IMAGE,
        heading: "Global Study",
        paragraph: "<p>Partner programs across more than 40 countries.</p>"
      }]
    }]
  },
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
  }
}`,...e.parameters?.docs?.source}}};export{e as Primary,B as __namedExportsOrder,P as default};
