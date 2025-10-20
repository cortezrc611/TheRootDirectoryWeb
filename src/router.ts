import { createMemoryHistory, createRouter } from "vue-router";

import HeroSection from "./components/HomePage/HeroSection.vue";
import Products from "./components/ProductsPage/Products.vue";

const routes = [
  { path: "/", component: HeroSection },
  { path: "/products", component: Products },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router;
