<template>
    <div class="bg-white rounded-lg p-5 my-12 shadow">
        <h3 class="font-bold text-[20px] text-[#262626]">WorkSpace</h3>

        <div class="grid grid-cols-3 gap-4 mt-4">

            <div v-for="(card, index) in cards" :key="index"
                class=" overflow-hidden border-2 flex gap-5  border-gray-100 rounded-lg px-3 pt-4 pb-2">

                <!-- Icon Circle -->
                <div
                    class="w-[42px] h-[42px] bg-[#F0F0F0] flex items-center justify-center rounded-sm text-[#C6C6C6] font-black text-3xl">
                    {{ card.icon }}
                </div>

                <!-- Texts -->
                <div>
                    <span class="text-[#808080] font-normal text-[14px]">{{ card.title }}</span>
                    <p class="text-[#262626] font-bold text-2xl mb-0!">{{ card.value }}</p>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
const cards = [
    {
        title: "WorkSpace",
        value: "Studio Space",
        icon: "S",
    },
    {
        title: "WorkSpace",
        value: "Team Space",
        icon: "T",
    },
    {
        title: "WorkSpace",
        value: "CO Space",
        icon: "C",

    },
];
</script>