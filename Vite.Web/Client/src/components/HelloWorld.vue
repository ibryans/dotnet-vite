<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div class="card">
    <button type="button" @click="count++">count is {{ count }}</button>
    <p>
      Edite o  <code>components/HelloWorld.vue</code> para testar o Hot Reload
    </p>
  </div>
  <p class="read-the-docs">
    Teste
  </p>
</template>

<style scoped>
@import "../sass/home.scss";
</style>
