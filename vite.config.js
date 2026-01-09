import { defineConfig } from "vite";
import { resolve } from "path";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        content: resolve(__dirname, "src/content/content.js"),
        background: resolve(__dirname, "src/background/background.js"),
        popup: resolve(__dirname, "src/popup/popup.html"),
        css: resolve(__dirname, "src/css/darkmode.css"),
      },
      output: {
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === "content") return "content/content.js";
          if (chunkInfo.name === "background") return "background/background.js";
          if (chunkInfo.name === "css") return "css/darkmode.css";
          if (chunkInfo.name === "popup") return "popup/popup.html";
        },
        assetFileNames: "assets/[name][extname]",
      },
    },
  },

  plugins: [
    viteStaticCopy({
      targets: [
        { src: "manifest.json", dest: "." },
        { src: "src/assets/*", dest: "assets" },
        { src: "src/css/*", dest: "css" },
      ],
    })
]
});
