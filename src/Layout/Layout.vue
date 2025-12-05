<template>
    <div class=" mx-10">
        <div class="fixed left-0 top-0 w-64 ml-12 mt-7 z-50">
            <Sidebar />
        </div>

        <div class="fixed top-0 left-64 right-0 mt-7 mx-12 rounded-lg z-50">
            <TopNavbar />
        </div>

        <div class="ml-66 mt-35 mr-2">
            <RouterView />
        </div>
    </div>
</template>

<script setup>
import Sidebar from '@/components/Sidebar.vue';
import TopNavbar from '@/components/TopNavbar.vue';
</script>