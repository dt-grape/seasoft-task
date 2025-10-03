<script setup lang="ts">
import AccountsForm from './components/AccountsForm.vue';
</script>

<template>
  <div id="app">
    <AccountsForm />
  </div>
</template>

<style scoped>
#app {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}
</style>
