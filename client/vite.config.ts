import { defineConfig } from "vite";

export default defineConfig({
    build: {
        lib: {
            entry: "src/manifests.ts",
            formats: ["es"],
        },
        outDir: "../Umbraco.16/App_Plugins/client",
        emptyOutDir: true,
        sourcemap: true,
        rollupOptions: {
            external: [/^@umbraco/],
        },
    },
    base: "/App_Plugins/client/",
});