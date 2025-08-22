import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"

export default defineConfig(({ command, mode }) => {
  // Load env file based on `mode` in the current working directory
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    // Ensure environment variables are properly exposed to the client
    define: {
      'process.env': {}
    },
    server: {
      port: 3001, // Explicitly set port 3001
      strictPort: true, // Don't try other ports if 3001 is taken
      host: true, // Allow access from other devices on the network
      proxy: {
        // Proxy API requests to the backend server
        '/api': {
          target: 'http://localhost:8080',
          changeOrigin: true,
          secure: false,
          // Remove the rewrite to let the full path pass through
          // rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    }
  }
})
