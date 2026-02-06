import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/__tests__/setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/**",
        "src/__tests__/**",
        "**/*.d.ts",
        "**/*.config.*",
        "**/mockData/**",
        "build/**",
        ".plasmo/**",
      ],
    },
  },
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "./src"),
      "~config": path.resolve(__dirname, "./src/config"),
      "~constants": path.resolve(__dirname, "./src/constants"),
      "~types": path.resolve(__dirname, "./src/types"),
      "~services": path.resolve(__dirname, "./src/services"),
      "~hooks": path.resolve(__dirname, "./src/hooks"),
      "~lib": path.resolve(__dirname, "./src/lib"),
      "~components": path.resolve(__dirname, "./src/components"),
    },
  },
});
