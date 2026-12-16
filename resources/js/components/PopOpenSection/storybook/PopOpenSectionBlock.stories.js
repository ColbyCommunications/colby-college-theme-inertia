import PopOpenSection from "../PopOpenSection.vue";
import { expect, within } from "storybook/test";

const DEFAULT_IMAGE =
  "https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg";

export default {
  title: "Blocks/PopOpenSection",
  component: PopOpenSection,
  tags: ["!autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "WordPress ACF block (`acf/pop-open-section`). Displays introductory context with a button that opens a side drawer containing flexible content blocks.",
      },
    },
  },
  argTypes: {
    text_align: {
      name: "Text Alignment",
      control: { type: "inline-radio" },
      options: ["left", "center"],
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: "left" },
      },
    },
    component_align: {
      name: "Component Alignment",
      control: { type: "inline-radio" },
      options: ["left", "center"],
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: "left" },
      },
    },
    size: {
      name: "Size",
      control: { type: "inline-radio" },
      options: ["medium", "large"],
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: "medium" },
      },
    },
    subheading: {
      name: "Superheading",
      control: { type: "text" },
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: '""' },
      },
    },
    heading: {
      name: "Heading",
      control: { type: "text" },
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: '""' },
      },
    },
    paragraph: {
      name: "Paragraph",
      control: { type: "text" },
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: '""' },
      },
    },
    button_text: {
      name: "Button Text",
      control: { type: "text" },
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: "Learn More" },
      },
    },
    drawer_side: {
      name: "Drawer Side",
      control: { type: "inline-radio" },
      options: ["left", "right"],
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: "right" },
      },
    },
    drawer_heading: {
      name: "Drawer Header",
      control: { type: "text" },
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: '""' },
      },
    },
    drawer_items: {
      table: { disable: true },
    },
    items: {
      table: { disable: true },
    },
    hero: {
      table: { disable: true },
    },
  },
};

export const Primary = {
  name: "PopOpenSection",
  args: {
    hero: false,
    text_align: "left",
    component_align: "left",
    size: "medium",
    subheading: "Explore Further",
    heading: "Academic Opportunities",
    paragraph:
      "<p>Discover how our curriculum connects classroom theory with real-world impact across disciplines.</p>",
    button_text: "Learn More",
    drawer_side: "right",
    drawer_heading: "",
    drawer_items: [
      {
        acf_fc_layout: "heading",
        heading: "Program Overview",
        level: "h2",
      },
      {
        acf_fc_layout: "paragraph",
        paragraph:
          "<p>Students engage with faculty mentors across interdisciplinary labs, studios, and fieldwork opportunities throughout the academic year.</p>",
      },
      {
        acf_fc_layout: "context_section",
        align: "left",
        size: "medium",
        subheading: "Quick Facts",
        heading: "Interdisciplinary Learning",
        paragraph:
          "<p>Combine foundational theory with hands-on research starting in your first semester.</p>",
      },
      {
        acf_fc_layout: "accordion",
        items: [
          {
            heading: "How do I apply?",
            paragraph:
              "<p>Submit your application through the student portal before the priority deadline.</p>",
          },
          {
            heading: "Are fellowships available?",
            paragraph:
              "<p>Yes, need-based and merit fellowships are awarded annually to qualifying students.</p>",
          },
        ],
      },
      {
        acf_fc_layout: "grid",
        columns: 2,
        items: [
          {
            image: DEFAULT_IMAGE,
            heading: "Research Labs",
            paragraph:
              "<p>State-of-the-art facilities open to undergraduates.</p>",
          },
          {
            image: DEFAULT_IMAGE,
            heading: "Global Study",
            paragraph: "<p>Partner programs across more than 40 countries.</p>",
          },
        ],
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const section = canvasElement.querySelector(".pop-open-section");
    await expect(section).toBeTruthy();

    const trigger = canvas.getByRole("button", { name: "Learn More" });
    await expect(trigger).toBeTruthy();
  },
};