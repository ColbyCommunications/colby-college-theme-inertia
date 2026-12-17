import Grid from "../Grid.vue";
import { expect } from "storybook/test";
import { sampleGridItems } from "./grid.stories";

export default {
  title: "Blocks/Grid",
  component: Grid,
  tags: ["!autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "WordPress ACF block (`acf/grid`) providing an even-row structural grid supporting up to 8 columns for media, CTA cards, block quotes, and media context cards.",
      },
    },
  },
  argTypes: {
    columns: {
      name: "Columns (Desktop)",
      control: { type: "select" },
      options: ["2", "3", "4", "5", "6", "7", "8"],
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: "4" },
      },
    },
    min_columns: {
      name: "Minimum Columns (Mobile)",
      control: { type: "inline-radio" },
      options: ["1", "2", "3", "4"],
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: "1" },
      },
    },
    gap: {
      name: "Spacing",
      control: { type: "inline-radio" },
      options: ["none", "small", "medium", "large"],
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: "medium" },
      },
    },
    row_style: {
      table: {
        disable: true
      },
    },
    items: {
      table: {
        disable: true,
      },
    },
  },
};

export const Primary = {
  name: "Grid",
  args: {
    columns: "4",
    min_columns: "1",
    gap: "medium",
    row_style: "stretch",
    items: sampleGridItems,
  },
  play: async ({ canvasElement }) => {
    const gridSection = canvasElement.querySelector(".grid-block");
    await expect(gridSection).toBeInTheDocument();
  },
};