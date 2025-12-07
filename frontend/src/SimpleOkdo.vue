<template>
  <div class="simple">
    <h1>Hallo OKdo! 🎯</h1>
    <p>Diese Vue-Datei läuft auf deinem OKdo Rock-4C-Plus!</p>
    <p>IP: 100.70.231.67</p>

    <button @click="count++">Klick: {{ count }}</button>

    <div v-if="count > 3" class="success">
      ✅ Super! Vue.js Reactivity funktioniert!
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<style>
.simple {
  text-align: center;
  padding: 50px;
  font-family: Arial, sans-serif;
}
h1 {
  color: #42b983;
}
button {
  padding: 10px 20px;
  font-size: 18px;
  margin: 20px;
}
.success {
  color: green;
  font-weight: bold;
  margin-top: 20px;
}
</style>
