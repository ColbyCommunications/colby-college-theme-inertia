<template>
  <div
    class="section-block full-bleed relative w-full overflow-x-clip"
    :class="paddingXClass"
    :style="rootStyle"
  >
    <div
      class="section-block__inner mx-auto grid w-full grid-cols-1 gap-8 md:gap-10"
      :class="[
        paddingYClass,
        padding_x !== 'none' ? 'max-w-screen-2xl' : '',
        hasBorder ? 'border-t border-solid' : '',
        gridColsClass,
      ]"
      :style="borderStyle"
    >
      <div
        v-for="(colItems, colIndex) in activeColumns"
        :key="colIndex"
        class="section-block__col flex min-w-0 flex-col gap-8"
      >
        <div
          v-for="(item, itemIndex) in colItems"
          :key="itemIndex"
          class="section-block__item w-full min-w-0 [&_.md\:grid-cols-12]:!block [&_.md\:grid-cols-12]:!px-0"
        >
          <component
            :is="componentMap[item.acf_fc_layout]"
            v-if="componentMap[item.acf_fc_layout]"
            v-bind="getBlockProps(item)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import Paragraph from "../Paragraph/Paragraph.vue";
import ContextSection from "../ContextSection/ContextSection.vue";
import Grid from "../Grid/Grid.vue";
import Mosaic from "../Mosaic/Mosaic.vue";
import Embed from "../Embed/Embed.vue";

const props = defineProps({
  columns: { type: [Number, String], default: 1 },
  background_color: { type: String, default: "" },
  border: { type: [Boolean, Number, String], default: false },
  border_color: { type: String, default: "" },
  padding_y: { type: String, default: "medium" },
  padding_x: { type: String, default: "none" },
  column_a: { type: Array, default: () => [] },
  column_b: { type: Array, default: () => [] },
  column_c: { type: Array, default: () => [] },
});

const componentMap = {
  paragraph: Paragraph,
  context_section: ContextSection,
  grid: Grid,
  mosaic: Mosaic,
  embed: Embed,
};

const isTruthy = (val) =>
  val === true || val === 1 || val === "1" || val === "true";

const hasBorder = computed(() => isTruthy(props.border));

const columnCount = computed(() => {
  const n = Number(props.columns);
  return n >= 1 && n <= 3 ? n : 1;
});

const activeColumns = computed(() => {
  const cols = [props.column_a || []];
  if (columnCount.value >= 2) cols.push(props.column_b || []);
  if (columnCount.value >= 3) cols.push(props.column_c || []);
  return cols;
});

const gridColsClass = computed(() => {
  switch (columnCount.value) {
    case 3:
      return "md:grid-cols-3";
    case 2:
      return "md:grid-cols-2";
    default:
      return "md:grid-cols-1";
  }
});

const paddingYClass = computed(() => {
  switch (props.padding_y) {
    case "none":
      return "py-0";
    case "narrow":
      return "py-4 md:py-6";
    case "large":
      return "py-12 md:py-20";
    case "xlarge":
      return "py-16 md:py-28";
    case "medium":
    default:
      return "py-8 md:py-12";
  }
});

const paddingXClass = computed(() => {
  switch (props.padding_x) {
    case "narrow":
      return "px-[10px]";
    case "medium":
      return "px-5 md:px-12";
    case "large":
      return "px-5 md:px-24";
    case "xlarge":
      return "px-5 md:px-36";
    case "none":
    default:
      return "px-0";
  }
});

const rootStyle = computed(() =>
  props.background_color ? { backgroundColor: props.background_color } : {},
);

const borderStyle = computed(() =>
  hasBorder.value && props.border_color
    ? { borderTopColor: props.border_color }
    : {},
);

function getBlockProps(item) {
  const { acf_fc_layout, ...rest } = item;
  return rest;
}
</script>
