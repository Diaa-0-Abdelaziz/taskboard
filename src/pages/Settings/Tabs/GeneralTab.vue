<template>
    <div class="p-6 bg-white rounded-xl shadow-lg">

        <!-- TITLE -->
        <h3 class="text-2xl font-bold mb-6 text-gray-800">
            Business Settings
        </h3>

        <div class="grid grid-cols-6 gap-6">

            <!-- LEFT SIDE (LOGO) -->
            <div class="col-span-2">
                <div class="bg-gray-50 p-4 rounded-xl shadow-sm">

                    <h4 class="font-semibold mb-4 text-gray-700">
                        Branding
                    </h4>

                    <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-gray-500 transition"
                        @click="selectFile">
                        <input ref="fileInput" type="file" class="hidden" @change="handleUpload" />

                        <img v-if="form.logoPreview" :src="form.logoPreview"
                            class="w-20 h-20 mx-auto mb-3 rounded-full object-cover" />

                        <p class="text-gray-500">
                            Click to upload logo
                        </p>
                    </div>
                </div>
            </div>

            <!-- RIGHT SIDE -->
            <div class="col-span-4 space-y-6">

                <!-- BUSINESS INFO -->
                <div class="bg-gray-50 p-5 rounded-xl shadow-sm">
                    <h4 class="font-semibold mb-4 text-gray-700">
                        Business Info
                    </h4>

                    <a-form layout="vertical">
                        <a-form-item label="Business Name">
                            <a-input v-model:value="form.name" />
                        </a-form-item>

                        <a-form-item label="Email">
                            <a-input v-model:value="form.email" />
                        </a-form-item>

                        <a-form-item label="Phone">
                            <a-input v-model:value="form.phone" />
                        </a-form-item>
                    </a-form>
                </div>

                <!-- LOCALIZATION -->
                <div class="bg-gray-50 p-5 rounded-xl shadow-sm">
                    <h4 class="font-semibold mb-4 text-gray-700">
                        Localization
                    </h4>

                    <a-form layout="vertical">
                        <a-form-item label="Language">
                            <a-select v-model:value="form.language">
                                <a-select-option value="ar">Arabic</a-select-option>
                                <a-select-option value="en">English</a-select-option>
                            </a-select>
                        </a-form-item>

                        <a-form-item label="Currency">
                            <a-input v-model:value="form.currency" placeholder="EGP" />
                        </a-form-item>
                    </a-form>
                </div>

                <!-- FEATURES -->
                <div class="bg-gray-50 p-5 rounded-xl shadow-sm">
                    <h4 class="font-semibold mb-4 text-gray-700">
                        Business Features
                    </h4>

                    <div class="grid grid-cols-2 gap-4">
                        <a-checkbox v-model:checked="form.enable_reservations">
                            Reservations
                        </a-checkbox>

                        <a-checkbox v-model:checked="form.enable_orders">
                            Orders
                        </a-checkbox>

                        <a-checkbox v-model:checked="form.auto_accept_orders">
                            Auto Accept Orders
                        </a-checkbox>

                        <a-checkbox v-model:checked="form.allow_cancellation">
                            Allow Cancellation
                        </a-checkbox>
                    </div>
                </div>

                <!-- SAVE BUTTON -->
                <div class="flex justify-end">
                    <a-button type="primary" size="large" class="px-8" @click="save">
                        Save Changes
                    </a-button>
                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";
import { message } from "ant-design-vue";

const form = ref({
    name: "",
    email: "",
    phone: "",
    language: "ar",
    currency: "EGP",
    enable_reservations: true,
    enable_orders: true,
    auto_accept_orders: false,
    allow_cancellation: true,
    logo: null,
    logoPreview: null,
});

const fileInput = ref(null);

const selectFile = () => {
    fileInput.value.click();
};

const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    form.value.logo = file;
    form.value.logoPreview = URL.createObjectURL(file);
};

const save = () => {
    console.log("Business Settings:", form.value);
    message.success("Saved successfully ✅");
};
</script>