<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

type Rectangle = [left: number, top: number, width: number, height: number]
type Marker = [...Rectangle, arrow?: 'down' | 'right']

const props = defineProps<{
  src: string
  alt: string
  caption: string
  size: [width: number, height: number]
  crop: Rectangle
  marks?: Marker[]
}>()

const frame = computed(() => {
  const [left, top, width, height] = props.crop
  const [imageWidth, imageHeight] = props.size
  return {
    viewport: { maxInlineSize: width + 'px', aspectRatio: width + ' / ' + height },
    image: {
      left: -100 * left / width + '%',
      top: -100 * top / height + '%',
      width: 100 * imageWidth / width + '%',
    },
    markers: (props.marks ?? []).map(([x, y, w, h, arrow]) => ({
      arrow,
      style: {
        left: 100 * (x - left) / width + '%',
        top: 100 * (y - top) / height + '%',
        width: 100 * w / width + '%',
        height: 100 * h / height + '%',
      },
    })),
  }
})
</script>

<template>
  <figure class="guide-shot">
    <div class="guide-shot__viewport" :style="frame.viewport">
      <img class="guide-shot__image" :src="withBase(src)" :alt="alt" :style="frame.image" loading="lazy" decoding="async">
      <span v-for="(mark, index) in frame.markers" :key="index" class="guide-shot__mark"
        :data-arrow="mark.arrow" :style="mark.style" aria-hidden="true"></span>
    </div>
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.guide-shot {
  margin: 1.25rem 0;
}

.guide-shot__viewport {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 8px;
  outline: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  --guide-mark: #d51e3b;
}

.guide-shot__image {
  position: absolute;
  max-width: none;
  height: auto;
}

.guide-shot__mark {
  position: absolute;
  box-sizing: border-box;
  border: 2px solid var(--guide-mark);
  border-radius: 4px;
  box-shadow: 0 0 0 1px #fff, inset 0 0 0 1px #ffffffc7;
  pointer-events: none;
}

.guide-shot__mark[data-arrow]::before {
  content: '';
  position: absolute;
  width: 19px;
  height: 13px;
  background: var(--guide-mark);
  clip-path: polygon(0 35%, 60% 35%, 60% 0, 100% 50%, 60% 100%, 60% 65%, 0 65%);
}

.guide-shot__mark[data-arrow='right']::before {
  right: 100%;
  top: calc(50% - 6.5px);
}

.guide-shot__mark[data-arrow='down']::before {
  bottom: 100%;
  left: calc(50% - 9.5px);
  rotate: 90deg;
}

.guide-shot figcaption {
  margin-top: 0.45rem;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  line-height: 1.5;
}
</style>
