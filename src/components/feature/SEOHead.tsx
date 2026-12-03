import { useEffect } from "react";
import {
	SITE_NAME,
	TWITTER_SITE,
	OG_LOCALE,
	OG_IMAGE_URL,
	DEFAULT_OG_IMAGE_WIDTH,
	DEFAULT_OG_IMAGE_HEIGHT,
	SITE_DEFAULT_DESCRIPTION,
	SITE_DEFAULT_KEYWORDS,
	SITE_DEFAULT_TITLE,
	resolveCanonicalUrl,
	resolveImageUrl,
	PRICING_ROUTE_SEO,
} from "@/constants/seo";
import { PAGE_SEO } from "@/constants/pageSeo";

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

/** Remove a managed <meta> tag so a stale value cannot persist across routes. */
function removeMeta(attr: "name" | "property", key: string) {
	const el = document.head.querySelector<HTMLMetaElement>(
		`meta[${attr}="${key}"]`,
	);
	if (el) el.remove();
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
 *
 * Every managed tag is always replaced on mount (falling back to site-level
 * defaults when a prop is omitted) so metadata from the previous route can
 * never leak into the next route.
 */
/**
 * Fill in a page's own title, description and keywords from PAGE_SEO. Skipped
 * for noindex pages and for /pricing, which shares the homepage canonical.
 */
function withPageSeo(props: SEOHeadProps): SEOHeadProps {
	const { canonical, noIndex, title } = props;
	if (noIndex || !canonical || title === PRICING_ROUTE_SEO.title) return props;
	const entry = PAGE_SEO[canonical];
	if (!entry) return props;
	return {
		...props,
		title: entry.title,
		description: entry.description,
		ogDescription: entry.description,
		twitterDescription: entry.description,
		keywords: entry.keywords,
	};
}

export default function SEOHead(props: SEOHeadProps) {
	const resolved = withPageSeo(props);
	// During the build-time prerender effects never run, so hand the resolved
	// props to the prerender script instead.
	if (typeof window === "undefined") {
		(globalThis as { __seoProps?: SEOHeadProps }).__seoProps = resolved;
	}
	return <SEOHeadEffects {...resolved} />;
}

function SEOHeadEffects({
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
		const resolvedTitle = title ?? SITE_DEFAULT_TITLE;
		const resolvedDescription = description ?? SITE_DEFAULT_DESCRIPTION;
		const resolvedKeywords = keywords ?? SITE_DEFAULT_KEYWORDS;
		const resolvedImageAlt = imageAlt ?? SITE_NAME;

		document.title = resolvedTitle;

		if (canonical) {
			upsertLink("canonical", resolveCanonicalUrl(canonical));
		}

		// Title, description, keywords, author — always written so nothing leaks
		upsertMeta("name", "description", resolvedDescription);
		upsertMeta(
			"name",
			"keywords",
			Array.isArray(resolvedKeywords)
				? resolvedKeywords.join(", ")
				: resolvedKeywords,
		);
		upsertMeta("name", "author", author ?? SITE_NAME);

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
		upsertMeta("property", "og:title", resolvedTitle);
		const ogDesc = ogDescription ?? resolvedDescription;
		upsertMeta("property", "og:description", ogDesc);
		if (canonical) {
			upsertMeta("property", "og:url", resolveCanonicalUrl(canonical));
		}

		// Image — use the page image when provided, otherwise the site default.
		// Dimensions are only emitted when they match the image actually used.
		const providedImageUrl = resolveImageUrl(image);
		const imageUrl = providedImageUrl ?? OG_IMAGE_URL;
		upsertMeta("property", "og:image", imageUrl);
		if (providedImageUrl) {
			if (imageWidth) {
				upsertMeta("property", "og:image:width", String(imageWidth));
			} else {
				removeMeta("property", "og:image:width");
			}
			if (imageHeight) {
				upsertMeta("property", "og:image:height", String(imageHeight));
			} else {
				removeMeta("property", "og:image:height");
			}
		} else {
			upsertMeta(
				"property",
				"og:image:width",
				String(DEFAULT_OG_IMAGE_WIDTH),
			);
			upsertMeta(
				"property",
				"og:image:height",
				String(DEFAULT_OG_IMAGE_HEIGHT),
			);
		}
		upsertMeta("property", "og:image:alt", resolvedImageAlt);
		upsertMeta("property", "og:locale", OG_LOCALE);

		// Twitter Card
		upsertMeta("name", "twitter:card", twitterCard);
		upsertMeta("name", "twitter:site", TWITTER_SITE);
		upsertMeta("name", "twitter:title", resolvedTitle);
		const twitterDesc = twitterDescription ?? ogDesc;
		upsertMeta("name", "twitter:description", twitterDesc);
		upsertMeta("name", "twitter:image", imageUrl);
		upsertMeta("name", "twitter:image:alt", resolvedImageAlt);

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