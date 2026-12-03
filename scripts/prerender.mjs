/**
 * Runs after `vite build`. Writes out/<route>/index.html for every page in
 * PAGE_SEO (plus pricing and the legal pages) with that page's head tags and
 * rendered text, then refreshes the .gz and .br copies.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { brotliCompressSync, gzipSync } from "node:zlib";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "out");
const ssrDir = join(root, "node_modules/.prerender");
const EXTRA_ROUTES = [
	"/pricing",
	"/privacy-policy",
	"/terms",
	"/cookie-policy",
	"/data-disposal-policy",
];

const escape = (value) =>
	String(value)
		.replace(/&/g, "&amp;")
		.replace(/"/g, "&quot;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");

function setTag(html, pattern, tag) {
	return pattern.test(html)
		? html.replace(pattern, () => tag)
		: html.replace("</head>", () => `\t${tag}\n\t</head>`);
}

function setMeta(html, attr, key, content) {
	const pattern = new RegExp(`<meta\\s+${attr}="${key.replace(/\./g, "\\.")}"[^>]*>`);
	return setTag(html, pattern, `<meta ${attr}="${key}" content="${escape(content)}" />`);
}

function applyHead(template, head, seo) {
	const title = head.title ?? seo.SITE_DEFAULT_TITLE;
	const description = head.description ?? seo.SITE_DEFAULT_DESCRIPTION;
	const keywords = head.keywords ?? seo.SITE_DEFAULT_KEYWORDS;
	const url = seo.resolveCanonicalUrl(head.canonical);
	const image = seo.resolveImageUrl(head.image) ?? seo.OG_IMAGE_URL;
	const ogDescription = head.ogDescription ?? description;

	let html = setTag(template, /<title>[\s\S]*?<\/title>/, `<title>${escape(title)}</title>`);
	const metas = [
		["name", "description", description],
		["name", "keywords", Array.isArray(keywords) ? keywords.join(", ") : keywords],
		["name", "author", head.author ?? seo.SITE_NAME],
		["name", "robots", head.noIndex ? "noindex, nofollow" : "index, follow"],
		["property", "og:type", head.ogType ?? "website"],
		["property", "og:title", title],
		["property", "og:description", ogDescription],
		["property", "og:url", url],
		["property", "og:image", image],
		["property", "og:image:alt", head.imageAlt ?? seo.SITE_NAME],
		["name", "twitter:title", title],
		["name", "twitter:description", head.twitterDescription ?? ogDescription],
		["name", "twitter:image", image],
		["name", "twitter:image:alt", head.imageAlt ?? seo.SITE_NAME],
	];
	if (head.geoRegion) metas.push(["name", "geo.region", head.geoRegion]);
	if (head.geoPosition) metas.push(["name", "geo.position", head.geoPosition]);
	if (head.geoPlacename) metas.push(["name", "geo.placename", head.geoPlacename]);
	for (const meta of metas) html = setMeta(html, ...meta);

	html = setTag(html, /<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
	// Each page is its own English and default version.
	html = html.replace(
		/<link\s+rel="alternate"\s+hreflang="([\w-]+)"[^>]*>/g,
		(_, lang) => `<link rel="alternate" hreflang="${lang}" href="${url}" />`,
	);

	if (head.schema) {
		const list = [head.schema].flat();
		const json = JSON.stringify(list.length === 1 ? list[0] : list).replace(/</g, "\\u003c");
		html = html.replace(
			"</head>",
			() => `\t<script id="schema-jsonld" type="application/ld+json">${json}</script>\n\t</head>`,
		);
	}
	return html;
}

function checkUnique(pages) {
	for (const field of ["primaryKeyword", "title", "description"]) {
		const seen = new Map();
		for (const [path, page] of Object.entries(pages)) {
			const value = page[field].toLowerCase();
			if (seen.has(value)) {
				throw new Error(`PAGE_SEO: ${path} and ${seen.get(value)} share a ${field}`);
			}
			seen.set(value, path);
		}
	}
}

await build({
	root,
	logLevel: "error",
	build: {
		ssr: "src/entry-prerender.tsx",
		outDir: ssrDir,
		emptyOutDir: true,
		rollupOptions: { output: { entryFileNames: "[name].js" } },
	},
});

const { render, PAGE_SEO, seo } = await import(
	pathToFileURL(join(ssrDir, "entry-prerender.js")).href
);
checkUnique(PAGE_SEO);

const sitemap = await readFile(join(root, "public/sitemap.xml"), "utf8");
const sitemapRoutes = [...sitemap.matchAll(/<loc>https:\/\/verifyafrica\.io([^<]*)<\/loc>/g)].map(
	(match) => match[1] || "/",
);
const missing = sitemapRoutes.filter((route) => !PAGE_SEO[route]);
if (missing.length) {
	throw new Error(`PAGE_SEO has no entry for: ${missing.join(", ")}`);
}

const template = await readFile(join(outDir, "index.html"), "utf8");
const routes = [...new Set([...Object.keys(PAGE_SEO), ...EXTRA_ROUTES])];

for (const route of routes) {
	const { html: body, head } = await render(route);
	if (!head) throw new Error(`No head tags rendered for ${route}`);
	if (PAGE_SEO[route] && head.title !== PAGE_SEO[route].title) {
		throw new Error(`${route} rendered the wrong page: "${head.title}"`);
	}
	const html = applyHead(template, head, seo).replace(
		'<div id="root"></div>',
		() => `<div id="root">${body}</div>`,
	);
	const file = join(outDir, route, "index.html");
	await mkdir(dirname(file), { recursive: true });
	await writeFile(file, html);
	await writeFile(`${file}.gz`, gzipSync(html, { level: 9 }));
	await writeFile(`${file}.br`, brotliCompressSync(html));
}

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages`);
