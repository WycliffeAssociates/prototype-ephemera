import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import viteTsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command, mode }) => {
	// Everything in `define` ends up in the public bundle, so only pick named
	// values here. Never pass the whole environment through.
	const { NODE_DEBUG = "" } = loadEnv(mode, process.cwd(), "NODE_DEBUG");

	// Fail the build rather than ship a site that silently drops feedback.
	if (command === "build") {
		const env = loadEnv(mode, process.cwd(), "VITE_FEEDBACK_HANDLER_");
		const missing = [
			"VITE_FEEDBACK_HANDLER_URL",
			"VITE_FEEDBACK_HANDLER_KEY",
		].filter((name) => !env[name]);
		if (missing.length > 0) {
			throw new Error(
				`Missing build settings: ${missing.join(", ")}. See the README.`,
			);
		}
	}

	return {
		base: "",
		plugins: [react(), viteTsconfigPaths()],
		server: {
			open: true,
			port: 3000,
		},
		define: {
			// Read by the `util` package (via proskomma) to turn on debug logging.
			"process.env.NODE_DEBUG": JSON.stringify(NODE_DEBUG),
		},
	};
});
