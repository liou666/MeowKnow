import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ["VITE_", "NEXT_PUBLIC_GA_ID"]);

  return {
    resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
    // Keep the existing public GA setting working during migration.
    define: {
      "import.meta.env.VITE_GA_ID": JSON.stringify(env.VITE_GA_ID || env.NEXT_PUBLIC_GA_ID || ""),
    },
    plugins: [
      cloudflare({ viteEnvironment: { name: "ssr" } }),
      tanstackStart(),
      react(),
      tailwindcss(),
    ],
  };
});
