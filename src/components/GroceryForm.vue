<script setup>
import {ref} from 'vue';
import {useRouter} from 'vue-router';
const router = useRouter();

const props = defineProps({
    invStore: {
        type: Object,
    },
});

const localInv = ref({...props.invStore});

const emit = defineEmits(['submit']);

function onSubmit() {
    emit('submit', localInv.value);
    router.push('/groceries/')
}
</script>

<template>
    <div class="bg-white/5 p-3 border-2 border-white/20 rounded-xl">
        <p class="font-semibold mb-3">GroceryForm</p>
        <form @submit.prevent="onSubmit">
            <div class="flex flex-col gap-2 items-start w-100">
                <div class="flex gap-4 items-center w-full">
                    <label class="min-w-[60px]">Product</label>
                    <input required class="rounded border-2 border-white/20 w-full px-2" v-model="localInv.name" />
                </div>
                <div class="flex gap-4 items-center w-full">
                    <label class="min-w-[60px]">Actual Amount</label>
                    <input
                        required
                        class="rounded border-2 border-white/20 w-full px-2"
                        type="number"
                        min="0"
                        max="9999"
                        v-model="localInv.actualAmount"
                    />
                </div>
                <div class="flex gap-4 items-center w-full">
                    <label class="min-w-[60px]">Min Amount</label>
                    <input
                        required
                        class="rounded border-2 border-white/20 w-full px-2"
                        type="number"
                        v-model="localInv.minimumAmount"
                    />
                </div>
                <div class="flex w-full gap-2">
                    <button type="button" @click="router.push('/groceries')" class="w-1/2 text-sm bg-red-500">
                        Cancel
                    </button>
                    <button type="submit" class="w-1/2 text-sm">Add</button>
                </div>
            </div>
        </form>
    </div>
</template>
