<template>
  <div id="app">
    <my-button @click="alert('点击了按钮')">测试按钮</my-button>
  </div>
</template>

<script>
export default {
  name: "App",
  methods: {
    alert(msg) {
      window.alert(msg);
    },
  },
};
</script>
