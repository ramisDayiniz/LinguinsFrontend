<template>
  <div id="app">
    <h1>✅ Vue.js auf OKdo!</h1>
    <p>Einfachster Test</p>
    <button @click="count++">Klick: {{ count }}</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<style>
#app {
  text-align: center;
  padding: 50px;
}
</style>
