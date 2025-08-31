import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  //   server: {
  //   host: "192.168.2.210",
  //   port: 5173,
  // },
})
