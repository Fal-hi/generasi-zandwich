<script setup lang="ts">
import { menuItems } from "~/data/menu";
import { formatPrice } from "~/utils/format";

const route = useRoute();
const slug = route.params.slug as string;

const item = menuItems.find((m) => m.slug === slug);

if (!item) {
  throw createError({
    statusCode: 404,
    statusMessage: "Menu item not found",
  });
}

useHead({
  title: `${item.name} — Generasi Zandwich`,
  meta: [
    {
      name: "description",
      content: item.fullDescription.slice(0, 160),
    },
  ],
});
</script>

<template>
  <div v-if="item" class="max-w-4xl mx-auto px-5 py-8">
    <!-- Back navigation -->
    <nav class="mb-6 animate-fade-in-up" aria-label="Back to menu">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 text-sm font-medium text-content-secondary hover:text-brand-500 transition-colors duration-200"
        id="back-to-menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          class="w-5 h-5"
        >
          <path
            fill-rule="evenodd"
            d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z"
            clip-rule="evenodd"
          />
        </svg>
        <span>Back to Menu</span>
      </NuxtLink>
    </nav>

    <article>
      <!-- Hero image -->
      <div class="rounded-2xl overflow-hidden shadow-card animate-fade-in-up">
        <img
          :src="item.image"
          :alt="item.name"
          class="w-full h-auto object-cover object-center max-h-[600px]"
          width="800"
          height="600"
        />
      </div>

      <!-- Info -->
      <div class="mt-8 animate-fade-in-up" style="animation-delay: 0.15s">
        <!-- Tags -->
        <div v-if="item.tags.length" class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="tag in item.tags"
            :key="tag"
            class="text-xs font-semibold px-3 py-1 rounded-full bg-brand-100 text-brand-700"
          >
            {{ tag }}
          </span>
        </div>

        <h1
          class="text-3xl md:text-4xl font-extrabold text-content leading-tight"
        >
          {{ item.name }}
        </h1>
        <p class="mt-2 text-2xl font-bold text-brand-500">
          {{ formatPrice(item.price) }}
        </p>

        <div class="my-6 h-px bg-gray-100" />

        <p class="text-content-secondary text-base md:text-lg leading-relaxed">
          {{ item.fullDescription }}
        </p>
      </div>
    </article>
  </div>
</template>
