import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "fauzan-youtube-public-feed",
		compatibilityDate: "2026-12-17",
		entrypoint,
		observability: {
			enabled: true,
			logs: { enabled: true },
			traces: { enabled: true, headSamplingRate: 0.05 },
			issues: { enabled: true },
		},
		env: {
			YOUTUBE_API_KEY: bindings.secret(),
			CREATOR_YOUTUBE_CHANNEL_ID: bindings.text("UCaLbub2uGdvDAWanXvHMxNA"),
			FARM_FAMILY_YOUTUBE_CHANNEL_ID: bindings.text("UCQehn0qdgt3M_l9fek9uFRw"),
		},
	},
});
