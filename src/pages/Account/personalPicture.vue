<template>
    <div class="bg-white rounded-lg p-2  my-5 shadow">


        <a-upload v-model:file-list="fileList" :before-upload="beforeUpload" list-type="picture-card" :max-count="1"
            @preview="handlePreview" class="flex text-center items-center">
            <div v-if="fileList.length === 0"
                class="flex flex-col items-center justify-center cursor-pointer overflow-hidden">
                <plus-outlined class="text-gray-500 text-2xl" />
                <span class="text-gray-500 text-sm mt-1">Upload</span>
            </div>
        </a-upload>

        <a-modal :open="previewVisible" :footer="null" @cancel="handleCancel">
            <img alt="Profile" class="w-full" :src="previewImage" />
        </a-modal>
        <div class="text-center">
            <h3 class="font-bold text-[24px] mb-1! text-[#262626]">Laura Cintiya</h3>
            <span class="text-[#808080] font-normal text-[16px]">Laura@site.com</span>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { PlusOutlined } from '@ant-design/icons-vue';

const fileList = ref([]);

const previewVisible = ref(false);
const previewImage = ref('');

const beforeUpload = () => false;

const handleCancel = () => {
    previewVisible.value = false;
};

const getBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
    });
};

const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
        file.preview = await getBase64(file.originFileObj);
    }
    previewImage.value = file.url || file.preview;
    previewVisible.value = true;
};
</script>
<style>
.ant-upload {
    border-radius: 50% !important;
    overflow: hidden;
    display: flex;
    justify-content: center;
}

.ant-upload-list-item.ant-upload-list-item-undefined {
    border-radius: 50% !important;
    overflow: hidden;
    display: flex;
    justify-content: center;
}

.ant-upload-list-item-image,
.ant-upload-list-item-thumbnail {
    position: absolute !important;
}

.ant-upload-list-item::before {
    position: absolute !important;
    width: 100% !important;
    height: 100% !important;
}

.ant-modal-close-x {
    display: flex !important;
    width: 25px;
    height: 25px;
    padding: 2px;
    justify-content: center !important;
    align-items: center !important;
    border-radius: 50%;
    overflow: hidden;
}

.ant-modal-close svg {
    fill: #262626 !important;
}

.ant-modal-close {
    top: 2px !important;
    inset-inline-end: 3px !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
}
</style>