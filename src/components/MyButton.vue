<template>
  <el-button type="primary" @click="handleClick">
    <slot></slot>
  </el-button>
</template>

<script>
export default {
  name: "MyButton", // 组件名，将用作 Vue.component 注册
  methods: {
    handleClick(e) {
      this.$emit("click", e);
    },
  },
};
</script>

<style lang="scss" scoped>
.my-btn {
  display: inline-block;
  padding: 8px 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.my-btn:hover {
  background-color: #359b6b;
}
</style>
