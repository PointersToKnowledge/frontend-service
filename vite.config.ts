/// <reference lib="dom" />
/// <reference types="node" />
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  
  // Parameterized values with defaults
  const SERVER_HOST = env.SERVER_HOST || '127.0.0.1'
  const SERVER_PORT = parseInt(env.SERVER_PORT || '3000')
  const GRAPHS_SERVICE_URL = env.GRAPHS_SERVICE_URL || 'http://127.0.0.1:3002'
  const GRACES_SERVICE_URL = env.GRACES_SERVICE_URL || 'http://127.0.0.1:3001'
  const AUTH_SERVICE_URL = env.AUTH_SERVICE_URL || 'http://127.0.0.1:3003'
  const HMR_HOST = env.HMR_HOST || '127.0.0.1'
  const HMR_PROTOCOL = env.HMR_PROTOCOL || 'ws'
  const BASE_PATH = env.BASE_PATH || '/'

  return {
    plugins: [react()],
    server: {
      port: SERVER_PORT,
      host: SERVER_HOST,
      proxy: {
        // Proxy for Graph service
        '/auth': {
          target: AUTH_SERVICE_URL,
          changeOrigin: true,
          secure: false,
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              console.log('proxy error', err);
            });
            proxy.on('proxyReq', (_proxyReq, req, _res) => {
              console.log('Sending Request to the Target:', req.method, req.url);
            });
            proxy.on('proxyRes', (proxyRes, req, _res) => {
              console.log('Received Response from the Target:', proxyRes.statusCode, req.url);
            });
          }
        },
        // Proxy for Graph service
        '/graphs': {
          target: GRAPHS_SERVICE_URL,
          changeOrigin: true,
          secure: false,
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              console.log('proxy error', err);
            });
            proxy.on('proxyReq', (_proxyReq, req, _res) => {
              console.log('Sending Request to the Target:', req.method, req.url);
            });
            proxy.on('proxyRes', (proxyRes, req, _res) => {
              console.log('Received Response from the Target:', proxyRes.statusCode, req.url);
            });
          }
        },
        // Proxy for Grace service
        '/graces': {
          target: GRACES_SERVICE_URL,
          changeOrigin: true,
          secure: false,
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              console.log('proxy error', err);
            });
            proxy.on('proxyReq', (_proxyReq, req, _res) => {
              console.log('Sending Request to the Target:', req.method, req.url);
            });
            proxy.on('proxyRes', (proxyRes, req, _res) => {
              console.log('Received Response from the Target:', proxyRes.statusCode, req.url);
            });
          }
        }
      },
      hmr: {
        overlay: true,
        host: HMR_HOST,
        protocol: HMR_PROTOCOL
      }
    },
    base: BASE_PATH
  }
})