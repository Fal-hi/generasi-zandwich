<script setup lang="ts">
import { menuItems } from "~/data/menu";

useHead({
  title: "Generasi Zandwich — Fresh & Delicious Sandwiches",
  meta: [
    {
      name: "description",
      content:
        "Explore our curated menu of freshly crafted artisan sandwiches. Made with premium ingredients, served with love.",
    },
  ],
});
</script>

<template>
  <div>
    <!-- Hero section -->
    <section>
      <div
        class="max-w-6xl mx-auto px-5 py-16 md:py-24 text-center animate-fade-in-up"
      >
        <span
          class="inline-block text-sm font-semibold text-brand-700 bg-brand-100 px-4 py-1.5 rounded-full mb-5"
          >🥪 Fresh Daily</span
        >
        <h1
          class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-content leading-tight tracking-tight"
        >
          Crafted with <span class="text-brand-500">Fresh</span> Ingredients
        </h1>
        <p
          class="mt-5 text-lg md:text-xl text-content-secondary max-w-2xl mx-auto leading-relaxed"
        >
          Every sandwich is made to order with locally sourced produce and
          premium meats. Taste the difference of quality.
        </p>
      </div>
    </section>

    <!-- Menu grid -->
    <section aria-label="Our Menu">
      <div class="max-w-6xl mx-auto px-5 py-16">
        <div class="text-center mb-12 animate-fade-in-up">
          <h2 class="text-3xl md:text-4xl font-bold text-content">Our Menu</h2>
          <p class="mt-2 text-content-secondary text-lg">
            Choose from our signature collection of handcrafted sandwiches.
          </p>
        </div>

        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 stagger-children"
        >
          <MenuCard v-for="item in menuItems" :key="item.slug" :item="item" />
        </div>
      </div>
    </section>
  </div>
</template>
