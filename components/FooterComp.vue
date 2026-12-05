<script setup>
import FacebookLogo from '/assets/icons/FacebookLogo';
import InstagramLogo from '/assets/icons/InstagramLogo';
import TripAdvisorLogo from '/assets/icons/TripAdvisorLogo';
import { HugeiconsIcon } from '@hugeicons/vue';
import { Call02Icon, AtIcon } from '@hugeicons/core-free-icons';
</script>

<template>
  <div class="relative tablet:mx-auto">
    <div
      class="absolute mt-8 grid w-full gap-2 overflow-hidden pb-24 pt-12 transition-all tablet:items-center tablet:justify-center"
      id="footer"
    >
      <div class="absolute inset-0 -z-10 bg-green-300 dark:bg-green-600">
        <div
          class="absolute -right-24 -top-64 aspect-square h-[28rem] animate-interchange-l rounded-full bg-linear-to-t from-emerald-300 to-green-300 opacity-70 blur-[150px] filter tablet:h-[50rem] dark:from-emerald-700 dark:to-green-600"
        />
        <div
          class="absolute -left-40 -top-64 aspect-square h-[28rem] animate-interchange-r rounded-full bg-linear-to-t from-sky-200 to-sky-300 opacity-70 blur-[150px] filter tablet:h-[50rem] dark:from-sky-600 dark:to-sky-700"
        />
      </div>
      <div
        class="z-10 grid max-w-5xl items-center justify-between gap-8 px-6 laptop:flex laptop:justify-start"
      >
        <div class="mb-auto grid gap-2 laptop:max-w-[calc(66%)]">
          <h2 class="mb-2 text-xl font-normal">About us</h2>
          <p>
            <span class="font-normal">Boutique Tours Mexico</span>
            is a wonderful family-owned business that treat you like family.
            There tours are uniquely planned and executed. It is pure perfection
            from start to finish.
            <ExternalLink
              :href="`https://www.tripadvisor.com.mx/Attraction_Review-g150812-d12246056-Reviews-Boutique_Tours_Mexico-Playa_del_Carmen_Yucatan_Peninsula.html`"
            >
              — Amy P on TripAdvisor
            </ExternalLink>
          </p>
          <p class="">
            We have been recognized by TripAdvisor for outstanding traveler
            reviews: Certificate of Excellence 2018 & 2019, Travellers' Choice
            2020 & 2023.
          </p>
        </div>

        <div
          class="flex flex-col gap-x-10 gap-y-4 tablet:flex-row laptop:flex-col"
        >
          <div class="grid gap-4">
            <h2 class="w-full text-xl font-normal">Get in touch with us</h2>
            <div class="flex items-center gap-2">
              <HugeiconsIcon :icon="Call02Icon" :stroke-width="1.5" class="size-4" />
              <a
                class="underline decoration-emerald-900/50 decoration-dotted decoration-2 underline-offset-4"
                href="tel:+529842347535"
              >
                +52 984 234 7535
              </a>
            </div>
            <div class="flex items-center gap-2">
              <HugeiconsIcon :icon="AtIcon" :stroke-width="1.5" class="size-4" />
              <a
                class="underline decoration-emerald-900/50 decoration-dotted decoration-2 underline-offset-4"
                href="mailto:contact@boutiquetoursmexico.com"
              >
                contact@boutiquetoursmexico.com
              </a>
            </div>
          </div>

          <div class="flex flex-col gap-4">
            <h2
              class="hidden text-nowrap text-xl font-normal tablet:block laptop:hidden"
            >
              Find us on...
            </h2>
            <div
              class="mt-2 flex w-fit flex-row items-center gap-4 tablet:justify-start"
            >
              <a
                href="https://www.facebook.com/BoutiqueToursMexico/"
                target="_blank"
                class="flex size-10 items-center justify-center rounded-md bg-blue-600 ring-1 ring-inset ring-black/5 transition-[translate,box-shadow] duration-200 delay-50 ease-out hover:-translate-y-0.5 hover:shadow-md dark:ring-white/10"
              >
                <FacebookLogo class="size-6 fill-white stroke-transparent" />
              </a>
              <a
                href="https://www.tripadvisor.com.mx/Attraction_Review-g150812-d12246056-Reviews-Boutique_Tours_Mexico-Playa_del_Carmen_Yucatan_Peninsula.html"
                target="_blank"
                class="flex size-10 items-center justify-center rounded-md bg-green-700 ring-1 ring-inset ring-black/5 transition-[translate,box-shadow] duration-200 delay-50 ease-out hover:-translate-y-0.5 hover:shadow-md dark:ring-white/10"
              >
                <TripAdvisorLogo class="size-6 fill-white stroke-transparent" />
              </a>
              <a
                href="https://www.instagram.com/boutiquetoursmexico/"
                target="_blank"
                class="flex size-10 items-center justify-center rounded-md bg-linear-to-bl from-indigo-600 via-pink-600 to-yellow-500 ring-1 ring-inset ring-black/5 transition-[translate,box-shadow] duration-200 delay-50 ease-out hover:-translate-y-0.5 hover:shadow-md dark:ring-white/10"
              >
                <InstagramLogo class="size-6 fill-white stroke-transparent" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
