import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
	accountId: "1992595a6b0bebdbb4d076347609333d",
	worker: {
		name: "muggy",
		compatibilityDate: "2026-08-15",
		entrypoint: "src/index.js",
		workersDev: true,
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: [
				"/*",
				"!/sprites/*",
				"!/og/*",
				"!/icons/*",
				"!/*.css",
				"!/*.js",
				"!/*.png",
				"!/*.webmanifest",
				"!/*.html",
				"!/*.txt",
				"!/*.xml",
				"!/.well-known/*",
			],
		},
		domains: [
			"muggy.fyi",
			"www.muggy.fyi",
		],
		triggers: [
			triggers.scheduled({
				schedule: "*/10 * * * *",
			}),
		],
		env: {
			TRACK: bindings.analyticsEngineDataset({
				name: "muggy_events",
			}),
			KV: bindings.kv({
				id: "036f4dd2a380465db4779137d5d7d2eb",
			}),
			LIMITER: {
				type: "unsafe:ratelimit",
				namespace_id: "1001",
				simple: {
					limit: 60,
					period: 60,
				},
			},
			ASSETS: bindings.assets(),
		},
	},
});
