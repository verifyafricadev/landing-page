/**
 * Cookie consent. No analytics may load, set cookies or send data until the
 * visitor has chosen "Accept All".
 */
import { initPostHog, posthog } from "./posthog";
import { initGoogleAnalytics } from "./googleAnalytics";

export type ConsentDecision = "accepted" | "declined";

const STORAGE_KEY = "va_cookie_consent";
const TRACKING_NAME = /^(_ga|_gid|ph_)/;

export function getConsent(): ConsentDecision | null {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		return stored === "accepted" || stored === "declined" ? stored : null;
	} catch {
		return null;
	}
}

export function saveConsent(decision: ConsentDecision): void {
	try {
		localStorage.setItem(STORAGE_KEY, decision);
	} catch {
		// Storage blocked: the choice lasts for this page view only
	}
}

function startTracking(): void {
	initGoogleAnalytics();
	initPostHog();
}

/** Removes analytics cookies and storage left by earlier visits. */
function clearTrackingData(): void {
	const host = window.location.hostname;
	const parent = host.split(".").slice(-2).join(".");
	const domains = ["", `; domain=${host}`, `; domain=.${parent}`];

	for (const cookie of document.cookie.split("; ")) {
		const name = cookie.split("=")[0];
		if (!TRACKING_NAME.test(name)) continue;
		for (const domain of domains) {
			document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
		}
	}

	try {
		for (const key of Object.keys(localStorage)) {
			if (TRACKING_NAME.test(key)) localStorage.removeItem(key);
		}
	} catch {
		// Storage blocked: nothing was saved there
	}
}

/** Call once on page load, before React renders. */
export function applyStoredConsent(): void {
	const decision = getConsent();
	if (decision === "accepted") startTracking();
	if (decision === "declined") clearTrackingData();
}

/** Call when the visitor answers the banner. */
export function recordConsent(decision: ConsentDecision): void {
	saveConsent(decision);
	if (decision === "declined") {
		clearTrackingData();
		return;
	}
	startTracking();
	// The current page was shown before tracking started, so count it now
	posthog.capture("$pageview", { $current_url: window.location.href });
}
