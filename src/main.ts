import { createApp } from 'vue'
import '@fontsource-variable/kufam'
import '@fontsource-variable/readex-pro'
import './styles/main.css'
import App from './App.vue'
import { router } from './router'
import { i18n } from './i18n'
import { applyCatalogOverrides } from './stores/useCatalog'

// admin edits to names, prices and stock apply to the shared catalogue before anything renders
applyCatalogOverrides()

createApp(App).use(i18n).use(router).mount('#app')
