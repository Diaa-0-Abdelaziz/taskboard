<template>
    <div class="p-6 bg-white rounded-xl shadow-lg">

        <!-- TITLE -->
        <h2 class="text-2xl font-bold mb-6 text-gray-800">Upload Excel File</h2>

        <!-- UPLOAD BOX -->
        <div class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-500 transition cursor-pointer"
            @click="selectFile">
            <input ref="fileInput" type="file" accept=".xlsx,.xls" class="hidden" @change="handleFileUpload" />

            <p class="text-gray-600 text-lg">Click to upload Excel file</p>
            <p class="text-gray-400 text-sm">Supports .xlsx / .xls</p>
        </div>

        <!-- TABLE -->
        <div v-if="tableData.length" class="mt-8">
            <a-table :columns="columns" :data-source="tableData" bordered :pagination="{ pageSize: 10 }" row-key="ID"
                class="shadow-md rounded-lg" />
        </div>

    </div>
</template>

<script setup>
import { ref } from "vue";
import * as XLSX from "xlsx";

const fileInput = ref(null);
const tableData = ref([]);
const columns = ref([]);

const selectFile = () => {
    fileInput.value.click();
};

const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        const jsonData = XLSX.utils.sheet_to_json(sheet);

        tableData.value = jsonData;
        console.log("Excel Data:", jsonData);
        columns.value = Object.keys(jsonData[0]).map((key) => ({
            title: key,
            dataIndex: key,
            key,
            ellipsis: true,
        }));
    };

    reader.readAsArrayBuffer(file);
};
</script>

<style scoped>
:deep(.ant-table) {
    border-radius: 10px !important;
    overflow: hidden !important;
}
</style>
