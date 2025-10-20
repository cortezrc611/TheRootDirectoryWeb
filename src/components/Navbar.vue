<template>
<header class="bg-gray-900 text-white p-4">
  <nav class=" flex flex-col justify-center items-center">
    <div class="logo">
      <img src="/images/The Root Directory Logo.png" alt="Logo" />
    </div>
    <ul class="nav-list flex space-x-4 mt-2">
      <li><a href="/">Home</a></li>
      <li><RouterLink to="/products">Products</RouterLink></li>
    </ul>
  </nav>
</header>
</template>
