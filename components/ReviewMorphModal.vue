<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue';
import { HugeiconsIcon } from '@hugeicons/vue';
import {
  Cancel01Icon,
  LinkSquare02Icon,
  StarIcon,
} from '@hugeicons/core-free-icons';
import { useScreenSizes } from '~/composables/useScreenSizes';
import type { Review } from '~/types/Review';

const props = defineProps<{
  review: Review | null;
  sourceEl: HTMLElement | null;
}>();

const emit = defineEmits<{
  (event: 'close'): void;
}>();

const { isLargeMobile: isPhone } = useScreenSizes();

const formattedAuthor = computed(() => {
  if (!props.review) return '';
  return props.review.author.includes('TripAdvisor')
    ? props.review.author
    : `${props.review.author} on TripAdvisor`;
});

const cardRef = ref<HTMLElement | null>(null);
const isVisible = ref(false);
const isMeasuring = ref(false);
const isReady = ref(false);
const isExpanded = ref(false);
const isClosing = ref(false);
const isDrawerMode = ref(false);
const cardStyle = ref<Record<string, string>>({});

// Touch drag state for phone drawer swipe-to-dismiss
const dragOffsetY = ref(0);
const isDragging = ref(false);
let touchStartY = 0;

const MORPH_DURATION_MS = 260;
const MORPH_EASING = 'cubic-bezier(0.32, 0.72, 0, 1)';
const BASE_TRANSITION_PARTS = [
  `top ${MORPH_DURATION_MS}ms ${MORPH_EASING}`,
  `left ${MORPH_DURATION_MS}ms ${MORPH_EASING}`,
  `width ${MORPH_DURATION_MS}ms ${MORPH_EASING}`,
  `height ${MORPH_DURATION_MS}ms ${MORPH_EASING}`,
  `border-top-left-radius ${MORPH_DURATION_MS}ms ${MORPH_EASING}`,
  `border-top-right-radius ${MORPH_DURATION_MS}ms ${MORPH_EASING}`,
  `box-shadow ${MORPH_DURATION_MS}ms ${MORPH_EASING}`,
  `opacity 180ms ease`,
  `transform ${MORPH_DURATION_MS}ms ${MORPH_EASING}`,
];

function getMorphTransition(phase: 'open' | 'close', drawer: boolean) {
  const bottomRadiusTransition = drawer
    ? phase === 'open'
      ? `border-bottom-left-radius 130ms ease-in 120ms, border-bottom-right-radius 130ms ease-in 120ms`
      : `border-bottom-left-radius 130ms ease-out 0ms, border-bottom-right-radius 130ms ease-out 0ms`
    : `border-bottom-left-radius ${MORPH_DURATION_MS}ms ${MORPH_EASING}, border-bottom-right-radius ${MORPH_DURATION_MS}ms ${MORPH_EASING}`;

  return [...BASE_TRANSITION_PARTS, bottomRadiusTransition].join(', ');
}

let closeTimer: ReturnType<typeof setTimeout> | null = null;

function getTargetWidth(drawer: boolean) {
  if (drawer) return window.innerWidth;
  return Math.min(window.innerWidth - 32, 512);
}

function getTargetRadii(drawer: boolean) {
  return {
    borderTopLeftRadius: '16px',
    borderTopRightRadius: '16px',
    borderBottomRightRadius: drawer ? '0px' : '16px',
    borderBottomLeftRadius: drawer ? '0px' : '16px',
  };
}

function getSourceRadii() {
  const fallback = '8px';
  if (!props.sourceEl) {
    return {
      borderTopLeftRadius: fallback,
      borderTopRightRadius: fallback,
      borderBottomRightRadius: fallback,
      borderBottomLeftRadius: fallback,
    };
  }
  const s = getComputedStyle(props.sourceEl);
  return {
    borderTopLeftRadius: s.borderTopLeftRadius || fallback,
    borderTopRightRadius: s.borderTopRightRadius || fallback,
    borderBottomRightRadius: s.borderBottomRightRadius || fallback,
    borderBottomLeftRadius: s.borderBottomLeftRadius || fallback,
  };
}

function isRectInViewport(rect: DOMRect) {
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    rect.bottom > 0 &&
    rect.top < window.innerHeight &&
    rect.right > 0 &&
    rect.left < window.innerWidth
  );
}

