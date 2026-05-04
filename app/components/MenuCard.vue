<script setup lang="ts">
import type { MenuItem } from "~/types/menu";
import { formatPrice } from "~/utils/format";

defineProps<{
  item: MenuItem;
}>();
</script>

<template>
  <article
    class="group bg-white rounded-card shadow-card overflow-hidden transition-all duration-300 ease-out hover:shadow-card-hover hover:scale-[1.03]"
    :id="`menu-card-${item.slug}`"
  >
    <NuxtLink
      :to="`/menu/${item.slug}`"
      class="block h-full"
      :aria-label="`View details for ${item.name}`"
    >
      <!-- Image wrapper -->
      <div class="relative overflow-hidden aspect-[4/3]">
        <img
          :src="item.image"
          :alt="item.name"
          class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
          loading="lazy"
          width="400"
          height="300"
        />

        <!-- Tags overlay -->
        <div v-if="item.tags.length" class="absolute top-3 left-3 flex gap-1.5">
          <span
            v-for="tag in item.tags.slice(0, 2)"
            :key="tag"
            class="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-500/90 text-white backdrop-blur-sm"
          >
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- Content -->
      <div class="p-5">
        <h3 class="text-lg font-bold text-content leading-tight">
          {{ item.name }}
        </h3>
        <p
          class="mt-1.5 text-sm text-content-secondary leading-relaxed line-clamp-2"
        >
          {{ item.shortDescription }}
        </p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-brand-600 font-bold text-base">{{
            formatPrice(item.price)
          }}</span>
          <span
            class="flex items-center gap-1 text-sm font-medium text-content-tertiary transition-colors duration-200 group-hover:text-brand-500"
          >
            Detail
            <svg
              class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M3 10a.75.75 0 01.75-.75h10.638l-3.96-3.96a.75.75 0 111.06-1.06l5.25 5.25a.75.75 0 010 1.06l-5.25 5.25a.75.75 0 11-1.06-1.06l3.96-3.96H3.75A.75.75 0 013 10z"
                clip-rule="evenodd"
              />
            </svg>
          </span>
        </div>
      </div>
    </NuxtLink>
  </article>
</template>
