<template>
  <section
    class="relative h-screen flex items-center justify-center bg-cover bg-center"
    style="background-image: url('https://images.unsplash.com/photo-1521336575822-6da63fb45455?auto=format&fit=crop&w=1920&q=80')"
  >
    <!-- Overlay -->
    <div class="absolute inset-0 bg-black/50"></div>

    <!-- Content -->
    <div class="relative z-10 text-center text-white max-w-2xl px-4">
      <h1 class="text-4xl md:text-6xl font-extrabold mb-4">
        Elevate Your Style
      </h1>
      <p class="text-lg md:text-xl mb-6">
        Discover the latest trends in fashion and express yourself with our curated collection.
      </p>
      <button
        @click="shopNow"
        class="px-6 py-3 bg-white text-black font-semibold rounded-full shadow-lg hover:bg-gray-200 transition"
      >
        Shop Now
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import router from '../../router';
const shopNow = () => {
router.push('/products')
}
</script>
