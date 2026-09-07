import { useEffect } from "react";
import {
	SITE_NAME,
	TWITTER_SITE,
	OG_LOCALE,
	resolveCanonicalUrl,
	resolveImageUrl,
} from "@/constants/seo";

interface SEOHeadProps {
	schema?: object | object[];
	title?: string;
	description?: string;
	ogDescription?: string;
	twitterDescription?: string;
	keywords?: string | string[];
	canonical?: string;
	ogType?: string;
	noIndex?: boolean;
	image?: string;
	imageAlt?: string;
	imageWidth?: number;
	imageHeight?: number;
	twitterCard?: "summary" | "summary_large_image";
	author?: string;
	geoRegion?: string;
	geoPosition?: string;
	geoPlacename?: string;
}

/** Create or update a <meta> tag identified by its name or property attribute. */
function upsertMeta(attr: "name" | "property", key: string, content: string) {
	let el = document.head.querySelector<HTMLMetaElement>(
		`meta[${attr}="${key}"]`,
	);
	if (!el) {
		el = document.createElement("meta");
		el.setAttribute(attr, key);
		document.head.appendChild(el);
	}
	el.setAttribute("content", content);
}

/** Create or update a <link> tag identified by its rel attribute. */
function upsertLink(rel: string, href: string) {
	let el = document.head.querySelector<HTMLLinkElement>(
		`link[rel="${rel}"]`,
	);
	if (!el) {
		el = document.createElement("link");
		el.setAttribute("rel", rel);
		document.head.appendChild(el);
	}
	el.setAttribute("href", href);
}

/**
 * Document head manager.
 *
 * Writes per-page <title>, meta description/keywords/robots, canonical link,
 * Open Graph, Twitter Card, geo, and Schema.org JSON-LD directly into the
 * document head on mount (and whenever the props change). Because this is a
 * single-page app, the static index.html tags serve as the no-JS fallback;
 * this component overrides them per route so each page reports its own tags
 * to Google and social crawlers instead of the homepage's.
 */
export default function SEOHead({
	schema,
	title,
	description,
	ogDescription,
	twitterDescription,
	keywords,
	canonical,
	ogType = "website",
	noIndex = false,
	image,
	imageAlt,
	imageWidth,
	imageHeight,
	twitterCard = "summary_large_image",
	author,
	geoRegion,
	geoPosition,
	geoPlacename,
}: SEOHeadProps) {
	useEffect(() => {
		if (title) {
			document.title = title;
		}

		if (canonical) {
			upsertLink("canonical", resolveCanonicalUrl(canonical));
		}

		if (description) {
			upsertMeta("name", "description", description);
		}

		if (keywords) {
			upsertMeta(
				"name",
				"keywords",
				Array.isArray(keywords) ? keywords.join(", ") : keywords,
			);
		}

		if (author) {
			upsertMeta("name", "author", author);
		}

		upsertMeta(
			"name",
			"robots",
			noIndex ? "noindex, nofollow" : "index, follow",
		);

		if (geoRegion) upsertMeta("name", "geo.region", geoRegion);
		if (geoPosition) upsertMeta("name", "geo.position", geoPosition);
		if (geoPlacename) upsertMeta("name", "geo.placename", geoPlacename);

		// Open Graph
		upsertMeta("property", "og:type", ogType);
		upsertMeta("property", "og:site_name", SITE_NAME);
		if (title) upsertMeta("property", "og:title", title);
		const ogDesc = ogDescription ?? description;
		if (ogDesc) upsertMeta("property", "og:description", ogDesc);
		if (canonical) {
			upsertMeta("property", "og:url", resolveCanonicalUrl(canonical));
		}
		const imageUrl = resolveImageUrl(image);
		if (imageUrl) upsertMeta("property", "og:image", imageUrl);
		if (imageWidth) {
			upsertMeta("property", "og:image:width", String(imageWidth));
		}
		if (imageHeight) {
			upsertMeta("property", "og:image:height", String(imageHeight));
		}
		if (imageAlt) upsertMeta("property", "og:image:alt", imageAlt);
		upsertMeta("property", "og:locale", OG_LOCALE);

		// Twitter Card
		upsertMeta("name", "twitter:card", twitterCard);
		upsertMeta("name", "twitter:site", TWITTER_SITE);
		if (title) upsertMeta("name", "twitter:title", title);
		const twitterDesc = twitterDescription ?? ogDescription ?? description;
		if (twitterDesc) {
			upsertMeta("name", "twitter:description", twitterDesc);
		}
		if (imageUrl) upsertMeta("name", "twitter:image", imageUrl);
		if (imageAlt) upsertMeta("name", "twitter:image:alt", imageAlt);

		// Schema.org JSON-LD
		const existingScript = document.getElementById("schema-jsonld");
		if (existingScript) existingScript.remove();

		if (schema) {
			const script = document.createElement("script");
			script.id = "schema-jsonld";
			script.type = "application/ld+json";
			const schemas = Array.isArray(schema) ? schema : [schema];
			script.textContent = JSON.stringify(
				schemas.length === 1 ? schemas[0] : schemas,
			);
			document.head.appendChild(script);
		}

		return () => {
			const s = document.getElementById("schema-jsonld");
			if (s) s.remove();
		};
	}, [
		schema,
		title,
		description,
		ogDescription,
		twitterDescription,
		keywords,
		canonical,
		ogType,
		noIndex,
		image,
		imageAlt,
		imageWidth,
		imageHeight,
		twitterCard,
		author,
		geoRegion,
		geoPosition,
		geoPlacename,
	]);

	return null;
}