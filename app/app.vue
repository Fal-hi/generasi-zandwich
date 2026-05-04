<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<template>
  <div class="bg-gradient-to-br from-brand-50 via-white to-brand-100/30">
    <header
      class="sticky top-0 z-50 backdrop-blur-lg border-b border-brand-100/50"
    >
      <div
        class="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between"
      >
        <NuxtLink
          to="/"
          class="flex items-center gap-2.5 no-underline"
          aria-label="Go to homepage"
        >
          <!-- Leaf icon -->
          <span class="text-brand-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="w-7 h-7"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10
                 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93
                 0-.62.08-1.22.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3
                 c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41
                 c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
              />
            </svg>
          </span>
          <span class="text-xl font-extrabold tracking-tight text-content"
            >Generasi<span class="text-brand-500">Zandwich</span></span
          >
        </NuxtLink>
      </div>
    </header>

    <!-- Page content -->
    <main>
      <NuxtPage />
    </main>

    <footer class="mt-16 py-8 text-center text-sm text-content-tertiary">
      <p>&copy; {{ currentYear }} Generasi Zandwich. All rights reserved.</p>
    </footer>
  </div>
</template>
