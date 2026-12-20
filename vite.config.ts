import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
    server: { allowedHosts: [".local"] },
    plugins: [
        react(),
        VitePWA({
            registerType: "prompt",
            manifestFilename: "manifest.json",
            includeAssets: ["apple-touch-icon.png"],
            manifest: {
                name: "Webapp Template",
                short_name: "Template",
                display: "standalone",
                background_color: "#ffffff",
                theme_color: "#ffffff",
                icons: [
                    {
                        src: "icon-192.png",
                        sizes: "192x192",
                        type: "image/png",
                    },
                    {
                        src: "icon-512.png",
                        sizes: "512x512",
                        type: "image/png",
                    },
                ],
            },
        }),
    ],
});
