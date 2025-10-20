<template>
  <section class="py-12 px-6 bg-gray-50">
    <div class="max-w-7xl mx-auto">
      <!-- Heading -->
      <h2 class="text-3xl font-bold text-center mb-8">Our T-Shirts</h2>

      <!-- Product Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <div
          v-for="(product, index) in products"
          :key="index"
          class="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition"
        >
          <img
            :src="product.image"
            :alt="product.name"
            class="w-full h-64 object-cover"
          />
          <div class="p-4 text-center">
            <h3 class="text-lg font-semibold mb-2">{{ product.name }}</h3>
            <p class="text-gray-600 mb-3">{{ product.price }}</p>
            <button
              class="px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Product {
  name: string
  price: string
  image: string
}

const products: Product[] = [
  {
    name: "Classic White T-Shirt",
    price: "$25.00",
    image:
      "https://images.unsplash.com/photo-1602810318383-e809c8d6f8d1?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Black Cotton T-Shirt",
    price: "$28.00",
    image:
      "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Vintage Grey Tee",
    price: "$30.00",
    image:
      "https://images.unsplash.com/photo-1603252109360-909f4aa5f7a9?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Casual Blue T-Shirt",
    price: "$22.00",
    image:
      "https://images.unsplash.com/photo-1618354691373-d3fda31d9b8b?auto=format&fit=crop&w=600&q=80",
  },
]
</script>
