<script setup>
import { getInv } from '../store';
import { computed } from 'vue';

const inv = getInv;

const stockFilter = computed(() => {
    return inv.value.filter(inv => {
        return inv.actualAmount < inv.minimumAmount
    })
})
</script>

<template>
    <div class="p-6 max-w-3xl mx-auto">
        <div class="border-2 border-color-white/20 rounded-xl">
            <table class="w-full bg-slate-900 shadow-lg rounded-xl overflow-hidden">
                <thead class="bg-slate-800 border-b border-slate-700">
                    <tr>
                        <th class="px-6 py-4 text-left font-bold text-slate-200">Product</th>
                        <th class="px-6 py-4 text-left font-bold text-slate-200">Actual Amount</th>
                        <th class="px-6 py-4 text-left font-bold text-slate-200">Min Amount</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in stockFilter" :key="item.product"
                        class="hover:bg-slate-800/60 transition-colors text-white">
                        <td class="px-6 py-4"
                            :class="item.actualAmount < item.minimumAmount ? 'text-red-500 font-bold' : ''">
                            {{ item.name }}
                        </td>
                        <td class="px-6 py-4">
                            <p :class="item.actualAmount < item.minimumAmount ? 'text-red-500 font-bold' : ''">{{
                                item.actualAmount }}
                            </p>
                        </td>
                        <td class="px-6 py-4">
                            <p :class="item.actualAmount < item.minimumAmount ? 'text-red-500 font-bold' : ''">
                                {{ item.minimumAmount }}
                            </p>
                        </td>
                        <td class="px-6 py-4 flex gap-1">
                            <button v-if="item.actualAmount < item.minimumAmount" disabled
                                class="cursor-pointer w-7 aspect-square flex items-center justify-center rounded bg-green-500 hover:bg-green-600 text-white p-0"
                                title="Order" aria-label="Order">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="2.2" stroke="currentColor" class="w-5 h-5">
                                    <circle cx="9" cy="21" r="1" fill="currentColor" />
                                    <circle cx="20" cy="21" r="1" fill="currentColor" />
                                    <path d="M1 1h2l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
                                        stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </button>
                        </td>
                    </tr>
                    <tr v-if="stockFilter.length === 0" class="hover:bg-slate-800/60 transition-colors text-white">
                        <td class="px-6 py-4">Alles heeft voldoende voorraad</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>