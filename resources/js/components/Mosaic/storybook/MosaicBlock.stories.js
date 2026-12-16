import Mosaic from "../Mosaic.vue";
import { expect } from "storybook/test";

export default {
  title: "Blocks/Mosaic",
  component: Mosaic,
  tags: ["!autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "WordPress ACF Block (`acf/mosaic`) — A staggered masonry-style mosaic gallery combining images, media context cards, call-to-action cards, and block quotes with configurable desktop/mobile columns and spacing.",
      },
    },
  },
  argTypes: {
    columns: {
      name: "Columns (Desktop)",
      control: { type: "inline-radio" },
      options: ["2", "3", "4"],
      table: {
        category: "Wordpress Fields" ,
        defaultValue: { summary: "3" },
      },
    },
    min_columns: {
      name: "Minimum Columns (Mobile)",
      control: { type: "inline-radio" },
      options: ["1", "2", "3"],
      table: {
        category: "Wordpress Fields" ,
        defaultValue: { summary: "1" },
      },
    },
    gap: {
      name: "Spacing",
      control: { type: "inline-radio" },
      options: ["small", "medium", "large"],
      table: {
        category: "Wordpress Fields" ,
        defaultValue: { summary: "medium" },
      },
    },
    items: {
        table: { disable: true }
    },
  },
  args: {
    columns: "3",
    min_columns: "1",
    gap: "medium",
    items: [
      {
        acf_fc_layout: "media_item",
        col_span_2: "2",
        col_span_3: "2",
        col_span_4: "2",
        image: {
          url: "https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",
          alt: "Main academic quad in spring",
          width: 1200,
          height: 800,
        },
        caption: "Spring commencement preparations on the main green.",
      },
      {
        acf_fc_layout: "cta_card",
        col_span_2: "1",
        col_span_3: "1",
        col_span_4: "1",
        heading: "Apply for Fall Admission",
        paragraph: "Discover financial aid resources, application deadlines, and upcoming open houses.",
        buttons: [{ button: {
          title: "Start Application",
          url: "#apply",
          target: "",
        }
        }],
      },
      {
        acf_fc_layout: "media_context_card",
        col_span_2: "1",
        col_span_3: "1",
        col_span_4: "1",
        image: {
          url: "https://www.colby.edu/wp-content/uploads/2024/12/20231017_gordoncenteraerial_0030-800x800.jpg",
          alt: "Student clubs fair outdoors",
          width: 800,
          height: 500,
        },
        eyebrow: "Campus Life",
        heading: "100+ Student Organizations",
        paragraph: "From outdoor adventure clubs to performing arts ensembles, find your community on campus.",
        cta: {
          title: "Browse Clubs",
          url: "#clubs",
          target: "",
        },
      },
      {
        acf_fc_layout: "block_quote",
        col_span_2: "1",
        col_span_3: "2",
        col_span_4: "2",
        quote:
          "Faculty mentorship here shaped my career path from my very first semester.",
        attribution: "Jordan Rivera '25",
        role: "Biology & Computer Science",
      },
    ],
  },
};

export const Primary = {
  name: "Mosaic",
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector(".mosaic__grid");
    const tiles = canvasElement.querySelectorAll(".mosaic__item");

    await expect(grid).toBeTruthy();
    await expect(tiles.length).toBe(4);
  },
};



