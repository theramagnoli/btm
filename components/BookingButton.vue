<script setup lang="ts">
import { HugeiconsIcon } from '@hugeicons/vue';
import { CircleArrowRight02Icon } from '@hugeicons/core-free-icons';
import { useBooking } from '~/composables/useBooking';

const { bookingLabel, openBooking } = useBooking();
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed bottom-0 left-0 right-0 z-30 flex justify-center px-4 pb-6"
    >
      <button
        @click="openBooking"
        class="font-display tablet:pr-2 flex cursor-pointer items-center justify-center rounded-full bg-sky-200 p-2 pl-4 text-base font-normal tracking-tighter whitespace-nowrap uppercase ring-1 ring-inset ring-black/5 dark:bg-sky-600 dark:ring-white/10"
      >
        {{ bookingLabel }}
        <HugeiconsIcon
          :icon="CircleArrowRight02Icon"
          :stroke-width="1.5"
          class="ml-2.5 size-6"
        />
      </button>
    </div>
  </Teleport>
</template>
