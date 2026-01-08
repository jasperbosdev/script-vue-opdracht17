<script setup>

import { getInv } from './domains/groceries/store';
import { computed } from 'vue';

const inv = getInv;

const stock = computed(() => {
  return inv.value.filter(inv => {
    return inv.actualAmount < inv.minimumAmount
  })
})

</script>

<template>
  <nav class="flex gap-4 p-4 bg-slate-800 text-white">
    <router-link to="/groceries" class="hover:underline">Overzicht</router-link>
    <router-link to="/groceries/create" class="hover:underline">Toevoegen</router-link>
    <router-link to="/groceries/order" :class="['relative hover:underline', stock.length > 0 ? 'animate-pulse text-red-400 hover:text-red-600 font-bold' : '' ]">
      Bestellen
    </router-link>
  </nav>
  <router-view />
</template>