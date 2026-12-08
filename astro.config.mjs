import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

const publicDirectory = fileURLToPath(new URL("./public/", import.meta.url));

export default defineConfig({
  site: "https://hsaine.github.io",
  output: "static",
  devToolbar: { enabled: false },
  vite: {
    plugins: [{
      name: "reload-portfolio-source",
      configureServer(server) {
        // La route / lit l’aperçu directement, en dehors du graphe de modules Vite.
        server.watcher.on("all", (event, file) => {
          if (file.startsWith(publicDirectory) && ["add", "change", "unlink"].includes(event)) {
            server.ws.send({ type: "full-reload", path: "*" });
          }
        });
      }
    }]
  }
});
