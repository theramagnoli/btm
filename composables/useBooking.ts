import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { getTourById } from 'assets/json/tours';
import { useIsInTour } from '~/composables/useIsInTour';

export function useBooking() {
  const route = useRoute();
  const { isInTour } = useIsInTour();

  const currentTour = computed(() => {
    if (!isInTour.value) return undefined;
    const id = route.params.id as string;
    return id ? getTourById(id) : undefined;
  });

  const bookingLabel = computed(() =>
    currentTour.value ? 'Book this tour' : 'Book now',
  );

  function openBooking() {
    if (currentTour.value) {
      return !FH.open({
        shortname: 'boutiquetoursmexico',
        flow: 278797,
        view: { item: Number(currentTour.value.book) },
      });
    }
    return !FH.open({ shortname: 'boutiquetoursmexico', flow: 278797 });
  }

  return { currentTour, bookingLabel, openBooking };
}
