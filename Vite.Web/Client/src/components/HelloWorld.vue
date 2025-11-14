<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div class="card">
    <button type="button" @click="count++">Contador: {{ count }}</button>
    <p>
      Modifique o arquivo <code>components/HelloWorld.vue</code> para testar o Hot Reload
    </p>
  </div>
</template>

<style scoped>
@import "../sass/home.scss";
</style>
