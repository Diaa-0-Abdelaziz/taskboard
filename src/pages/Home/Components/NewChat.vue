<template>
    <div class="bg-white rounded-lg p-5 mt-12 shadow">
        <h3 class="font-bold text-[20px] text-[#262626]">NewChat</h3>

        <div class="grid grid-cols-1 gap-4 mt-4">

            <div v-for="(card, index) in cards" :key="index"
                class=" overflow-hidden border-b-2 my-2 flex justify-between  border-gray-100 rounded-lg px-3 pt-4 pb-2">

                <div class="flex gap-5">

                    <img :src="card.icon" class=" w-16 h-16 rounded-lg mx-2" />


                    <div>
                        <p class="text-[#262626] font-bold text-[18px] mb-0!">{{ card.value }}</p>
                        <span class="text-[#808080] font-normal text-[12px]">{{ card.title }}</span>
                    </div>
                </div>
                <span class="text-[#808080] font-normal text-[12px] w-20">{{ card.time }}</span>
            </div>

        </div>
    </div>
</template>

<script setup>
import picture from '@/assets/images/user1.png';
const cards = [
    {
        title: "Hey, have you seen the latest updates on our project design?",
        value: "Annette Black",
        icon: picture,
        time: "06:00 pm"
    },
    {
        title: "Definitely! And the color scheme they chose adds a nice touch ...",
        value: "Courtney Henry",
        icon: picture,
        time: "09:00 pm"
    },
    {
        title: "Hey, have you seen the latest updates on our project design?",
        value: "Robert Fox",
        icon: picture,
        time: "11:00 am"

    },
    {
        title: "Definitely! And the color scheme they chose adds a nice touch ...",
        value: "Devon Lane",
        icon: picture,
        time: "13:00 pm"

    },
];
</script>