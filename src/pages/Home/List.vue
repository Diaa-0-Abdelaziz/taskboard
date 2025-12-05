<template>
    <div class="grid grid-cols-3 gap-7">
        <div class="col-span-2 ">
            <MyTask />
            <ResentlyVisit />
            <WorkSpace />
        </div>
        <div class="col-span-1">
            <UrgentlyTask />
            <NewChat />
        </div>
    </div>
</template>

<script setup>
import MyTask from './Components/MyTask.vue';
import NewChat from './Components/NewChat.vue';
import ResentlyVisit from './Components/ResentlyVisit.vue';
import UrgentlyTask from './Components/UrgentlyTask.vue';
import WorkSpace from './Components/WorkSpace.vue';


</script>