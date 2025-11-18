import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
    plugins: [
        vue(),
        VitePWA({
            registerType: 'autoUpdate',
            workbox: {
                cleanupOutdatedCaches: true,
            },
            includeAssets: [
                'favicon.ico',
                'pwa-192x192.png',
                'pwa-512x512.png',
            ],
            manifest: {
                name: "Smart Buy",
                short_name: "SmartBuy",
                description: "Seu app inteligente de compras!",
                theme_color: "#673AB7",
                background_color: "#FFFFFF",
                display: "standalone",
                orientation: "portrait",
                icons: [
                    {
                        src: "pwa-192x192.png",
                        sizes: "192x192",
                        type: "image/png"
                    },
                    {
                        src: "pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png"
                    }
                ]
            },
            devOptions: {
                enabled: true
            }
        })
    ]
})
