<template>
    <div class="bg-white rounded-lg p-5 shadow">
        <h3 class="font-bold text-[20px] text-[#262626]">MyTask</h3>

        <div class="grid grid-cols-4 gap-4 mt-4">

            <div v-for="(card, index) in cards" :key="index" class="relative overflow-hidden rounded-lg p-3"
                :class="card.bg">
                <!-- Background image -->
                <img :src="card.image" class="w-20 h-20 absolute -top-1 -right-1 rounded-sm" />

                <!-- Icon Circle -->
                <div class="mb-5 w-[42px] h-[42px] flex items-center justify-center rounded-[50%]" :class="card.iconBg">
                    <component :is="card.icon" class="text-white!" />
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
import stars1 from '@/assets/images/stars1.svg';
import stars2 from '@/assets/images/stars2.svg';
import Vector1 from '@/assets/images/Vector1.svg';
import Vector2 from '@/assets/images/Vector2.svg';

import {
    AimOutlined,
    CalendarOutlined,
    FireOutlined,
    SyncOutlined
} from '@ant-design/icons-vue';

const cards = [
    {
        title: "Priority Task",
        value: "23/34 Task",
        image: stars1,
        icon: AimOutlined,
        bg: "bg-[#F3F8ED]",
        iconBg: "bg-[#7FAF45]"
    },
    {
        title: "Upcoming Task",
        value: "3/34 Task",
        image: Vector1,
        icon: CalendarOutlined,
        bg: "bg-[#E6F7FF]",
        iconBg: "bg-[#D2D2D2]"
    },
    {
        title: "Overdue Task",
        value: "10/34 Task",
        image: stars2,
        icon: FireOutlined,
        bg: "bg-[#E4E6FF]",
        iconBg: "bg-[#4E5AF8]"
    },
    {
        title: "Pending Task",
        value: "2/34 Task",
        image: Vector2,
        icon: SyncOutlined,
        bg: "bg-[#FFDCCD]",
        iconBg: "bg-[#FA4D35]"
    }
];
</script>
