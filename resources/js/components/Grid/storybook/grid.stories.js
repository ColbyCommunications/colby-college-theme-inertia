import Grid from "../Grid.vue";
import { expect } from "storybook/test";

const DEFAULT_IMAGE =
  "https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg";

export const sampleGridItems = [
  {
    acf_fc_layout: "media_item",
    col_span_4: "2",
    media: {
      url: DEFAULT_IMAGE,
      alt: "Aerial view of the Gordon Center for Creative and Performing Arts",
    },
    image: {
      url: DEFAULT_IMAGE,
      alt: "Aerial view of the Gordon Center for Creative and Performing Arts",
    },
    caption: "Gordon Center for Creative and Performing Arts",
  },
  {
    acf_fc_layout: "cta_card",
    col_span_4: "1",
    heading: "Visit Campus",
    paragraph:
      "Explore our facilities, meet faculty, and experience campus life firsthand.",
    buttons: [
      {
        button: {
          title: "Schedule a Visit",
          url: "#visit",
          target: "",
        },
      },
    ],
  },
  {
    acf_fc_layout: "block_quote",
    col_span_4: "1",
    quote:
      "A vibrant community where interdisciplinary inquiry meets creative expression.",
    author: "Colby College",
  },
  {
    acf_fc_layout: "media_context_card",
    col_span_4: "2",
    heading: "Interdisciplinary Research",
    paragraph:
      "Students collaborate across departments on real-world challenges from day one.",
    image: {
      url: DEFAULT_IMAGE,
      alt: "Campus aerial landscape",
    },
    cta: {
      title: "Learn More",
      url: "#research",
      target: "",
    },
  },
  {
    acf_fc_layout: "media_item",
    col_span_4: "2",
    image: {
      url: DEFAULT_IMAGE,
      alt: "Scenic aerial view of campus buildings",
    },
  },
];

export default {
  title: "Core Components/Grid",
  component: Grid,
  tags: ["autodocs"],
  argTypes: {
    columns: {
      control: { type: "select" },
      options: ["2", "3", "4", "5", "6", "7", "8"],
      description: "Maximum number of columns at desktop (lg) breakpoint.",
    },
    min_columns: {
      control: { type: "inline-radio" },
      options: ["1", "2", "3", "4"],
      description: "Minimum number of columns at mobile (base) breakpoint.",
    },
    gap: {
      control: { type: "inline-radio" },
      options: ["none", "small", "medium", "large"],
      description: "Spacing between grid items.",
    },
    row_style: {
      control: { type: "select" },
      options: ["stretch", "square", "landscape", "portrait"],
      description:
        "Row height behavior. Aspect ratios apply to 1-column items only.",
    },
    items: {
      control: { type: "object" },
      description: "Flexible content items rendered inside the grid.",
    },
  },
};

export const Default = {
  args: {
    columns: "4",
    min_columns: "1",
    gap: "medium",
    row_style: "stretch",
    items: sampleGridItems,
  },
  play: async ({ canvasElement }) => {
    const inner = canvasElement.querySelector(".grid-block__inner");
    const items = canvasElement.querySelectorAll(".grid-block__item");

    await expect(inner).toBeInTheDocument();
    await expect(inner.classList.contains("lg:grid-cols-4")).toBe(true);
    await expect(inner.classList.contains("grid-cols-1")).toBe(true);
    await expect(inner.classList.contains("gap-4")).toBe(true);
    await expect(items.length).toBe(sampleGridItems.length);
    await expect(items[0].classList.contains("lg:col-span-2")).toBe(true);
  },
};

