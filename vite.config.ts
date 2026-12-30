import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      // Uma página HTML por serviço, para cada uma ter título e descrição próprios no Google
      input: ['index.html', 'gestante/index.html', 'newborn/index.html', 'infantil/index.html', 'parto/index.html'].map(
        (pagina) => fileURLToPath(new URL(pagina, import.meta.url)),
      ),
    },
  },
})
