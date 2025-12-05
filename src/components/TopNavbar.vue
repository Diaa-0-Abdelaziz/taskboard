<template>
    <div class=" bg-white p-4 rounded-lg!">
        <div class=" grid grid-cols-3">
            <div class=" col-span-1 2xl:col-span-2">
                <a-select v-model:value="value" show-search size="large" :filter-option="false" @search="onSearch"
                    style="width: 100%;">
                    <template #suffixIcon>
                        <SearchOutlined class="text-gray-400! text-lg" />
                    </template>
                    <a-select-option key="category" value="category" disabled>
                        Suggested Tasks
                    </a-select-option>
                    <a-select-option v-for="item in filteredOptions" :key="item" :value="item">
                        {{ item }}
                    </a-select-option>
                </a-select>

            </div>
            <div class="col-span-2 2xl:col-span-1">
                <div class=" flex flex-row items-end justify-end">
                    <a-button class=" bg-[#262626]! border-0 text-white! rounded-lg mx-2">
                        <template #icon>
                            <FormOutlined />
                        </template>
                        Create New Task
                    </a-button>

                    <a-popover placement="bottomRight">
                        <template #content>
                            <Notifications />
                        </template>
                        <template #title>
                            <span class="text-[#262626] font-bold text-2xl">Notification</span>
                        </template>
                        <div
                            class="border w-14 h-14 border-gray-200 rounded-lg flex items-center justify-center cursor-pointer mx-2">
                            <a-badge dot>
                                <BellOutlined class="text-[23px]" />
                            </a-badge>
                        </div>
                    </a-popover>
                    <img :src="picture" class=" w-14 h-14 rounded-sm mx-2" />
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import picture from '../assets/images/userimage.png';
import Notifications from './Notifications.vue';

const value = ref("");
const filteredOptions = ref([
    "Create new task",
    "Update task",
    "Delete task",
    "Assign task",
    "View task details",
]);

const placeholderText = ref("Suggested Tasks");

const onFocus = (e) => {
    placeholderText.value = "";
};

const onBlur = (e) => {
    if (!value.value) placeholderText.value = "Suggested Tasks";
};

const onSearch = (val) => {
    if (!val) {
        filteredOptions.value = [
            "Create new task",
            "Update task",
            "Delete task",
            "Assign task",
            "View task details",
        ];
    } else {
        filteredOptions.value = filteredOptions.value.filter((o) =>
            o.toLowerCase().includes(val.toLowerCase())
        );
    }
};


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

:deep(.ant-select-selector) {
    padding: 25px !important;
    display: flex;
    align-items: center;
}

:deep(.ant-select-selection-search) {
    display: flex;
    align-items: center;
}

.ant-select-selection-placeholder {
    opacity: 1 !important;
    color: #9ca3af !important;
    /* text-gray-400 */
}
</style>