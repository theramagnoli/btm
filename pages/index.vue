<script setup lang="ts">
import { testimonials, faq, benefits, pitch } from 'assets/json/home';
import { HugeiconsIcon } from '@hugeicons/vue';
import {
  ArrowRight02Icon,
  ArrowRight01Icon,
  CheckmarkBadge01Icon,
  Dish02Icon,
  FinsIcon,
  HutIcon,
  SoftDrink02Icon,
  SparklesIcon,
  TicketCheckIcon,
  UserStar01Icon,
  VanIcon,
} from '@hugeicons/core-free-icons';
import MainSlider from '../components/ReviewsSlider.vue';
import { useMediaQuery } from '@vueuse/core';
import { watch, ref } from 'vue';
import type { Review } from '~/types/Review';

const benefitIcons = [
  HutIcon,
  SparklesIcon,
  UserStar01Icon,
  TicketCheckIcon,
  SoftDrink02Icon,
  Dish02Icon,
  FinsIcon,
  VanIcon,
  CheckmarkBadge01Icon,
];

const benefitItems = benefits.map((label, i) => ({
  label,
  icon: benefitIcons[i] ?? CheckmarkBadge01Icon,
}));

const testimonialChunks = ref<Review[][]>([]);
const isTablet = useMediaQuery('(max-width: 999px)');
const areQuestionsOpen = ref<boolean[]>([false, false]);
const selectedReview = ref<Review | null>(null);
const selectedReviewEl = ref<HTMLElement | null>(null);

function openReviewModal(review: Review, el: HTMLElement) {
  selectedReviewEl.value = el;
  selectedReview.value = review;
}

function closeReviewModal() {
  selectedReview.value = null;
  selectedReviewEl.value = null;
}

function adjustTestimonialChunks() {
  const chunkSize = isTablet.value ? 4 : 3;
  testimonialChunks.value = [];
  for (let i = 0; i < (isTablet.value ? 2 : 3); i++) {
    testimonialChunks.value.push(
      testimonials.slice(i * chunkSize, (i + 1) * chunkSize),
    );
  }
}

watch(isTablet, adjustTestimonialChunks, { immediate: true });
</script>

