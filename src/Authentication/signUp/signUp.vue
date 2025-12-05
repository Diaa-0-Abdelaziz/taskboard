<template>
    <div class=" h-full">
        <a-row class=" h-full">
            <a-col :xs="{ span: 24, order: 2 }" :md="{ span: 12, order: 1 }"
                class="  flex justify-center content-center items-center ">
                <div class=" m-auto p-5 max-w-2xl">
                    <p class=" text-[42px] font-bold p-0 mb-2! text-[#262626]">Register Here</p>
                    <p class=" text-[12px] font-normal text-[#808080] mb-10!">We can assign tasks, set deadlines, and
                        track progress effortlessly.
                    </p>
                    <a-form :model="formState" name="basic" class="" autocomplete="off" :labelCol="{ span: 24 }"
                        @finish="onFinish" @finishFailed="onFinishFailed">
                        <a-form-item label="Username" name="username"
                            :rules="[{ required: true, message: 'Please input your username!' }]">
                            <a-input v-model:value="formState.username" size="large" />
                        </a-form-item>

                        <a-form-item label="email" name="email"
                            :rules="[{ required: true, message: 'Please input your email!' }]">
                            <a-input v-model:value="formState.email" size="large" />
                        </a-form-item>

                        <a-form-item label="phone" name="phone"
                            :rules="[{ required: true, message: 'Please input your phone!' }]">
                            <a-input v-model:value="formState.phone" size="large" />
                        </a-form-item>

                        <a-form-item label="Password" name="password"
                            :rules="[{ required: true, message: 'Please input your password!' }]">
                            <a-input-password v-model:value="formState.password" size="large" />
                        </a-form-item>

                        <a-form-item>
                            <a-button type="primary" html-type="submit" :class="[
                                'w-52 py-10',
                                isFormValid ? 'bg-[#262626]! border-[#262626]!' : 'bg-[#808080]! border-[#808080]!'
                            ]">Sign Up</a-button>
                        </a-form-item>
                    </a-form>
                    <div>
                        <p class="text-[18px]">
                            <span class="text-[#808080] ">Have an account?</span>
                            <span class="text-[#262626] font-bold">Login Now</span>
                        </p>
                    </div>
                </div>

            </a-col>
            <a-col :xs="{ span: 24, order: 1 }" :md="{ span: 12, order: 2 }" class=" p-6">
                <div
                    class="bg-[url('../assets/images/register.png')] bg-cover bg-center bg-no-repeat h-full rounded-3xl flex  justify-center items-end overflow-hidden">
                    <div class=" h-fit w-10/12  mx-30! my-10 backdrop-blur-md  bg-white/30 rounded-3xl">
                        <div class="flex justify-end gap-4 mt-4 me-4 end-0 ">
                            <!-- Previous -->
                            <button @click="$refs.carousel.prev()"
                                class="w-6 h-6 flex items-center justify-center rounded-full border border-white transition cursor-pointer">
                                <arrow-left-outlined class="text-[14px] text-white!" />
                            </button>

                            <!-- Next -->
                            <button @click="$refs.carousel.next()"
                                class="w-6 h-6 flex items-center justify-center rounded-full border border-white transition cursor-pointer">
                                <arrow-right-outlined class="text-[14px] text-white!" />
                            </button>
                        </div>
                        <a-carousel ref="carousel" arrows :dots="false">
                            <template #prevArrow>
                                <div class="hidden"></div>
                            </template>
                            <template #nextArrow>
                                <div class="hidden"></div>
                            </template>
                            <div>
                                <div>
                                    <div
                                        class="text-start p-4 2xl:p-6 flex flex-col gap-2 max-w-full 2xl:max-w-xl mx-auto text-balance">
                                        <a-rate v-model:value="rate" allow-half />

                                        <p class="text-lg lg:text-xl 2xl:text-2xl font-bold text-white leading-snug">
                                            "The dashboard tool streamlined our task management effortlessly. Assigning,
                                            tracking, and completing tasks has never been easier!"
                                        </p>

                                        <p class="text-[16px] 2xl:text-[20px] font-bold text-white mb-0!">Kathryn Murphy
                                        </p>
                                        <p class="font-normal text-[12px] 2xl:text-[14px] text-white">Marketing
                                            Coordinator</p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div>
                                    <div
                                        class="text-start p-4 2xl:p-6 flex flex-col gap-2 max-w-full 2xl:max-w-xl mx-auto text-balance">
                                        <a-rate v-model:value="rate" allow-half />

                                        <p class="text-lg lg:text-xl 2xl:text-2xl font-bold text-white leading-snug">
                                            "The dashboard tool streamlined our task management effortlessly. Assigning,
                                            tracking, and completing tasks has never been easier!"
                                        </p>

                                        <p class="text-[16px] 2xl:text-[20px] font-bold text-white mb-0!">Kathryn Murphy
                                        </p>
                                        <p class="font-normal text-[12px] 2xl:text-[14px] text-white">Marketing
                                            Coordinator</p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div>
                                    <div
                                        class="text-start p-4 2xl:p-6 flex flex-col gap-2 max-w-full 2xl:max-w-xl mx-auto text-balance">
                                        <a-rate v-model:value="rate" allow-half />

                                        <p class="text-lg lg:text-xl 2xl:text-2xl font-bold text-white leading-snug">
                                            "The dashboard tool streamlined our task management effortlessly. Assigning,
                                            tracking, and completing tasks has never been easier!"
                                        </p>

                                        <p class="text-[16px] 2xl:text-[20px] font-bold text-white mb-0!">Kathryn Murphy
                                        </p>
                                        <p class="font-normal text-[12px] 2xl:text-[14px] text-white">Marketing
                                            Coordinator</p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div>
                                    <div
                                        class="text-start p-4 2xl:p-6 flex flex-col gap-2 max-w-full 2xl:max-w-xl mx-auto text-balance">
                                        <a-rate v-model:value="rate" allow-half />

                                        <p class="text-lg lg:text-xl 2xl:text-2xl font-bold text-white leading-snug">
                                            "The dashboard tool streamlined our task management effortlessly. Assigning,
                                            tracking, and completing tasks has never been easier!"
                                        </p>

                                        <p class="text-[16px] 2xl:text-[20px] font-bold text-white mb-0!">Kathryn Murphy
                                        </p>
                                        <p class="font-normal text-[12px] 2xl:text-[14px] text-white">Marketing
                                            Coordinator</p>
                                    </div>
                                </div>
                            </div>
                        </a-carousel>


                    </div>
                </div>
            </a-col>
        </a-row>
    </div>
