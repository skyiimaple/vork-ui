import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import 'vork-ui/style.css'
import './custom.css'
import DemoBox from '../components/DemoBox.vue'
import GlobalOverlays from '../components/GlobalOverlays.vue'
import IconGallery from '../components/IconGallery.vue'
import TokenPalette from '../components/TokenPalette.vue'

const theme: Theme = {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(GlobalOverlays),
    })
  },
  enhanceApp({ app }) {
    app.component('DemoBox', DemoBox)
    app.component('TokenPalette', TokenPalette)
    app.component('IconGallery', IconGallery)
  },
}

export default theme