async function openMorph() {
  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }

  const drawer = isPhone.value;
  isDrawerMode.value = drawer;
  dragOffsetY.value = 0;
  isDragging.value = false;
  isClosing.value = false;
  isExpanded.value = false;
  isReady.value = false;
  isMeasuring.value = true;
  isVisible.value = true;

  const targetWidth = getTargetWidth(drawer);
  const targetRadii = getTargetRadii(drawer);

  // First mount at target width (hidden) to measure exact final height
  cardStyle.value = {
    top: '0px',
    left: '0px',
    width: `${targetWidth}px`,
    height: 'auto',
    ...targetRadii,
    transition: 'none',
    opacity: '0',
  };

  await nextTick();
  const card = cardRef.value;
  if (!card) return;

  const measuredHeight = Math.min(
    card.offsetHeight,
    window.innerHeight - (drawer ? 64 : 48),
  );

  isMeasuring.value = false;

  const targetTop = drawer
    ? window.innerHeight - measuredHeight
    : Math.max(24, (window.innerHeight - measuredHeight) / 2);
  const targetLeft = drawer ? 0 : (window.innerWidth - targetWidth) / 2;

  const sourceRect = props.sourceEl?.getBoundingClientRect();
  const canMorphFromSource = sourceRect && isRectInViewport(sourceRect);

  if (canMorphFromSource) {
    cardStyle.value = {
      top: `${sourceRect.top}px`,
      left: `${sourceRect.left}px`,
      width: `${sourceRect.width}px`,
      height: `${sourceRect.height}px`,
      ...getSourceRadii(),
      transform: 'translateY(0px)',
      transition: 'none',
      opacity: '1',
    };
  } else {
    cardStyle.value = {
      top: `${targetTop}px`,
      left: `${targetLeft}px`,
      width: `${targetWidth}px`,
      height: `${measuredHeight}px`,
      ...targetRadii,
      transform: drawer ? 'translateY(100%)' : 'scale(0.94)',
      transition: 'none',
      opacity: drawer ? '1' : '0',
    };
  }

  // Wait for Vue to flush the starting sourceRect styles to the DOM
  await nextTick();
  // Force synchronous reflow so the browser commits the starting geometry
  void card.offsetHeight;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (isClosing.value || !isVisible.value) return;
      isReady.value = true;
      isExpanded.value = true;
      cardStyle.value = {
        top: `${targetTop}px`,
        left: `${targetLeft}px`,
        width: `${targetWidth}px`,
        height: `${measuredHeight}px`,
        ...targetRadii,
        transform: 'translateY(0px) scale(1)',
        transition: getMorphTransition('open', drawer),
        opacity: '1',
      };
    });
  });
}

function handleClose(slideOutDrawer = false) {
  if (isClosing.value || !isVisible.value) return;
  isClosing.value = true;
  isExpanded.value = false;
  isDragging.value = false;

  const sourceRect = props.sourceEl?.getBoundingClientRect();
  const canMorphToSource =
    !slideOutDrawer && sourceRect && isRectInViewport(sourceRect);

  if (canMorphToSource) {
    cardStyle.value = {
      ...cardStyle.value,
      top: `${sourceRect.top}px`,
      left: `${sourceRect.left}px`,
      width: `${sourceRect.width}px`,
      height: `${sourceRect.height}px`,
      ...getSourceRadii(),
      transform: 'translateY(0px) scale(1)',
      transition: getMorphTransition('close', isDrawerMode.value),
      opacity: '1',
    };
  } else {
    cardStyle.value = {
      ...cardStyle.value,
      transform: isDrawerMode.value ? 'translateY(100%)' : 'scale(0.94)',
      opacity: isDrawerMode.value ? '1' : '0',
      transition: getMorphTransition('close', isDrawerMode.value),
    };
  }

  closeTimer = setTimeout(() => {
    isVisible.value = false;
    isClosing.value = false;
    dragOffsetY.value = 0;
    closeTimer = null;
    emit('close');
  }, MORPH_DURATION_MS);
}

function onTouchStart(e: TouchEvent) {
  if (!isDrawerMode.value || !isExpanded.value || isClosing.value) return;
  touchStartY = e.touches[0].clientY;
  isDragging.value = true;
  dragOffsetY.value = 0;
}

function onTouchMove(e: TouchEvent) {
  if (!isDragging.value) return;
  const delta = e.touches[0].clientY - touchStartY;
  dragOffsetY.value = Math.max(0, delta);
  cardStyle.value = {
    ...cardStyle.value,
    transform: `translateY(${dragOffsetY.value}px)`,
    transition: 'none',
  };
}

function onTouchEnd() {
  if (!isDragging.value) return;
  isDragging.value = false;
  if (dragOffsetY.value > 80) {
    handleClose(true);
  } else {
    dragOffsetY.value = 0;
    cardStyle.value = {
      ...cardStyle.value,
      transform: 'translateY(0px)',
      transition: getMorphTransition('open', isDrawerMode.value),
    };
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isVisible.value) {
    handleClose();
  }
}

