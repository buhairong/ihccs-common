// 导入组件
import MyButton from "./components/MyButton.vue";

// 导入全局样式（如果样式需要用户手动引入，可注释掉）
import "./styles/index.scss";

// 组件列表
const components = [MyButton];

// 插件安装方法
const install = (Vue) => {
  // 注册全局组件
  components.forEach((comp) => {
    Vue.component(comp.name, comp);
  });
};

// 支持 script 标签直接引入（window.Vue 存在时自动安装）
if (typeof window !== "undefined" && window.Vue) {
  install(window.Vue);
}

export default install;

// 支持按需引入
export { MyButton };
