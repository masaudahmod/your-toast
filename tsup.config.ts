import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    provider: "src/provider.tsx",
  },
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
});