<script setup lang="ts">
import { useRoute } from 'nuxt/app';
import { useColor } from '~/composables/useColor';
import { HugeiconsIcon } from '@hugeicons/vue';
import { CircleArrowRight02Icon } from '@hugeicons/core-free-icons';
import { useIsScrollY0 } from '~/composables/useIsScrollY0';
import { useScreenSizes } from '~/composables/useScreenSizes';
import { useIsInTour } from '~/composables/useIsInTour';
import { useBooking } from '~/composables/useBooking';

const routes = [
  { path: '/', name: 'Home' },
  { path: '/tours', name: 'Tours' },
];

const route = useRoute();
const { colorClass } = useColor();
const navBlurClass = computed(() =>
  colorClass.value.replace(/\bbg-([\w-]+)\b/g, 'bg-$1/99'),
);
const marker = ref<HTMLElement | null>(null);
const navbar = ref<HTMLElement | null>(null);
const selectedLink = ref<HTMLElement | null>(null);
const selectedLinkWidth = ref<number | null>(null);
const selectedLinkXPosition = ref<number | null>(null);
const { isScrollY0 } = useIsScrollY0();
const { isLargeMobile } = useScreenSizes();
const { isInTour } = useIsInTour();
const { bookingLabel, openBooking } = useBooking();
const isModalOpen = ref(false);

const widthWatcher = new ResizeObserver(() => {
  changeSelectedMarkerPosition();
});

function changeSelectedMarkerPosition() {
  if (selectedLink.value && marker.value) {
    selectedLinkWidth.value = selectedLink.value.clientWidth;
    selectedLinkXPosition.value = selectedLink.value.offsetLeft;
    marker.value.style.width = selectedLinkWidth.value
      ? selectedLinkWidth.value + 'px'
      : '0px';
    marker.value.style.left = selectedLinkXPosition.value
      ? selectedLinkXPosition.value + 'px'
      : '0px';
  }
}

function setupMarker() {
  selectedLink.value = document.getElementById(route.path);
  if (selectedLink.value === null && route.path.includes('tours')) {
    selectedLink.value = document.getElementById('/tours');
  }
  changeSelectedMarkerPosition();
  if (navbar.value) widthWatcher.observe(navbar.value);
  setTimeout(() => {
    changeSelectedMarkerPosition();
  }, 150);
}

onMounted(async () => {
  setupMarker();
  !FH.autoLightframe({});
});

onUnmounted(() => {
  if (navbar.value) widthWatcher.unobserve(navbar.value);
});

watch(
  () => route.fullPath,
  async () => {
    await nextTick();
    selectedLink.value = document.getElementById(route.path);
    if (selectedLink.value === null && route.path.includes('tours')) {
      selectedLink.value = document.getElementById('/tours');
    } else if (selectedLink.value === null && marker.value) {
      marker.value.style.width = '0px';
    }
    changeSelectedMarkerPosition();
  },
);
</script>

<template>
  <div
    class="fixed z-50 -mt-25 -ml-12.5 h-50 w-[calc(100%+100px)] blur-md transition-all duration-150 ease-in-out"
    :class="!isScrollY0 && navBlurClass"
  />
  <div class="fixed z-50 w-full" ref="navbar">
    <div
      class="laptop:grid laptop:grid-cols-3 relative m-auto flex h-20 max-w-5xl items-center justify-between px-6 py-4"
    >
      <div class="flex gap-8">
        <NuxtLink to="/">
          <img
            src="../assets/logos/logo.png"
            alt="Boutique Tours Mexico Logo"
            class="tablet:h-12 h-10 brightness-[.20] transition-all dark:brightness-100"
            :class="{
              'dark:opacity-[.80] dark:brightness-[20]':
                isInTour && !isModalOpen,
            }"
          />
        </NuxtLink>
      </div>

      <nav class="laptop:gap-8 flex justify-center gap-4" id="menu">
        <div
          class="tablet:bottom-6 absolute bottom-5 h-px rounded-[35px] transition-all"
          :class="{
            'bg-sky-400/85 dark:bg-sky-600/85': !isInTour,
            'bg-stone-950/85 dark:bg-stone-100/85': isInTour,
          }"
          ref="marker"
        />
        <ul class="flex gap-6">
          <li
            v-for="route in routes"
            :key="route.path"
            :id="route.path"
            class="font-display pt-1 pb-1 tracking-tighter text-stone-950 uppercase dark:text-stone-100"
          >
            <NuxtLink :to="route.path" class="relative font-normal">
              {{ route.name }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center justify-end gap-4" v-if="!isLargeMobile">
        <button
          @click="openBooking"
          class="group font-display tablet:pr-2 flex cursor-pointer items-center justify-center rounded-full bg-sky-200 p-2 pl-4 text-base font-normal tracking-tighter whitespace-nowrap uppercase ring-1 ring-black/5 transition-all delay-50 duration-200 ease-in-out ring-inset dark:bg-sky-600 dark:ring-white/10"
        >
          {{ bookingLabel }}
          <HugeiconsIcon
            :icon="CircleArrowRight02Icon"
            :stroke-width="1.5"
            class="ml-2.5 size-6 transition-transform delay-50 duration-200 ease-out group-hover:-rotate-45"
          />
        </button>
      </div>
    </div>
  </div>
</template>
