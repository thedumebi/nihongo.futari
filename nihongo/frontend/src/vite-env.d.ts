/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

/** The commit this bundle was built from (first 7 characters), or "dev". Set in vite.config. */
declare const __BUILD_ID__: string
/** When this bundle was built, as an ISO timestamp. Set in vite.config. */
declare const __BUILD_TIME__: string

declare module '*.vue' {
  import type { DefineComponent } from 'vue'

  const component: DefineComponent<object, object, any>
  export default component
}
