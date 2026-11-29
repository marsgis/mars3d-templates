/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, any>
  export default component
}

declare global {
  interface Window {
    // 由 index.html 中静态引入的 mars3d.js 暴露
    mars3d: any
    electron: any
    api: any
  }
}

export {}
