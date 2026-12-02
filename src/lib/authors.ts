import { SITE_URL } from "@/constants/seo";
import { SCHEMA_IDS } from "@/lib/schema";

export interface AuthorProfile {
	name: string;
	role: string;
	/** URL-safe identifier used for the author's page URL. */
	slug: string;
}

/**
 * Everyone currently bylined on the site. Roles are copied from the bylines
 * already published on blog posts — nothing here is invented.
 */
export const AUTHORS: AuthorProfile[] = [
	{ name: "Adaeze Okonkwo", role: "Head of Compliance", slug: "adaeze-okonkwo" },
	{ name: "Kwame Mensah", role: "Senior Analyst", slug: "kwame-mensah" },
	{ name: "Fatima Al-Hassan", role: "Product Manager", slug: "fatima-al-hassan" },
	{ name: "Thabo Ndlovu", role: "Regulatory Affairs", slug: "thabo-ndlovu" },
];

export function findAuthor(name: string): AuthorProfile | undefined {
	return AUTHORS.find((author) => author.name === name);
}

/** Canonical URL for an author profile node. */
export function authorUrl(slug: string): string {
	return `${SITE_URL}/authors/${slug}`;
}

/**
 * Nested Person node for an author — used inside Article/BlogPosting schema
 * and as a standalone Person schema entity.
 */
export function createAuthorPersonSchema(
	name: string,
	role?: string,
): Record<string, unknown> {
	const profile = findAuthor(name);
	const slug = profile?.slug ?? name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
	const jobTitle = role ?? profile?.role;

	const person: Record<string, unknown> = {
		"@type": "Person",
		"@id": `${authorUrl(slug)}#person`,
		name,
		url: authorUrl(slug),
		worksFor: {
			"@type": "Organization",
			"@id": SCHEMA_IDS.organization,
			name: "VerifyAfrica",
			url: SITE_URL,
		},
	};

	if (jobTitle) person.jobTitle = jobTitle;

	return person;
}

/** Full Person schema entities for every bylined author. */
export const AUTHOR_PERSON_SCHEMAS = AUTHORS.map((author) => ({
	"@context": "https://schema.org",
	...createAuthorPersonSchema(author.name, author.role),
}));