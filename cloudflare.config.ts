import { defineConfig } from "@cloudflare/config";

export default defineConfig({
	worker: {
		name: "sito-banda",
		compatibilityDate: "2026-06-29",
		compatibilityFlags: ["global_fetch_strictly_public"],
		observability: {
			enabled: true,
		},
	},
});
