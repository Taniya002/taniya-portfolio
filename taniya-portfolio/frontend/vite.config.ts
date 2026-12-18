import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
// @ts-ignore
const preview = !!process.env.VITE_PREVIEW;
export default defineConfig({ plugins: [react(), ...(preview ? [viteSingleFile()] : [])] });
