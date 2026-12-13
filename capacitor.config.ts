import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'org.volt.app',
  appName: 'Volt',
  webDir: 'build', // the static SvelteKit build, the same one the website serves
  plugins: {
    // Edge to edge on Android too: the page pads itself with env(safe-area-inset-*) (viewport-fit=cover in app.html).
    // style names the background: LIGHT gives dark text and icons, on iOS as well despite the typings' comment.
    SystemBars: { insetsHandling: 'native', initialViewportFitValueHint: 'cover', style: 'LIGHT' },
  },
}

export default config
