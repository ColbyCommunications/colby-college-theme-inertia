import ProgressBar from "../ProgressBar.vue";
import { expect } from "storybook/test";

const sharedButtons = [
  {
    button: {
      title: "Make a Gift",
      url: "#give",
      target: "",
    },
  },
  {
    button: {
      title: "Learn More",
      url: "#learn-more",
      target: "",
    },
  },
];

const sharedParallelLeft = {
  line_1_metric: 7500000,
  line_1_format: "currency",
  line_1_metric_color: "#012169",
  line_1_text: "raised to date",
  line_1_color: "#012169",
  line_1_size: "large",
  line_2_metric: 1420,
  line_2_format: "number",
  line_2_metric_color: "#012169",
  line_2_text: "total donors",
  line_2_color: "#4B5563",
  line_2_size: "small",
};

const sharedParallelRight = {
  line_1_metric: 10000000,
  line_1_format: "currency",
  line_1_metric_color: "#012169",
  line_1_text: "goal",
  line_1_color: "#012169",
  line_1_size: "large",
  line_2_metric: 75,
  line_2_format: "percentage",
  line_2_metric_color: "#012169",
  line_2_text: "funded",
  line_2_color: "#4B5563",
  line_2_size: "small",
};

const defaultArgs = {
  size: "medium",
  heading: "Campaign Progress",
  paragraph:
    "Every contribution moves us closer to expanding student scholarships and research opportunities.",
  text_align: "left",
  value: 75,
  parallel_position: 1,
  parallel_left: sharedParallelLeft,
  parallel_right: sharedParallelRight,
  bar_height: "medium",
  bar_width: "large",
  bar_color: "#012169",
  animate_metrics: false,
  align_buttons: 0,
  buttons: sharedButtons,
};

export default {
  title: "Core Components/ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  args: defaultArgs,
};

export const Default = {
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector(".progress-bar");
    await expect(root).toBeTruthy();

    const bar = canvasElement.querySelector('[role="progressbar"]');
    await expect(bar).toBeTruthy();
    await expect(bar.getAttribute("aria-valuenow")).toBe("75");
    await expect(bar.getAttribute("aria-valuemin")).toBe("0");
    await expect(bar.getAttribute("aria-valuemax")).toBe("100");
    await expect(bar.getAttribute("aria-labelledby")).toBeTruthy();
  },
};

export const BottomMetricsRightButtons = {
  args: {
    parallel_position: 0,
    align_buttons: 1,
    text_align: "center",
    size: "large",
  },
  play: async ({ canvasElement }) => {
    const buttonsWrapper = canvasElement.querySelector(".progress-bar__buttons");
    await expect(buttonsWrapper).toBeTruthy();
    await expect(buttonsWrapper.classList.contains("justify-end")).toBe(true);
  },
};

export const CustomDimensionsAndColor = {
  args: {
    bar_height: "xl",
    bar_width: "medium",
    bar_color: "#006644",
    value: 62.5,
  },
  play: async ({ canvasElement }) => {
    const container = canvasElement.querySelector(".progress-bar__container");
    await expect(container.classList.contains("max-w-2xl")).toBe(true);

    const bar = canvasElement.querySelector('[role="progressbar"]');
    await expect(bar.classList.contains("h-10")).toBe(true);
    await expect(bar.getAttribute("aria-valuenow")).toBe("63");
  },
};
