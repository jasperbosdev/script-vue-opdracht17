import { ref, computed } from 'vue';

// State
const invStore = ref([
    { id: 1, name: 'Brood', actualAmount: 10, minimumAmount: 2 },
    { id: 2, name: 'Broccoli', actualAmount: 5, minimumAmount: 10 },
    { id: 3, name: 'Krentenbollen', actualAmount: 20, minimumAmount: 5 },
    { id: 4, name: 'Noten', actualAmount: 8, minimumAmount: 2 },
    { id: 5, name: 'Melk', actualAmount: 15, minimumAmount: 3 },
    { id: 6, name: 'Kaas', actualAmount: 7, minimumAmount: 2 },
    { id: 7, name: 'Appels', actualAmount: 12, minimumAmount: 4 }
]);

// Getters
export const getInv = computed(() => invStore.value);
export const getGroceryById = (id) => computed(() => invStore.value.find(grocery => grocery.id == id));

// Actions
export const addGrocery = (grocery) => invStore.value.push(grocery);