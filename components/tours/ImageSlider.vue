<script setup lang="ts">
import { HugeiconsIcon } from '@hugeicons/vue';
import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { ref } from 'vue';
import { useMediaQuery } from '@vueuse/core';

const isMobile = useMediaQuery('(max-width: 520px)');

const props = defineProps<{
  images: {
    src: string;
    alt: string;
    ar: '4:3' | '3:4';
  }[];
  orientation: 'horizontal' | 'vertical';
}>();

const sliderIsPlaying = true;
const sliderInterval = ref<NodeJS.Timer | null>();
const msBetweenSlides = 4000;
const verticalSlideLengthInPx = 350;
const horizontalSlideLengthInPx = 200;
const verticalSliderOffset = 100;
const horizontalSliderOffset = 300;
const isImageLoaded = ref<boolean[]>([]);

function preloadImages() {
  for (let i = 0; i < props.images.length; i++) {
    const img = new Image();
    img.src = props.images[i].src;
    isImageLoaded.value.push(false);
    img.onload = () => {
      isImageLoaded.value[i] = true;
    };
  }
}

preloadImages();

function scrollNext() {
  const slider = document.getElementById('slider');
  if (slider) {
    if (props.orientation === 'horizontal') {
      let width = slider.scrollWidth - horizontalSlideLengthInPx;
      const scroll = (slider.scrollLeft += horizontalSlideLengthInPx);
      if (scroll > width - horizontalSliderOffset) {
        slider.scrollLeft = 0;
      }
    } else {
      let height = slider.scrollHeight - verticalSlideLengthInPx;
      const scroll = (slider.scrollTop += verticalSlideLengthInPx);
      if (scroll > height - verticalSliderOffset) {
        slider.scrollTop = 0;
      }
    }
    restartInterval();
  }
}

function scrollBack() {
  const slider = document.getElementById('slider');
  if (slider) {
    if (props.orientation === 'horizontal') {
      let width = slider.scrollWidth - horizontalSlideLengthInPx;
      const scroll = (slider.scrollLeft -= horizontalSlideLengthInPx);
      if (scroll <= -horizontalSlideLengthInPx) {
        slider.scrollLeft = width;
      }
    } else {
      let height = slider.scrollHeight - verticalSlideLengthInPx;
      const scroll = (slider.scrollTop -= verticalSlideLengthInPx);
      if (scroll < -verticalSliderOffset) {
        slider.scrollTop = height;
      }
    }
    restartInterval();
  }
}

function restartInterval() {
  if (sliderInterval.value) clearInterval(sliderInterval.value);
  autoplaySlider();
}

function autoplaySlider() {
  sliderInterval.value = setInterval(() => {
    if (window.matchMedia('(min-width: 1000px)').matches && sliderIsPlaying) {
      scrollNext();
    }
  }, msBetweenSlides);
}

onMounted(() => {
  autoplaySlider();
});

onUnmounted(() => {
  if (sliderInterval.value) {
    clearInterval(sliderInterval.value);
  }
});
</script>

<template>
  <div class="relative w-full">
    <ul
      class="laptop:rounded-lg flex snap-mandatory overflow-hidden scroll-smooth"
      :class="{
        'snap-x gap-x-6 overflow-x-auto': props.orientation === 'horizontal',
        'laptop:h-[90dvh] laptop:max-h-[725px] pointer-events-none snap-y flex-col gap-y-6 overflow-y-auto':
          props.orientation === 'vertical',
      }"
      id="slider"
    >
      <li
        v-for="(img, i) of images"
        :key="i"
        class="laptop:snap-start laptop:first:ml-0 laptop:last:mr-0 max-w-[75dvw] snap-center first:ml-6 last:mr-6"
        :class="{
          'h-[320px]': props.orientation === 'horizontal',
        }"
      >
        <div
          class="relative h-full w-full overflow-hidden rounded-lg ring-1 ring-inset ring-black/5 transition-all dark:ring-white/10"
          :class="{
            'aspect-[4/4]': img.ar === '4:3',
            'aspect-[3/4]': img.ar === '3:4',
          }"
        >
          <!-- TODO: Fix transition -->
          <NuxtImg
            :src="img.src"
            :alt="img.alt"
            format="webp"
            :lazy="true"
            class="absolute inset-0 h-full w-full object-cover object-center"
            v-if="isImageLoaded[i]"
          />
          <div
            class="laptop:rounded-none h-full w-full animate-pulse rounded-lg bg-gray-500 opacity-30"
            v-else
          />
        </div>
      </li>
    </ul>
    <div
      class="tablet:flex laptop:right-4 laptop:flex-col absolute top-4 right-10 flex-row gap-2 rounded-full bg-stone-100/40 p-1 ring-1 ring-inset ring-black/5 backdrop-blur-xl dark:bg-stone-800/40 dark:ring-white/10"
      v-if="!isMobile"
    >
      <button
        @click="scrollBack"
        class="grid size-6 cursor-pointer items-center justify-center rounded-full bg-gray-100/40 text-stone-900 transition-all hover:bg-stone-200 dark:bg-black/40 dark:text-stone-200 dark:hover:bg-black"
      >
        <HugeiconsIcon
          :icon="ArrowLeft01Icon"
          :stroke-width="1.5"
          class="laptop:rotate-90 size-5"
        />
      </button>
      <button
        @click="scrollNext"
        class="grid size-6 cursor-pointer items-center justify-center rounded-full bg-gray-100/40 text-stone-900 transition-all hover:bg-stone-200 dark:bg-black/40 dark:text-stone-200 dark:hover:bg-black"
      >
        <HugeiconsIcon
          :icon="ArrowRight01Icon"
          :stroke-width="1.5"
          class="laptop:rotate-90 size-5"
        />
      </button>
    </div>
  </div>
</template>