<template>
  <div
    class="laptop:max-w-5xl laptop:pt-25 m-auto flex min-h-[calc(100vh-234px)] flex-col overflow-hidden pt-30 pb-16 text-stone-900 dark:text-stone-200"
  >
    <section
      class="laptop:flex desktop:mt-4 desktop:gap-x-16 laptop:mx-6 grid items-end justify-around gap-x-8"
    >
      <div class="laptop:px-0 m-auto w-full space-y-6 px-6">
        <h1
          class="tablet:text-5xl/[1.06] bg-linear-to-tl from-sky-900 to-emerald-800 bg-clip-text text-4xl/[1.06] text-transparent dark:from-sky-200 dark:to-emerald-200"
        >
          Not a tour, <br />
          but an amazing <br />
          experience
        </h1>
        <p>
          In <span class="font-normal">Boutique Tours Mexico</span> we offer you
          extraordinary experiences for your adventures in Mexico.
        </p>
        <NuxtLink
          to="/tours"
          class="group fine:bg-green-300/85 fine:hover:bg-green-300 dark:fine:bg-green-600/85 relative flex cursor-pointer items-center justify-between gap-2 overflow-hidden rounded-lg bg-green-300 p-4 pl-5 text-base/snug ring-1 ring-black/5 transition-all delay-50 duration-200 ease-in-out ring-inset dark:bg-green-600 dark:ring-white/10"
        >
          <WavesPatternGradient
            class="absolute right-0 opacity-10 transition-all delay-50 duration-500 ease-in-out group-hover:translate-x-4 group-hover:scale-110 group-hover:opacity-40"
          />
          Discover our destinations
          <HugeiconsIcon
            :icon="ArrowRight02Icon"
            :stroke-width="1.5"
            class="size-5 transition-transform delay-50 duration-200 ease-out group-hover:translate-x-1"
          />
        </NuxtLink>
      </div>
      <MainSlider />
    </section>
    <Separator />
    <section class="flex w-full flex-col items-center justify-center">
      <ul
        class="tablet:flex tablet:flex-wrap tablet:items-center tablet:justify-center tablet:gap-x-6 tablet:gap-y-3 grid w-full max-w-4xl grid-cols-1 gap-y-3.5 px-6"
      >
        <li
          v-for="(item, i) in benefitItems"
          :key="i"
          class="tablet:items-center flex items-start gap-2.5"
        >
          <HugeiconsIcon
            :icon="item.icon"
            :stroke-width="1.5"
            class="tablet:mt-0 mt-0.5 size-5 shrink-0 text-sky-600 dark:text-sky-400"
          />
          <span class="text-sm/relaxed text-stone-800 dark:text-stone-200">
            {{ item.label }}
          </span>
        </li>
      </ul>
      <Separator />
      <h1
        class="mb-6 bg-linear-to-tl from-emerald-900 to-sky-800 bg-clip-text px-6 text-center text-transparent dark:from-emerald-200 dark:to-sky-200"
      >
        We help you discover the best of Mexico!
      </h1>
      <Paragraphs class="mx-auto px-6 text-center" :paragraphs="pitch" />
    </section>
    <Separator />
    <section>
      <h1
        class="mb-4 bg-linear-to-tl from-green-900 to-emerald-800 bg-clip-text px-6 text-center text-transparent dark:from-green-200 dark:to-emerald-200"
      >
        Don't just take our word for it
      </h1>
      <p class="mb-6 px-6 text-center">
        We count with over 500 five-star reviews on TripAdvisor
      </p>

      <div
        class="desktop:px-0 tablet:grid-cols-2 laptop:grid-cols-3 grid gap-6 px-6"
      >
        <ul
          v-for="(testimonialChunk, index) in testimonialChunks"
          :key="index"
          class="space-y-6"
        >
          <li
            v-for="(testimonial, idx) in testimonialChunk"
            :key="idx"
            class="fine:bg-green-300/85 dark:fine:bg-green-600/85 relative grid cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-green-300 p-4 ring-1 ring-black/5 transition-[translate,box-shadow,background-color] delay-50 duration-200 ease-out ring-inset hover:-translate-y-0.5 hover:shadow-md dark:bg-green-600 dark:ring-white/10"
            :class="{
              'pointer-events-none opacity-0':
                selectedReview?.url === testimonial.url,
            }"
            @click="
              (e) =>
                openReviewModal(testimonial, e.currentTarget as HTMLElement)
            "
          >
            <p>
              {{ testimonial.headline }}
            </p>
          </li>
        </ul>
      </div>
    </section>
    <Separator />
    <section>
      <h1
        class="mb-10 bg-linear-to-tl from-sky-900 to-green-800 bg-clip-text px-6 text-center text-transparent dark:from-sky-200 dark:to-green-200"
      >
        Frequently asked questions
      </h1>
      <ul class="mx-6 grid gap-6">
        <li
          v-for="(question, index) in faq"
          @click="areQuestionsOpen[index] = !areQuestionsOpen[index]"
          :class="
            areQuestionsOpen[index]
              ? 'bg-sky-200 dark:bg-sky-700'
              : 'fine:hover:bg-sky-200 dark:fine:hover:bg-sky-700 bg-sky-200/85 dark:bg-sky-600/85'
          "
          class="grid cursor-pointer rounded-lg p-4 text-base/snug ring-1 ring-black/5 transition-all delay-50 duration-200 ease-in-out ring-inset dark:ring-white/10"
        >
          <div class="flex items-center justify-start gap-2">
            <HugeiconsIcon
              :icon="ArrowRight01Icon"
              :stroke-width="1.5"
              class="size-5 transform transition-all duration-100 ease-in-out"
              :class="{ 'rotate-90': areQuestionsOpen[index] }"
            />
            <p class="w-full text-stone-950 dark:text-stone-100">
              {{ question.question }}
            </p>
          </div>
          <div
            class="grid transition-all duration-200 ease-in-out"
            :class="{
              'grid-rows-[1fr]': areQuestionsOpen[index],
              'grid-rows-[0fr]': !areQuestionsOpen[index],
            }"
          >
            <div class="overflow-hidden">
              <p class="mb-2 ml-2.25 border-l border-sky-950/20 pt-2 pl-4.5">
                {{ question.answer }}
              </p>
            </div>
          </div>
        </li>
      </ul>
    </section>
    <ReviewMorphModal
      :review="selectedReview"
      :source-el="selectedReviewEl"
      @close="closeReviewModal"
    />
  </div>
</template>

<style>
details > summary {
  list-style: none;
}
details > summary::-webkit-details-marker {
  display: none;
}
</style>