export const EightColumnDense = {
  args: {
    columns: "8",
    min_columns: "2",
    gap: "small",
    row_style: "stretch",
    items: Array.from({ length: 8 }, (_, index) => ({
      acf_fc_layout: "media_item",
      col_span_8: index === 0 ? "2" : "1",
      image: {
        url: DEFAULT_IMAGE,
        alt: `Grid gallery item ${index + 1}`,
      },
    })),
  },
  play: async ({ canvasElement }) => {
    const inner = canvasElement.querySelector(".grid-block__inner");
    const items = canvasElement.querySelectorAll(".grid-block__item");

    await expect(inner.classList.contains("lg:grid-cols-8")).toBe(true);
    await expect(inner.classList.contains("grid-cols-2")).toBe(true);
    await expect(inner.classList.contains("gap-3")).toBe(true);
    await expect(items.length).toBe(8);
    await expect(items[0].classList.contains("lg:col-span-2")).toBe(true);
  },
};

export const UniformSquareAspect = {
  args: {
    columns: "4",
    min_columns: "1",
    gap: "large",
    row_style: "square",
    items: [
      {
        acf_fc_layout: "media_item",
        col_span_4: "1",
        image: { url: DEFAULT_IMAGE, alt: "Single column square item" },
      },
      {
        acf_fc_layout: "media_item",
        col_span_4: "2",
        image: { url: DEFAULT_IMAGE, alt: "Two column stretched item" },
      },
      {
        acf_fc_layout: "cta_card",
        col_span_4: "1",
        heading: "Explore",
        paragraph: "Uniform 1:1 ratio applies to single-column cells.",
        buttons: [{ button: { title: "View All", url: "#view", target: "" } }],
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const inner = canvasElement.querySelector(".grid-block__inner");
    const items = canvasElement.querySelectorAll(".grid-block__item");

    await expect(inner.classList.contains("sm:gap-8")).toBe(true);
    await expect(items[0].classList.contains("aspect-square")).toBe(true);
    await expect(items[1].classList.contains("aspect-square")).toBe(false);
    await expect(items[2].classList.contains("aspect-square")).toBe(true);
  },
};

export const LandscapeNoGap = {
  args: {
    columns: "3",
    min_columns: "1",
    gap: "none",
    row_style: "landscape",
    items: [
      {
        acf_fc_layout: "media_item",
        col_span_3: "1",
        image: { url: DEFAULT_IMAGE, alt: "Landscape item 1" },
      },
      {
        acf_fc_layout: "media_item",
        col_span_3: "1",
        image: { url: DEFAULT_IMAGE, alt: "Landscape item 2" },
      },
      {
        acf_fc_layout: "media_item",
        col_span_3: "1",
        image: { url: DEFAULT_IMAGE, alt: "Landscape item 3" },
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const inner = canvasElement.querySelector(".grid-block__inner");
    const items = canvasElement.querySelectorAll(".grid-block__item");

    await expect(inner.classList.contains("gap-0")).toBe(true);
    await expect(items[0].classList.contains("aspect-[4/3]")).toBe(true);
  },
};

export const SpanClampingAndFallback = {
  args: {
    columns: "3",
    min_columns: "2",
    gap: "medium",
    row_style: "portrait",
    items: [
      {
        acf_fc_layout: "unknown_layout",
        col_span_3: "5",
        image: { url: DEFAULT_IMAGE, alt: "Fallback media item" },
      },
      {
        acf_fc_layout: "media_item",
        col_span_3: "1",
        image: { url: DEFAULT_IMAGE, alt: "Portrait item" },
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll(".grid-block__item");

    // col_span_3="5" should clamp to max columns (3) on lg and base (2) on mobile
    await expect(items[0].classList.contains("lg:col-span-3")).toBe(true);
    await expect(items[0].classList.contains("col-span-2")).toBe(true);
    await expect(items[1].classList.contains("aspect-[3/4]")).toBe(true);
  },
};

export const EmptyState = {
  args: {
    columns: "4",
    min_columns: "1",
    gap: "medium",
    row_style: "stretch",
    items: [],
  },
  play: async ({ canvasElement }) => {
    const section = canvasElement.querySelector(".grid-block");
    const inner = canvasElement.querySelector(".grid-block__inner");

    await expect(section).toBeInTheDocument();
    await expect(inner).not.toBeInTheDocument();
  },
};