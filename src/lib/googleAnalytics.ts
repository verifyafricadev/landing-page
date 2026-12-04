/**
 * Google Analytics. Loaded only after the visitor accepts cookies.
 */
const MEASUREMENT_ID = "G-6VSYNN5P1R";

declare global {
	interface Window {
		dataLayer?: unknown[];
	}
}

let started = false;

export function initGoogleAnalytics(): void {
	if (started) return;
	started = true;

	const dataLayer = (window.dataLayer = window.dataLayer || []);
	// gtag.js only reads the `arguments` object, not a plain array
	const gtag: (...args: unknown[]) => void = function () {
		// eslint-disable-next-line prefer-rest-params
		dataLayer.push(arguments);
	};
	gtag("js", new Date());
	gtag("config", MEASUREMENT_ID);

	const script = document.createElement("script");
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
	document.head.appendChild(script);
}
