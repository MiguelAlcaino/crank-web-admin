// vue3-apexcharts does not expose its typings through package.json "exports", so they cannot be
// resolved with `moduleResolution: bundler`. Its default export is the chart component (with an
// `install` the app no longer uses): WorkoutSummaryChart loads it on demand, so the ~520 kB of
// ApexCharts stay out of the main bundle.
declare module 'vue3-apexcharts' {
  import type { DefineComponent } from 'vue'

  const VueApexCharts: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default VueApexCharts
}
