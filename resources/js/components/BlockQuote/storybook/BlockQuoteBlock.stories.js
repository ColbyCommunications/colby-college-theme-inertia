import BlockQuote from "../BlockQuote.vue";

export default {
  title: "Blocks/Block Quote",
  component: BlockQuote,
  argTypes: {
    quote: {
      name: "Quote",
      control: "text",
      table: { category: "Wordpress Fields" },
    },
    author: {
      name: "Author",
      control: "text",
      table: { category: "Wordpress Fields" },
    },
    alignment: {
      name: "Alignment",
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
      options: ["large", "small"],
      table: {
        category: "Wordpress Fields",
        defaultValue: { summary: "large" },
      },
    },
  },
};

export const Primary = {
  name: "Block Quote",
  args: {
    quote: "The only thing we have to fear is fear itself",
    author: "Franklin D. Roosevelt",
    alignment: 'left',
    size: 'large',
  },
  tags: ["!autodocs"],
};
