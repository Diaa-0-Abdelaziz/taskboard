<template>
    <div class="p-6 bg-white rounded-xl shadow-lg">
        <h3 class="font-bold text-2xl  ms-2 text-[#262626]">privacy policy</h3>
        <div class="">
            <p class=" text-[16px] text-[#808080]">
                Dashboard management is a critical aspect of overseeing organizational performance and making informed
                decisions. A well-designed dashboard consolidates key metrics and data visualizations, providing
                stakeholders with a comprehensive overview of relevant information. Here's a breakdown of four essential
                paragraphs discussing dashboard management tasks:
            </p>
            <a-list item-layout="horizontal" :data-source="data">
                <template #renderItem="{ item }">
                    <a-list-item>
                        <a-list-item-meta description="Dashboard management is a critical aspect of overseeing organizational performance and making informed
                decisions. A well-designed dashboard consolidates key metrics and data visualizations, providing
                stakeholders with a comprehensive overview of relevant information. Here's a breakdown of four essential
                paragraphs discussing dashboard management tasks:">
                            <template #title>
                                <a href="https://www.antdv.com/">{{ item.title }}</a>
                            </template>
                        </a-list-item-meta>
                    </a-list-item>
                </template>
            </a-list>
        </div>
    </div>
</template>
<script setup>
const data = [
    {
        title: 'Dashboard Design and Development',
    },
    {
        title: 'Data Aggregation and Integration:A significant task',
    },
    {
        title: 'Performance Monitoring and Analysis',
    },
];
</script>