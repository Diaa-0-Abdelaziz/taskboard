<template>
    <a-card :style="{ backgroundColor: bgColor }" class="rounded-xl">
        <p class="text-sm font-medium mb-2">{{ title }}</p>
        <h3 class="text-lg font-bold">{{ count }}/{{ total }} Task</h3>
    </a-card>
</template>

<script setup>
const props = defineProps({
    title: String,
    count: Number,
    total: Number,
    color: String,
})

const colors = {
    green: '#E9F7EF',
    blue: '#E8F4FD',
    purple: '#F3E8FD',
    orange: '#FFF1E6',
}
const bgColor = colors[props.color] || '#F9FAFB'
</script>
