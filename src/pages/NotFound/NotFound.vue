<template>

    <div class=" max-w-200 m-auto text-center px-5 py-3">
        <img :src="notFound" class=" w-full rounded-sm mx-2" />
        <p class="text-[#262626] font-bold text-lg mb-2! mt-5!">Page Not Found</p>
        <span class="text-[#808080] text-[16px] font-normal">
            “The page you are looking for doesn’t exist or may have been moved. Please check the URL and try again.”
        </span>
    </div>
</template>
<script setup>
import notFound from '@/assets/images/404 error with portals-pana.svg';
</script>

<style scoped></style>