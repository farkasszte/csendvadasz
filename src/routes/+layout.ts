// Static site: every route is prerendered and all work happens in the browser.
import { dev } from "$app/env";
import { inject } from "@vercel/analytics";

export const prerender = true;

/**
 * Vercel Web Analytics. A `@vercel/analytics/sveltekit` belépő még a
 * `$app/stores`-t importálja, amit a SvelteKit 3 kivett (a 2.0.1 a legfrissebb
 * kiadás, és még nem tudja), ezért a keretrendszer-semleges `inject`-et
 * használjuk: a szkript a history-eseményekből maga követi az
 * oldalmegtekintéseket. A kimutatásban ezért az útvonal neve szerepel, nem a
 * SvelteKit útvonal-mintája.
 */
inject({ mode: dev ? "development" : "production" });