watch(
  () => props.review,
  (newReview) => {
    if (newReview) {
      window.addEventListener('keydown', onKeydown);
      openMorph();
    } else {
      window.removeEventListener('keydown', onKeydown);
      isVisible.value = false;
      isExpanded.value = false;
      isClosing.value = false;
    }
  },
);

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
  if (closeTimer) clearTimeout(closeTimer);
});
</script>

<template>
  <Teleport to="body">
    <div v-if="isVisible && review" class="fixed inset-0 z-50">
      <!-- Backdrop -->
      <div
        class="fixed inset-0 bg-stone-950/35 backdrop-blur-sm transition-opacity duration-200 ease-out dark:bg-black/55"
        :class="isExpanded ? 'opacity-100' : 'opacity-0'"
        @click="handleClose()"
      />

      <!-- Morphing Card Modal / Phone Drawer -->
      <div
        ref="cardRef"
        role="dialog"
        aria-modal="true"
        :style="cardStyle"
        @touchstart.passive="onTouchStart"
        @touchmove.passive="onTouchMove"
        @touchend="onTouchEnd"
        class="fixed overflow-hidden bg-green-300 text-stone-950 ring-1 ring-inset ring-black/5 will-change-[top,left,width,height,transform] dark:bg-green-600 dark:text-stone-100 dark:ring-white/10"
        :class="
          isExpanded ? 'shadow-[0_24px_60px_rgba(0,0,0,0.28)]' : 'shadow-none'
        "
      >
        <div
          class="absolute top-4 right-4 z-10 flex items-center gap-2 transition-all duration-200"
          :class="
            isExpanded
              ? 'scale-100 opacity-100'
              : 'pointer-events-none scale-75 opacity-0'
          "
        >
          <a
            :href="review.url"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Read full review on TripAdvisor"
            title="Read full review on TripAdvisor"
            class="flex size-8 cursor-pointer items-center justify-center rounded-full bg-stone-950/10 text-stone-950 ring-1 ring-inset ring-black/5 transition-all duration-200 hover:bg-stone-950/20 dark:bg-white/15 dark:text-stone-100 dark:ring-white/10 dark:hover:bg-white/25"
          >
            <HugeiconsIcon
              :icon="LinkSquare02Icon"
              :stroke-width="1.5"
              class="size-4"
            />
          </a>
          <button
            type="button"
            aria-label="Close review"
            @click="handleClose()"
            class="flex size-8 cursor-pointer items-center justify-center rounded-full bg-stone-950/10 text-stone-950 ring-1 ring-inset ring-black/5 transition-all duration-200 hover:bg-stone-950/20 dark:bg-white/15 dark:text-stone-100 dark:ring-white/10 dark:hover:bg-white/25"
          >
            <HugeiconsIcon
              :icon="Cancel01Icon"
              :stroke-width="1.5"
              class="size-4"
            />
          </button>
        </div>

        <div
          class="relative flex flex-col p-4"
          :class="isDrawerMode ? 'pb-8' : 'pb-6'"
        >
          <div
            class="grid"
            :class="[
              isReady
                ? 'transition-[grid-template-rows,margin,opacity] duration-[260ms] ease-[cubic-bezier(0.32,0.72,0,1)]'
                : 'transition-none',
              isMeasuring || isExpanded
                ? 'mt-2 mb-4 grid-rows-[1fr] opacity-100'
                : 'mt-0 mb-0 grid-rows-[0fr] opacity-0',
            ]"
          >
            <div class="overflow-hidden">
              <div class="flex justify-center gap-1">
                <HugeiconsIcon
                  :icon="StarIcon"
                  v-for="n in 5"
                  :key="n"
                  class="size-5 fill-amber-200 text-amber-200 drop-shadow-xs dark:fill-amber-300 dark:text-amber-300"
                />
              </div>
            </div>
          </div>

          <p
            class="text-stone-800 dark:text-stone-200"
            :class="[
              isReady
                ? 'transition-[padding] duration-[260ms] ease-[cubic-bezier(0.32,0.72,0,1)]'
                : 'transition-none',
              isMeasuring || isExpanded ? 'px-6 text-center' : 'px-0',
            ]"
          >
            {{ review.headline }}
          </p>

          <div
            class="grid"
            :class="[
              isReady
                ? 'transition-[grid-template-rows,margin,opacity] duration-[260ms] ease-[cubic-bezier(0.32,0.72,0,1)]'
                : 'transition-none',
              isMeasuring || isExpanded
                ? 'mt-3 grid-rows-[1fr] opacity-100'
                : 'mt-0 grid-rows-[0fr] opacity-0',
            ]"
          >
            <div class="overflow-hidden">
              <p
                class="w-full px-6 text-center text-sm font-normal text-stone-950/80 dark:text-stone-100/90"
              >
                — {{ formattedAuthor }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
