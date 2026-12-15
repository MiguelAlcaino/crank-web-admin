/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CRANK_REST_SERVER_URL: string
  readonly VITE_CRANK_GRAPHQL_SERVER_URL: string
  /** `main` or `kan231` (default), see src/config/backendProfile.ts */
  readonly VITE_BACKEND_PROFILE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// vue-tel-input 8 (Vue 3) ships no type declarations, and @types/vue-tel-input describes the Vue 2
// version (it pulled vue@2 into node_modules).
declare module 'vue-tel-input' {
  import type { DefineComponent } from 'vue'

  export const VueTelInput: DefineComponent<
    Record<string, unknown>,
    Record<string, unknown>,
    unknown
  >
}
