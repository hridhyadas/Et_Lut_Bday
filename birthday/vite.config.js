import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Et_Lut_Bday/',
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/*.~tmp'],
    },
  },
})
