<template>
    <div class="p-6 min-h-screen">

        <!-- TITLE -->
        <h1 class="text-2xl font-bold mb-6">Calendar Project</h1>

        <!-- HEADER -->
        <div class="bg-gray-100 rounded-xl p-4  mb-2.5 flex items-center justify-between shadow-sm">

            <!-- Left Section -->
            <div class="flex items-center gap-6">

                <!-- Title + Date -->
                <div>
                    <h3 class="text-lg font-semibold text-gray-800">Design Team</h3>
                    <p class="text-sm text-gray-500">
                        Created <span class="font-medium text-gray-700">Feb 23, 2024</span>
                    </p>
                </div>

                <!-- Divider -->
                <div class="w-px h-10 bg-gray-300"></div>

                <!-- Avatars -->
                <a-avatar-group :max-count="3">
                    <a-avatar src="https://i.pravatar.cc/40?img=1" />
                    <a-avatar src="https://i.pravatar.cc/40?img=2" />
                    <a-avatar src="https://i.pravatar.cc/40?img=3" />
                    <a-avatar src="https://i.pravatar.cc/40?img=4" />
                </a-avatar-group>

                <!-- Add Member Button -->
                <a-button class="flex items-center gap-2 rounded-lg border border-gray-300 text-gray-700 px-4 py-2">
                    <template #icon>

                        <plus-circle-outlined class=" text-lg  text-gray-700" />

                    </template>
                    Add New Member
                </a-button>
            </div>

            <!-- Right Section -->
            <div class="flex items-center gap-2 text-gray-600">
                <span class="text-lg"><lock-outlined /></span>
                <span class="text-sm">Private</span>
            </div>

        </div>
        <div class="grid grid-cols-12 gap-6">

            <!-- CALENDAR -->
            <div class="col-span-9 bg-white rounded-xl p-4 shadow-sm">

                <a-calendar v-model:value="value">

                    <!-- CUSTOM CELL -->
                    <template #dateCellRender="{ current }">
                        <div class="space-y-1">
                            <div v-for="task in getTasks(current)" :key="task.id"
                                class="text-[10px] px-1 py-0.5 rounded text-white truncate" :class="task.color">
                                {{ task.title }}
                            </div>
                        </div>
                    </template>

                </a-calendar>

            </div>

            <!-- SIDEBAR -->
            <div class="col-span-3 bg-white rounded-xl p-5 shadow-sm">

                <h3 class="font-semibold mb-4">Today's Task</h3>

                <!-- <button class="bg-black text-white px-4 py-1 rounded-lg text-sm mb-4">
                    Finish Task
                </button> -->

                <div class="space-y-4">
                    <div v-for="task in todayTasks" :key="task.id" class="flex items-start gap-3">
                        <input type="checkbox" />

                        <div>
                            <p class="font-medium text-sm">{{ task.title }}</p>
                            <p class="text-gray-400 text-xs">
                                {{ task.desc }}
                            </p>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";
import dayjs from "dayjs";
import { LockOutlined } from "@ant-design/icons-vue";

/* SELECTED DATE */
const value = ref(dayjs());

/* TASKS (Mock) */
const tasks = ref([
    { id: 1, date: "2026-03-10", title: "Task 1", color: "bg-green-400" },
    { id: 2, date: "2026-03-10", title: "Task 2", color: "bg-orange-400" },
    { id: 3, date: "2026-03-15", title: "Task 3", color: "bg-red-400" },
]);

/* GET TASKS PER DAY */
const getTasks = (date) => {
    return tasks.value.filter(
        (task) => task.date === date.format("YYYY-MM-DD")
    );
};

/* SIDEBAR TASKS */
const todayTasks = ref([
    {
        id: 1,
        title: "Task 3",
        desc: "guidelines regarding color contrast...",
    },
    {
        id: 2,
        title: "Task 4",
        desc: "guidelines regarding color contrast...",
    },
]);
</script>