<template>
    <div class="bg-white rounded-lg shadow-sm p-2   my-5">
        <h2 class="text-lg font-bold text-[20px] mb-4 ms-2 text-[#262626]">2024 Performance</h2>
        <div class=" h-64">
            <Line :data="chartData" :options="chartOptions" />
        </div>
    </div>
</template>

<script setup>
import { Line } from 'vue-chartjs'
import {
    Chart,
    LineElement,
    PointElement,
    LinearScale,
    Title,
    CategoryScale
} from 'chart.js'

Chart.register(LineElement, PointElement, LinearScale, Title, CategoryScale)

const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
        {
            label: 'Main',
            data: [2.5, 3.2, 4.3, 2.8, 2.3],
            borderColor: '#000',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 0
        },
        {
            label: 'Secondary',
            data: [2.2, 2.8, 3.1, 3.4, 2.6],
            borderColor: '#bfbfbf',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 0
        }
    ]
}

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false }
    },
    scales: {
        y: {
            min: 1,
            max: 5,
            ticks: { stepSize: 1 }
        },
        x: {
            grid: {
                display: false
            }
        }
    }
}
</script>

<style scoped></style>
