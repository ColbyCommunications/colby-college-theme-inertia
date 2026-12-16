import PopOpenSection from "../PopOpenSection.vue";
import { expect, userEvent, within } from "storybook/test";

const DEFAULT_IMAGE =
  "https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg";

const sharedDrawerItems = [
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
        paragraph: "<p>State-of-the-art facilities open to undergraduates.</p>",
      },
      {
        image: DEFAULT_IMAGE,
        heading: "Global Study",
        paragraph: "<p>Partner programs across more than 40 countries.</p>",
      },
    ],
  },
];

const defaultArgs = {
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
  drawer_items: sharedDrawerItems,
  items: [],
};

export default {
  title: "Core Components/PopOpenSection",
  component: PopOpenSection,
  tags: ["autodocs"],
  args: defaultArgs,
};

export const Default = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const section = canvasElement.querySelector(".pop-open-section");
    await expect(section).toBeTruthy();

    const trigger = canvas.getByRole("button", { name: "Learn More" });
    await expect(trigger).toBeTruthy();
    await expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
    await expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await userEvent.click(trigger);
    await expect(trigger.getAttribute("aria-expanded")).toBe("true");
  },
};

export const CenteredLarge = {
  args: {
    text_align: "center",
    component_align: "center",
    size: "large",
    button_text: "View Details",
  },
  play: async ({ canvasElement }) => {
    const container = canvasElement.querySelector(".md\\:col-span-8");
    await expect(container.classList.contains("md:col-start-3")).toBe(true);

    const buttonWrapper = canvasElement.querySelector(".mt-6.flex");
    await expect(buttonWrapper.classList.contains("justify-center")).toBe(true);
  },
};

export const HeroSpacing = {
  args: {
    hero: true,
    size: "large",
  },
  play: async ({ canvasElement }) => {
    const inner = canvasElement.querySelector(".pop-open-section__inner");
    await expect(inner.classList.contains("my-24")).toBe(true);
  },
};

export const LeftDrawerWithCustomHeading = {
  args: {
    drawer_side: "left",
    drawer_heading: "Custom Drawer Title",
    button_text: "Open Left Drawer",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Open Left Drawer" });
    await userEvent.click(trigger);
    await expect(trigger.getAttribute("aria-expanded")).toBe("true");
  },
};

export const RawHtmlHeadingAndFallbackItems = {
  args: {
    drawer_items: [],
    items: [
      {
        acf_fc_layout: "heading",
        heading: "<h3>Already Wrapped Heading</h3>",
        level: "h2",
      },
      {
        acf_fc_layout: "paragraph",
        paragraph:
          "<p>Rendered via the fallback <code>items</code> prop when <code>drawer_items</code> is empty.</p>",
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const section = canvasElement.querySelector(".pop-open-section");
    await expect(section).toBeTruthy();
  },
};

export const EmptyDrawer = {
  args: {
    subheading: "",
    heading: "Minimal Section",
    paragraph: "",
    button_text: "Open",
    drawer_items: [],
    items: [],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Open" });
    await expect(trigger).toBeTruthy();
  },
};