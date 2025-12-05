<template>
    <div class="bg-white rounded-lg mt-10 p-5 shadow">
        <div class=" flex justify-between">
            <h3 class="font-bold text-[20px] text-[#262626]">ResentlyVisit</h3>
            <span class=" text-[#C6C6C6] font-bold text-[16px]">See board</span>
        </div>

        <div class="grid grid-cols-3 gap-4 mt-4">

            <div v-for="(card, index) in cards" :key="index"
                class=" relative overflow-hidden rounded-2xl p-3 bg-white border-2 border-gray-200">
                <div
                    class=" shadow flex items-center justify-center w-8 h-8 rounded-[50%] bg-white absolute z-10 right-0 m-2 cursor-pointer">
                    <HeartOutlined class=" text-[#262626]" />
                </div>
                <!-- Background image -->
                <div class="overflow-hidden max-h-40 rounded-2xl bg-gray-100 mb-5">
                    <img :src="card.image" class="transform scale-200 ms-35 mt-28" />
                </div>

                <!-- Icon Circle -->
                <div class="mb-5 w-fit py-2 px-5 flex items-center justify-center rounded-[5px]"
                    :class="[card.badgeBg, card.badgeCl]">
                    <!-- <component :is="card.icon" class="text-white!" /> -->
                    {{ card.badge }}
                </div>

                <!-- Texts -->
                <div>
                    <p class="text-[#262626] font-bold text-2xl mb-0!">{{ card.value }}</p>
                    <span class="text-[#808080] font-normal text-[14px]">{{ card.title }}</span>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import resent from '@/assets/images/resent.png';

import {
    AimOutlined,
    CalendarOutlined,
    FireOutlined,
    SyncOutlined
} from '@ant-design/icons-vue';

const cards = [
    {
        title: "iscover a seamless blend of creativity and efficiency ",
        value: "Website design",
        image: resent,
        icon: AimOutlined,
        badgeBg: "bg-[#F0F0F0]",
        badgeCl: "text-[#C6C6C6]",
        badge: "Design project"
    },
    {
        title: "iscover a seamless blend of creativity and efficiency ",
        value: "SEO project 2024",
        image: resent,
        icon: CalendarOutlined,
        badgeBg: "bg-[#E8FCE5]",
        badgeCl: "text-[#18C309]",
        badge: "Business Project"
    },
    {
        title: "iscover a seamless blend of creativity and efficiency ",
        value: "Plan in 2024",
        image: resent,
        icon: FireOutlined,
        badgeBg: "bg-[#FDF2FA]",
        badgeCl: "text-[#C3098F]",
        badge: "Personal Project"
    },
];
</script>