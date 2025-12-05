<script setup>
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import Layout from './Layout/Layout.vue';
</script>

<template>
  <!-- <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header> -->

  <!-- <RouterView /> -->
  <Layout />
  <!-- <div>
    <a-row :gutter="2">
      <a-col :span="12">
        <div>col-8</div>
      </a-col>
      <a-col :span="12">
        <div>col-8</div>
      </a-col>
      <a-col :span="12">
        <div>col-8</div>
      </a-col>
    </a-row>
    <a-space>
      <a-button type="primary" loading>Loading</a-button>
      <a-button type="primary" size="small" loading>Loading</a-button>
    </a-space>
  </div> -->
</template>

<style scoped></style>
