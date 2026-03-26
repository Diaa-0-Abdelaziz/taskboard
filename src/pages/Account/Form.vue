<template>
    <div class="bg-white rounded-lg shadow-sm p-5  my-5">
        <h2 class="text-lg font-bold text-[20px] my-2! text-[#262626]">Account Settings</h2>
        <a-form :model="formState" name="employeeForm" autocomplete="off" @finish="onFinish">
            <a-row :gutter="16" class="my-5">
                <!-- First Name -->
                <a-col :span="12">
                    <a-form-item label="First Name" name="firstName" label-align="top">
                        <a-input v-model:value="formState.firstName" size="large" />
                    </a-form-item>
                </a-col>

                <!-- Last Name -->
                <a-col :span="12">
                    <a-form-item label="Last Name" name="lastName" label-align="top">
                        <a-input v-model:value="formState.lastName" size="large" />
                    </a-form-item>
                </a-col>
            </a-row>

            <a-row :gutter="16" class="my-5">
                <!-- Employee ID -->
                <a-col :span="12">
                    <a-form-item label="Employee ID" name="employeeId" label-align="top">
                        <a-input v-model:value="formState.employeeId" size="large" />
                    </a-form-item>
                </a-col>

                <!-- Position -->
                <a-col :span="12">
                    <a-form-item label="Position" name="position" label-align="top">
                        <a-select v-model:value="formState.position" placeholder="Select position" size="large">
                            <a-select-option value="manager">Manager</a-select-option>
                            <a-select-option value="developer">Developer</a-select-option>
                            <a-select-option value="designer">Designer</a-select-option>
                        </a-select>
                    </a-form-item>
                </a-col>
            </a-row>

            <a-row :gutter="16" class="my-5">
                <!-- Email -->
                <a-col :span="12">
                    <a-form-item label="Email" name="email" label-align="top">
                        <a-input v-model:value="formState.email" size="large" />
                    </a-form-item>
                </a-col>

                <!-- Phone Number -->
                <a-col :span="12">
                    <a-form-item label="Phone Number" name="phone" label-align="top">
                        <a-input v-model:value="formState.phone" size="large" />
                    </a-form-item>
                </a-col>
            </a-row>

            <!-- Submit Button -->
            <a-form-item>
                <a-button type="primary" html-type="submit" size="large" class=" w-fit">
                    Submit
                </a-button>
            </a-form-item>
        </a-form>
    </div>
</template>

<script setup>
import { reactive } from 'vue';

const formState = reactive({
    firstName: 'Laura',
    lastName: 'Cintiya',
    employeeId: '09-6364',
    position: 'designer',
    email: 'lauracintyia@site.com',
    phone: '+6208737445',
});

const onFinish = () => {
    console.log('Form Data:', formState);
};
</script>
<style>
.ant-form-item-row.css-dev-only-do-not-override-1p3hq3p {
    display: block;
}

.ant-btn-primary {
    background-color: #262626;
}

.ant-btn-primary:hover {
    background-color: #5a5a5a !important;
}
</style>
