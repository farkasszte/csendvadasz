// Static site: every route is prerendered and all work happens in the browser.
import { dev } from "$app/environment";
import { injectAnalytics } from "@vercel/analytics/sveltekit";

export const prerender = true;

injectAnalytics({ mode: dev ? "development" : "production" });
