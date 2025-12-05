<template>
    <div class="">
        <h3 class="font-bold text-[32px] ms-2 text-[#262626]">Account</h3>

        <div class=" my-10">
            <img :src="notFound" class=" w-full rounded-sm" />
        </div>
        <div class="grid grid-cols-6 gap-7">
            <div class=" col-span-2">
                <PersonalPicture />
                <PerformanceChart />
            </div>
            <div class="col-span-4">
                <Form />
            </div>
        </div>
    </div>
</template>

<script setup>
import notFound from '@/assets/images/Frame.svg';
import PersonalPicture from './personalPicture.vue';
import PerformanceChart from './PerformanceChart.vue';
import Form from './Form.vue';
</script>