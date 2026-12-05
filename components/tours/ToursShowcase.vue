<script setup lang="ts">
import { ref } from '#imports';
import { useMediaQuery } from '@vueuse/core';
import { tours } from 'assets/json/tours';
import { tourColorDict } from 'assets/json/tourColorDict';

const isMobile = useMediaQuery('(max-width: 600px)');
const isImageLoaded = ref<Boolean[]>([]);

function preloadImages() {
  for (let i = 0; i < tours.length; i++) {
    const img = new Image();
    img.src = tours[i].cover ?? '';
    isImageLoaded.value.push(false);
    img.onload = () => {
      isImageLoaded.value[i] = true;
    };
  }
}

preloadImages();
</script>

<template>
  <div
    class="grid gap-6 pb-0"
    :class="{
      'grid-cols-1': isMobile,
      'grid-cols-2': !isMobile,
    }"
  >
    <NuxtLink
      :to="`/tours/${tour.id}`"
      v-for="(tour, i) of tours"
      :key="tour"
      class="group relative grid h-80"
    >
      <div
        class="relative h-full overflow-hidden rounded-lg ring-1 ring-inset ring-black/5 dark:ring-white/10"
      >
        <Transition name="fade" :duration="400">
          <NuxtImg
            format="webp"
            :src="tour.cover ?? ''"
            :lazy="true"
            class="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 delay-50 ease-out group-hover:scale-[1.04]"
            v-if="isImageLoaded[i]"
          />
          <div
            class="laptop:rounded-none absolute inset-0 h-full w-full animate-pulse rounded-lg bg-gray-500 opacity-30"
            v-else
          />
        </Transition>
        <div
          class="bg-gradient-radial-to-t absolute right-0 bottom-0 left-0 h-32 w-auto overflow-hidden rounded-t-xs rounded-b-xs from-gray-900 p-1"
        >
          <p
            :class="`font-display absolute inset-x-1 bottom-1 flex items-center justify-between rounded-sm p-3.5 text-lg font-light tracking-normal ring-1 ring-inset ring-black/5 backdrop-blur-lg transition-all dark:ring-white/10 bg-${tourColorDict[tour.id]}-300 dark:bg-${tourColorDict[tour.id]}-700`"
          >
            {{ tour.title }}
          </p>
        </div>
      </div>
    </NuxtLink>
  </div>
</template>
