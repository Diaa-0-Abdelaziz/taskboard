<template>

    <div class=" max-w-96 text-center px-5 py-3">
        <img :src="emptyNotifycation" class=" w-96 h-72 rounded-sm mx-2" />
        <p class=" text-[#262626] font-bold text-lg mb-2! mt-5!">Empty Notifications</p>
        <span class="text-[#808080] text-[16px] font-normal">“Your notifications are currently
            empty. Stay tuned for updates and announcements
            coming your way soon!"</span>
    </div>
</template>
<script setup>
import emptyNotifycation from '@/assets/images/empty.svg';
</script>

<style scoped></style>