</template>
<script setup>
import { computed, reactive, ref } from 'vue';
const rate = ref(5);
const formState = reactive({
    username: '',
    email: '',
    phone: '',
    password: '',
    remember: true,
});
const onFinish = values => {
    console.log('Success:', values);
};
const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
};
const isFormValid = computed(() => {
    return (
        formState.username ||
        formState.email ||
        formState.phone ||
        formState.password
    );
});
</script>
<style scoped>
/* For demo */
:deep(.slick-slide) {
    display: flex;
    align-items: center;
    justify-content: center;
    height: auto;
    overflow: visible;
}

:deep(.slick-arrow.custom-slick-arrow) {
    width: 25px;
    height: 25px;
    font-size: 25px;
    color: #fff;
    background-color: rgba(31, 45, 61, 0.11);
    transition: ease all 0.3s;
    opacity: 0.3;
    z-index: 1;
}

:deep(.slick-arrow.custom-slick-arrow:before) {
    display: none;
}

:deep(.slick-arrow.custom-slick-arrow:hover) {
    color: #fff;
    opacity: 0.5;
}

:deep(.slick-slide h3) {
    color: #fff;
}

.ant-input {
    padding: 10px !important;
}

:deep(.ant-input-password) {
    padding: 10px !important;
}

:deep(.ant-form-item-label) {
    display: flex;
    align-items: center;
}

.ant-btn {
    padding: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 700;
}
</style>