<template>
    <div class=" max-w-56 flex flex-col items-center">
        <div class="flex items-center gap-2 px-4 py-3 mb-10 bg-white w-full shadow  rounded-[5px]">
            <img :src="logo" class="w-7 h-7" />
            <span class="font-semibold text-lg">Taskboard</span>
        </div>
        <a-menu class=" p-3! rounded-[5px]" id="dddddd" v-model:openKeys="openKeys" v-model:selectedKeys="selectedKeys"
            mode="inline" :items="items" @click="handleClick"></a-menu>

        <div class=" p-6 bg-white mt-5">
            <p class=" text-[18px] font-bold text-[#262626]">Upgrade your plan</p>
            <p class=" text-[#808080] text-[12px] font-normal">Upgrade your plan today to unlock a world of enhanced
                features</p>
            <a-button class=" bg-[#262626]! border-0 text-white! rounded-lg">
                <template #icon>
                    <RightOutlined />
                </template>
                See plans
            </a-button>
        </div>
    </div>
</template>
<script setup>
import { reactive, ref, watch, h } from 'vue';
import { useRouter, useRoute } from 'vue-router';

import {
    HomeOutlined,
    AppstoreOutlined,
    MessageOutlined,
    CalendarOutlined,
    FileTextOutlined,
    UserOutlined,
    SettingOutlined,
} from '@ant-design/icons-vue';

import logo from '@/assets/images/logo.svg';

function getItem(label, key, icon, children, type) {
    return { key, icon, children, label, type };
}

const router = useRouter();
const route = useRoute();

const selectedKeys = ref([route.path]);
const openKeys = ref([]);

watch(
    () => route.path,
    (newPath) => {
        selectedKeys.value = [newPath];
    }
);

const handleClick = (item) => {
    router.push(item.key);
};

const items = reactive([
    getItem('Menu', 'g1', null, [
        getItem('Home', '/', () => h(HomeOutlined)),
        getItem('Board', '/board', () => h(AppstoreOutlined)),
        getItem('Chat', '/chat', () => h(MessageOutlined)),
        getItem('Calendar', '/calendar', () => h(CalendarOutlined)),
        getItem('Template', '/template', () => h(FileTextOutlined)),
    ], 'group'),

    getItem('Account', 'g2', null, [
        getItem('Account', '/account', () => h(UserOutlined)),
        getItem('Settings', '/settings', () => h(SettingOutlined)),
    ], 'group'),
]);
</script>

<style scoped>
.ant-btn {
    padding: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 700;
}

:deep(.ant-menu-item.ant-menu-item-selected) {
    background: #262626 !important;
    color: #fff !important;
    font-size: 16px;
    font-weight: 700;
}

:deep(.ant-menu-item) {
    color: #808080;
    font-weight: 400;
    font-size: 16px;
    margin-bottom: 20px;

}
</style>