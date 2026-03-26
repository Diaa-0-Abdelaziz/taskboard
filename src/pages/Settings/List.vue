<template>
    <div class="">
        <h3 class="font-bold text-[32px] ms-2 text-[#262626]">Setting</h3>
        <div class="grid grid-cols-12 gap-7">
            <div class=" col-span-3">
                <a-menu class="p-3! rounded-[5px]" v-model:selectedKeys="selectedKeys" mode="inline" :items="items"
                    @click="onSelectTab" />
            </div>
            <div class="col-span-9">
                <component :is="activeComponent"></component>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, h, computed } from "vue";
import { SettingOutlined, UserOutlined } from "@ant-design/icons-vue";

import GeneralTab from "./Tabs/GeneralTab.vue";
import PrivacyPolicyTab from "./Tabs/PrivacyPolicyTab.vue";
import DataExportTab from "./Tabs/DataExportTab.vue";


// Active tab
const activeTab = ref("general");

// näky in menu
const selectedKeys = ref(["general"]);

function onSelectTab(item) {
    activeTab.value = item.key;
}

// Map tab name → component
const componentsMap = {
    general: GeneralTab,
    privacyPolicy: PrivacyPolicyTab,
    dataExport: DataExportTab,
};

const activeComponent = computed(() => componentsMap[activeTab.value]);

// MENU ITEMS
function getItem(label, key, icon) {
    return { key, icon, label };
}

const items = reactive([
    getItem("General", "general", () => h(SettingOutlined)),
    getItem("Privacy Policy", "privacyPolicy", () => h(UserOutlined)),
    getItem("Data Export", "dataExport", () => h(UserOutlined)),
]);
</script>

<style scoped>
:deep(.ant-menu-item.ant-menu-item-selected) {
    background: #262626 !important;
    color: #fff !important;
    font-weight: 700;
}

:deep(.ant-menu-item) {
    margin-bottom: 12px;
    font-size: 16px;
    color: #808080;
}
</style>