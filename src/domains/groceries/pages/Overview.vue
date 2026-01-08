<script setup>
import { getInv } from '../store';
import { ref } from 'vue';

const inv = getInv;

// Store original values for cancel
const originalAmounts = ref({});
const originalMins = ref({});

function startEdit(item) {
    if (!editMode.value[item.id]) {
        originalAmounts.value[item.id] = item.actualAmount;
        originalMins.value[item.id] = item.minimumAmount;
        editMode.value[item.id] = true;
    }
}

function saveEdit(item) {
    editMode.value[item.id] = false;
    // Here you could add a call to persist the change if needed
}

function cancelEdit(item) {
    item.actualAmount = originalAmounts.value[item.id];
    item.minimumAmount = originalMins.value[item.id]
    editMode.value[item.id] = false;
}

const editMode = ref({});
function toggleEdit(id) {
    editMode.value[id] = !editMode.value[id];
    // console.log(editMode.value, id);
}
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
                    <tr v-for="item in inv" :key="item.product"
                        class="hover:bg-slate-800/60 transition-colors text-white">
                        <td class="px-6 py-4">{{ item.name }}</td>
                        <td class="px-6 py-4">
                            <p v-if="editMode[item.id] !== true">{{ item.actualAmount }}</p>
                            <input v-if="editMode[item.id] === true" type="number" min="0" max="999"
                                v-model="item.actualAmount" class="border-2 px-1 rounded-lg border-white/20" />
                        </td>
                        <td class="px-6 py-4">
                            <p v-if="editMode[item.id] !== true">{{ item.minimumAmount }}</p>
                            <input v-if="editMode[item.id] === true" type="number" min="0" max="999"
                                v-model="item.minimumAmount" class="border-2 px-1 rounded-lg border-white/20" />
                        </td>
                        <td class="px-6 py-4 flex gap-1">
                            <button @click="startEdit(item)" style="all: unset; cursor: pointer"
                                v-if="editMode[item.id] !== true" class="hover:text-blue-400" title="Edit">
                                <img src="/pencil.svg" alt="Edit" class="w-5 h-5" style="filter: invert(1)" />
                            </button>
                            <!-- Ik had deze manier van editen geimplementeerd, maar volgensmij moet het anders.... oepsie :< ) -->
                            <template v-if="editMode[item.id] === true">
                                <button @click="cancelEdit(item)" title="Cancel" aria-label="Cancel"
                                    class="w-7 aspect-square flex items-center justify-center rounded bg-red-500 hover:bg-red-600 ml-1 text-white p-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                        stroke-width="2.5" stroke="currentColor" class="w-4 h-4">
                                        <line x1="6" y1="6" x2="18" y2="18" stroke-linecap="round" />
                                        <line x1="6" y1="18" x2="18" y2="6" stroke-linecap="round" />
                                    </svg>
                                </button>
                                <button @click="saveEdit(item)" title="Save" aria-label="Save"
                                    class="w-7 aspect-square flex items-center justify-center rounded bg-green-500 hover:bg-green-600 text-white p-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                        stroke-width="2.5" stroke="currentColor" class="w-4 h-4">
                                        <polyline points="5 13 9 17 19 7" fill="none" stroke-linecap="round"
                                            stroke-linejoin="round" />
                                    </svg>
                                </button>
                            </template>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
