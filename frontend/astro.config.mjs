import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    output: 'server',
    adapter: node({ mode: 'standalone' }),
    vite: {
        plugins: [tailwindcss()],
        ssr: {
            external: ['better-sqlite3'],
        },
        server: {
            allowedHosts: true,
        },
    },
    integrations: [react()],
});
