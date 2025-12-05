<template>
    <div class="bg-white rounded-lg p-5 shadow">
        <h3 class="font-bold text-[20px] text-[#262626]">UrgentlyTask</h3>
        <ul>
            <li v-for="(project, index) in projects" :key="index" class="flex justify-between items-center my-2">
                <span class="me-10 font-bold text-[#262626]">{{ project.name }}</span>
                <a-progress :percent="project.percent" :size="[100, 15]" :stroke-color="{
                    '0%': '#262626',
                    '100%': '#262626',
                }" />
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const projects = ref([
    { name: 'Project1', percent: 100 },
    { name: 'Project2', percent: 70 },
    { name: 'Project3', percent: 50 },
    { name: 'Project4', percent: 20 },
]);
</script>
