export const SITE_URL =
	import.meta.env.VITE_SITE_URL || "https://verifyafrica.io";

export const SITE_NAME = "VerifyAfrica";

export const TWITTER_SITE = "@VerifyAfrica";

export const BRAND_LOGO_PATH = "/assets/brand/meta-logo.svg";

export const OG_IMAGE_URL =
	"https://readdy.ai/api/search-image?query=Wide%20landscape%20social%20media%20card%20with%20dark%20navy%20teal%20gradient%20background%2C%20subtle%20abstract%20Africa%20continent%20silhouette%20in%20soft%20gold%20glow%20on%20the%20right%20side%2C%20minimal%20geometric%20tech%20patterns%20and%20glowing%20connection%20nodes%20scattered%20across%2C%20clean%20corporate%20fintech%20aesthetic%2C%20professional%20premium%20feel%2C%20no%20text%20no%20words%20no%20logos%20no%20letters&width=1200&height=630&seq=og-social-card-v5&orientation=landscape";

export const OG_IMAGE_CASE_STUDIES =
	"https://readdy.ai/api/search-image?query=Wide%20landscape%20social%20media%20card%20with%20dark%20navy%20teal%20gradient%20background%2C%20subtle%20abstract%20Africa%20continent%20silhouette%20in%20soft%20gold%20glow%20on%20the%20right%20side%2C%20minimal%20geometric%20tech%20patterns%20and%20glowing%20connection%20nodes%20scattered%20across%2C%20clean%20corporate%20fintech%20aesthetic%2C%20professional%20premium%20feel%2C%20no%20text%20no%20words%20no%20logos%20no%20letters&width=1200&height=630&seq=og-social-card-v5&orientation=landscape";

export const OG_IMAGE_FEATURES =
	"https://readdy.ai/api/search-image?query=Wide%20landscape%20social%20media%20card%20with%20dark%20navy%20teal%20gradient%20background%2C%20subtle%20abstract%20Africa%20continent%20silhouette%20in%20soft%20gold%20glow%20on%20the%20right%20side%2C%20minimal%20geometric%20tech%20patterns%20and%20glowing%20connection%20nodes%20scattered%20across%2C%20clean%20corporate%20fintech%20aesthetic%2C%20professional%20premium%20feel%2C%20no%20text%20no%20words%20no%20logos%20no%20letters&width=1200&height=630&seq=og-social-card-v5&orientation=landscape";

export const OG_IMAGE_ABOUT =
	"https://readdy.ai/api/search-image?query=Wide%20landscape%20social%20media%20card%20with%20dark%20navy%20teal%20gradient%20background%2C%20subtle%20abstract%20Africa%20continent%20silhouette%20in%20soft%20gold%20glow%20on%20the%20right%20side%2C%20minimal%20geometric%20tech%20patterns%20and%20glowing%20connection%20nodes%20scattered%20across%2C%20clean%20corporate%20fintech%20aesthetic%2C%20professional%20premium%20feel%2C%20no%20text%20no%20words%20no%20logos%20no%20letters&width=1200&height=630&seq=og-social-card-v5&orientation=landscape";

export const OG_IMAGE_BLOG =
	"https://readdy.ai/api/search-image?query=Wide%20landscape%20social%20media%20card%20with%20dark%20navy%20teal%20gradient%20background%2C%20subtle%20abstract%20Africa%20continent%20silhouette%20in%20soft%20gold%20glow%20on%20the%20right%20side%2C%20minimal%20geometric%20tech%20patterns%20and%20glowing%20connection%20nodes%20scattered%20across%2C%20clean%20corporate%20fintech%20aesthetic%2C%20professional%20premium%20feel%2C%20no%20text%20no%20words%20no%20logos%20no%20letters&width=1200&height=630&seq=og-social-card-v5&orientation=landscape";

export const OG_IMAGE_RESOURCES =
	"https://readdy.ai/api/search-image?query=Wide%20landscape%20social%20media%20card%20with%20dark%20navy%20teal%20gradient%20background%2C%20subtle%20abstract%20Africa%20continent%20silhouette%20in%20soft%20gold%20glow%20on%20the%20right%20side%2C%20minimal%20geometric%20tech%20patterns%20and%20glowing%20connection%20nodes%20scattered%20across%2C%20clean%20corporate%20fintech%20aesthetic%2C%20professional%20premium%20feel%2C%20no%20text%20no%20words%20no%20logos%20no%20letters&width=1200&height=630&seq=og-social-card-v5&orientation=landscape";

export const OG_IMAGE_CONTACT =
	"https://readdy.ai/api/search-image?query=Wide%20landscape%20social%20media%20card%20with%20dark%20navy%20teal%20gradient%20background%2C%20subtle%20abstract%20Africa%20continent%20silhouette%20in%20soft%20gold%20glow%20on%20the%20right%20side%2C%20minimal%20geometric%20tech%20patterns%20and%20glowing%20connection%20nodes%20scattered%20across%2C%20clean%20corporate%20fintech%20aesthetic%2C%20professional%20premium%20feel%2C%20no%20text%20no%20words%20no%20logos%20no%20letters&width=1200&height=630&seq=og-social-card-v5&orientation=landscape";

export const OG_IMAGE_SUPPORT =
	"https://readdy.ai/api/search-image?query=Wide%20landscape%20social%20media%20card%20with%20dark%20navy%20teal%20gradient%20background%2C%20subtle%20abstract%20Africa%20continent%20silhouette%20in%20soft%20gold%20glow%20on%20the%20right%20side%2C%20minimal%20geometric%20tech%20patterns%20and%20glowing%20connection%20nodes%20scattered%20across%2C%20clean%20corporate%20fintech%20aesthetic%2C%20professional%20premium%20feel%2C%20no%20text%20no%20words%20no%20logos%20no%20letters&width=1200&height=630&seq=og-social-card-v5&orientation=landscape";

export const BRAND_LOGO_URL = `${SITE_URL}${BRAND_LOGO_PATH}`;

export const BRAND_LOGO_WIDTH = 439;

export const BRAND_LOGO_HEIGHT = 257;

export const DEFAULT_OG_IMAGE_WIDTH = 1200;

export const DEFAULT_OG_IMAGE_HEIGHT = 630;

export const OG_LOCALE = "en_US";

export const OG_LOCALE_ALTERNATES = ["fr_FR", "ar_AR", "pt_PT"] as const;

export function resolveCanonicalUrl(path?: string): string {
	if (!path || path === "/") {
		return `${SITE_URL}/`;
	}
	return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function resolveImageUrl(image?: string): string | undefined {
	if (!image) return undefined;
	return image.startsWith("http") ? image : `${SITE_URL}${image}`;
}

/** Hard cap for every <title>, brand suffix included. */
export const TITLE_MAX_LENGTH = 60;

/** Default brand suffix appended to page titles. */
export const BRAND_TITLE_SUFFIX = " – VerifyAfrica";

/**
 * Build a page title that never exceeds the search-result length cap.
 * The base text is trimmed at a word boundary so the brand suffix always fits.
 */
export function buildPageTitle(
	base: string,
	suffix: string = BRAND_TITLE_SUFFIX,
): string {
	const clean = (base || "").replace(/\s+/g, " ").trim();
	const maxBase = TITLE_MAX_LENGTH - suffix.length;
	if (clean.length <= maxBase) return `${clean}${suffix}`;
	const cut = clean.slice(0, maxBase);
	const lastSpace = cut.lastIndexOf(" ");
	const trimmed = (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(
		/[\s,;:–—|&/-]+$/,
		"",
	);
	return `${trimmed}${suffix}`;
}

/**
 * Keep a meta description inside the 120–155 character band. When the source
 * text is longer, it is trimmed to the last complete sentence or word so the
 * result stays readable and unique to the page it describes.
 */
export function clampDescription(text: string, maxLength = 155): string {
	const clean = (text || "").replace(/\s+/g, " ").trim();
	if (clean.length <= maxLength) return clean;
	const cut = clean.slice(0, maxLength - 1);
	const sentenceEnd = Math.max(
		cut.lastIndexOf(". "),
		cut.lastIndexOf("! "),
		cut.lastIndexOf("? "),
	);
	if (sentenceEnd >= 90) return cut.slice(0, sentenceEnd + 1);
	const lastSpace = cut.lastIndexOf(" ");
	const base = lastSpace > 0 ? cut.slice(0, lastSpace) : cut;
	return `${base.replace(/[\s,;:–—-]+$/, "")}…`;
}

/**
 * Deliberate, hand-written <title> values for routes where the automatic
 * headline truncation produced an awkward mid-phrase cut. These are used
 * verbatim (brand suffix already included) instead of buildPageTitle().
 */
export const ROUTE_TITLE_OVERRIDES: Record<string, string> = {
	"/blog/november-compliance-lesson-show-the-record":
		"Africa's November Rules: Show the Record – VerifyAfrica",
	"/blog/the-year-end-review-is-coming":
		"Year-End KYC Review: 7 Checks Before December – VerifyAfrica",
	"/blog/beyond-primary-user-aml-screening-close-associates":
		"AML Screening Must Check Close Associates – VerifyAfrica",
	"/blog/closing-nigerias-compliance-bottleneck-roundtable-recap":
		"Nigeria's Compliance Bottleneck: Panel Recap – VerifyAfrica",
	"/blog/enterprise-buyers-aml-policy-product-demo":
		"Why Buyers Want Your AML Policy First – VerifyAfrica",
	"/blog/founders-fear-hiring-ghosts-hr-blind-spot-africa":
		"Why Founders Fear Hiring Ghosts – VerifyAfrica",
	"/blog/grv-vs-ocr-government-registry-verification":
		"GRV vs OCR: Registry Verification Wins – VerifyAfrica",
	"/blog/kenya-gra-igaming-vendor-compliance-2026":
		"Kenya's iGaming Rules Now Target Vendors – VerifyAfrica",
	"/blog/kyc-pricing-trap-verification-bill-3x-budgeted":
		"The KYC Pricing Trap: Why Bills Hit 3x – VerifyAfrica",
	"/blog/regulators-mandate-registry-integration-vs-ai-matching":
		"Regulators: Mandate Registry Integration? – VerifyAfrica",
	"/blog/unmasking-ubo-live-registry-verification-vs-scraped-databases":
		"Unmasking the UBO: Live Registry Wins – VerifyAfrica",
	"/blog/who-are-you-really-hiring-identity-checks-in-hr":
		"Who Are You Really Hiring? Run ID Checks – VerifyAfrica",
	"/blog/why-fintech-doesnt-need-enterprise-compliance-plan":
		"Why Fintechs Overbuy Enterprise Compliance – VerifyAfrica",
	"/blog/university-identity-risk-not-at-enrollment":
		"University Identity Risk Beyond Enrollment – VerifyAfrica",
	"/resources/aml-risk-assessment-template":
		"AML Risk Assessment Template for Fintechs – VerifyAfrica",
	"/resources/biometric-verification-playbook":
		"Biometric Verification Playbook – VerifyAfrica",
	"/resources/cross-border-data-protection-checklist":
		"Cross-Border Data Protection Checklist – VerifyAfrica",
	"/resources/fintech-onboarding-compliance-playbook":
		"Fintech Onboarding Compliance Playbook – VerifyAfrica",
	"/resources/verifyafrica-correspondent-banking-2026":
		"Correspondent Banking: 2026 Africa Guide – VerifyAfrica",
	"/resources/verifyafrica-kyc-southafrica-guide-2026":
		"South Africa KYC: 2026 Compliance Guide – VerifyAfrica",
	"/resources/verifyafrica-onboarding-revenue-gap-2026":
		"The African Fintech Onboarding Gap – VerifyAfrica",
	"/resources/verifyafrica-series-a-due-diligence-2026":
		"Africa Series A Due Diligence 2026 – VerifyAfrica",
	"/resources/verifyafrica-synthetic-identity-fraud-2026":
		"Synthetic Identity Fraud in Africa – VerifyAfrica",
};

/**
 * Resolve the <title> for a route: use the deliberate override when one exists,
 * otherwise fall back to the generated title.
 */
export function resolveRouteTitle(path: string, fallback: string): string {
	const override = ROUTE_TITLE_OVERRIDES[path];
	return override ?? fallback;
}

/** Homepage SEO copy — tuned per channel character limits */
export const HOME_SEO = {
	title: "KYC, AML & KYB Compliance Across Africa",
	description:
		"VerifyAfrica delivers KYC, AML screening, KYB and address verification across all 54 African countries for fintechs, banks and marketplaces.",
	ogDescription:
		"VerifyAfrica powers KYC, AML screening, KYB, and biometric identity verification across 54 African countries. Built for fintechs, FX brokers, igaming, banks, and marketplaces.",
	twitterDescription:
		"VerifyAfrica powers KYC, AML screening, KYB, and biometric identity verification across all 54 African countries. Built for fintechs, FX brokers, igaming, banks, and marketplaces. Start verifying in minutes.",
	imageAlt: "VerifyAfrica – KYC, AML & KYB Compliance for Africa",
} as const;

/** Site-level fallbacks — used by the head manager so no route inherits the previous route's tags */
export const SITE_DEFAULT_DESCRIPTION =
	"VerifyAfrica is a compliance and identity platform built for African markets. Explore our verification products, company information and compliance resources.";

/** Fallback title for a route that does not provide its own. */
export const SITE_DEFAULT_TITLE =
	"VerifyAfrica – Identity & Compliance Infrastructure";

export const SITE_DEFAULT_KEYWORDS = [
	"KYC Africa",
	"AML compliance Africa",
	"identity verification Africa",
	"KYB Africa",
	"sanctions screening Africa",
];

/** Shared Open Graph / Twitter image props — brand logo on every page */
export const DEFAULT_OG_IMAGE = {
	image: OG_IMAGE_URL,
	imageWidth: DEFAULT_OG_IMAGE_WIDTH,
	imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
	twitterCard: "summary_large_image" as const,
};

export const ABOUT_SEO = {
	title: "About VerifyAfrica – Our Mission, Team & Values",
	description:
		"Learn how VerifyAfrica builds identity and compliance infrastructure for Africa: our mission, leadership team, values and approach to KYC and KYB.",
	ogDescription:
		"Meet the team building Africa's most trusted KYC, AML, and identity verification infrastructure across 54 countries.",
	twitterDescription:
		"VerifyAfrica is building Africa's most trusted compliance infrastructure — AI-powered KYC, AML, and identity verification across all 54 countries.",
	image: OG_IMAGE_ABOUT,
	imageWidth: DEFAULT_OG_IMAGE_WIDTH,
	imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
	imageAlt: "About VerifyAfrica – Our Mission, Team & Values",
	keywords:
		"about VerifyAfrica, KYC Africa team, compliance infrastructure Africa, identity verification mission",
	canonical: "/about",
} as const;

export const ROUNDTABLE_SEO = {
	title: "Roundtable: Verify Once, Trust Everywhere | VerifyAfrica",
	description:
		"Join VerifyAfrica's free virtual roundtable on closing Nigeria's KYC and compliance bottleneck, with a live product demo on 17 October 2026.",
	ogDescription:
		"A live roundtable on closing Nigeria's compliance gap. Free, virtual, October 17, 2026 at 1:00 PM WAT. Reserve your seat.",
	twitterDescription:
		"Free virtual roundtable: Verify Once, Trust Everywhere. October 17, 2026 at 1:00 PM WAT. Reserve your seat.",
	image: OG_IMAGE_ABOUT,
	imageWidth: DEFAULT_OG_IMAGE_WIDTH,
	imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
	imageAlt: "VerifyAfrica October Roundtable – Verify Once, Trust Everywhere",
	keywords:
		"VerifyAfrica roundtable, Nigeria KYC, compliance bottleneck, identity verification Nigeria, fintech compliance event",
	canonical: "/roundtable",
} as const;

export const CONTACT_SEO = {
	title: "Contact Us – Request a Demo or Get Support | VerifyAfrica",
	description:
		"Contact VerifyAfrica to request a demo, discuss KYC, AML and KYB integration, or get support for identity verification across 54 African countries.",
	ogDescription:
		"Request a demo or get support for VerifyAfrica's KYC and AML platform. Enterprise integration across all 54 African countries.",
	twitterDescription:
		"Get in touch with VerifyAfrica — request a demo, discuss enterprise KYC/AML integration, or reach our support team across Africa.",
	image: OG_IMAGE_CONTACT,
	imageWidth: DEFAULT_OG_IMAGE_WIDTH,
	imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
	imageAlt: "Contact VerifyAfrica – Request a Demo or Get Support",
	keywords:
		"contact VerifyAfrica, request demo KYC Africa, compliance platform support, identity verification Africa contact",
	canonical: "/contact",
} as const;

export const CASE_STUDIES_SEO = {
	title: "Case Studies – KYC & AML Use Cases | VerifyAfrica",
	description:
		"See how fintechs, FX brokers, iGaming operators, banks and marketplaces use VerifyAfrica for KYC, AML and KYB across all 54 African countries.",
	ogDescription:
		"How Fintech, FX Brokers, iGaming, HR, Education, and marketplaces use VerifyAfrica for KYC and AML across 54 African countries.",
	twitterDescription:
		"Real-world KYC and AML use cases for Fintech, FX Brokers, iGaming, HR, Education, and marketplaces powered by VerifyAfrica across Africa.",
	image: OG_IMAGE_CASE_STUDIES,
	imageWidth: DEFAULT_OG_IMAGE_WIDTH,
	imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
	imageAlt: "VerifyAfrica Case Studies & Use Cases – KYC & AML Across Africa",
	keywords:
		"KYC case studies Africa, AML use cases, identity verification Africa fintech, FX broker compliance Africa",
	canonical: "/case-studies",
} as const;

export const FEATURES_INDEX_SEO = {
	title: "KYC, AML & KYB Platform: Every Check in One API | VerifyAfrica",
	description:
		"Run identity, business and transaction checks across Africa from one API, with audit trails built for regulated teams.",
	ogDescription:
		"Identity verification, KYB, AML screening, biometrics, fraud detection, and ongoing monitoring — all in one platform for Africa.",
	twitterDescription:
		"Explore VerifyAfrica's full platform: KYC, KYB, AML screening, biometrics, fraud detection, and monitoring across 54 African countries.",
	image: OG_IMAGE_FEATURES,
	imageWidth: DEFAULT_OG_IMAGE_WIDTH,
	imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
	imageAlt: "VerifyAfrica Platform Features – KYC, AML, Biometrics & KYB for Africa",
	keywords:
		"KYC features Africa, AML screening platform, identity verification API, biometrics Africa, KYB business verification, fraud detection Africa",
	canonical: "/features",
} as const;

export const SUPPORT_SEO = {
	title: "Support – Help Center & Resources | VerifyAfrica",
	description:
		"Get help with VerifyAfrica's KYC and AML platform: submit a support ticket, find API documentation and reach our team for technical assistance.",
	ogDescription:
		"Submit support tickets and find documentation for VerifyAfrica's KYC and AML compliance platform.",
	twitterDescription:
		"VerifyAfrica support — help center, documentation, and ticket submission for KYC, AML, and identity verification.",
	image: OG_IMAGE_SUPPORT,
	imageWidth: DEFAULT_OG_IMAGE_WIDTH,
	imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
	imageAlt: "VerifyAfrica Support – Help Center & Resources",
	keywords:
		"VerifyAfrica support, KYC platform help, AML compliance support, identity verification documentation",
	canonical: "/support",
} as const;

export const RESOURCES_SEO = {
	title: "Free KYC, AML & Payments Compliance Guides for Africa | VerifyAfrica",
	description:
		"Practical guides to KYC, AML and payments compliance across Nigeria, Ghana, Kenya and South Africa, written for compliance teams.",
	ogDescription:
		"Free KYC checklists, AML templates, and compliance playbooks for African fintech and financial services teams.",
	twitterDescription:
		"Free compliance resources for Africa — KYC checklists, AML templates, PEP guides, and playbooks from VerifyAfrica.",
	image: OG_IMAGE_RESOURCES,
	imageWidth: DEFAULT_OG_IMAGE_WIDTH,
	imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
	imageAlt: "VerifyAfrica Free Compliance Resources & Guides",
	keywords:
		"KYC checklist Africa, AML template, PEP screening guide, compliance playbook, African fintech compliance",
	canonical: "/resources",
} as const;

export const PRIVACY_POLICY_SEO = {
	title: "Privacy Policy | VerifyAfrica",
	description:
		"Read VerifyAfrica's Privacy Policy to understand how we collect, process, and protect personal data in our KYC, AML, and identity verification platform.",
	imageAlt: "VerifyAfrica Privacy Policy",
	canonical: "/privacy-policy",
	noIndex: true,
} as const;

export const TERMS_SEO = {
	title: "Terms of Service | VerifyAfrica",
	description:
		"Read VerifyAfrica's Terms of Service governing access to and use of our KYC, AML, and identity verification compliance platform.",
	imageAlt: "VerifyAfrica Terms of Service",
	canonical: "/terms",
	noIndex: true,
} as const;

export const COOKIE_POLICY_SEO = {
	title: "Cookie Policy | VerifyAfrica",
	description:
		"Learn how VerifyAfrica uses cookies and similar technologies on our KYC and AML compliance platform, and how you can manage your preferences.",
	imageAlt: "VerifyAfrica Cookie Policy",
	canonical: "/cookie-policy",
	noIndex: true,
} as const;

/**
 * Per-feature page metadata. Titles stay inside the 60-character cap and every
 * description is unique to that capability, so no two feature routes share a
 * title or a description.
 */
export const FEATURE_PAGE_SEO: Record<
	string,
	{ title: string; description: string }
> = {
	"identity-verification": {
		title:
			"Identity Verification for Africa: NIN, IPRS, NIA & Home Affairs | VerifyAfrica",
		description:
			"Verify government IDs across 54 countries in under 2 seconds, with an audit trail regulators accept.",
	},
	"business-verification-kyb": {
		title: "Business Verification & KYB Across Africa",
		description:
			"Verify companies, directors and beneficial owners against African business registries, with UBO mapping and ongoing monitoring for KYB compliance.",
	},
	"aml-sanctions-screening": {
		title: "AML & Sanctions Screening for African Markets",
		description:
			"Screen customers against 1,500+ sanctions lists, PEP databases and adverse media in real time, with match scoring and continuous monitoring.",
	},
	"fraud-detection": {
		title: "AI Fraud Detection for African Businesses",
		description:
			"Detect synthetic identities, account takeovers and fraud rings with device intelligence, behavioural signals and AI risk scoring at onboarding.",
	},
	"biometrics-liveness": {
		title: "Biometric Verification & Liveness Detection",
		description:
			"Confirm a real person is present with passive and active liveness detection, 3D facial matching and deepfake defence certified to ISO 30107.",
	},
	"address-verification-geolocation": {
		title: "Address Verification & Geolocation in Africa",
		description:
			"Validate African addresses, proof of address documents and device location signals to flag impossible travel, VPN use and high-risk jurisdictions.",
	},
	"transaction-risk-scoring": {
		title: "Real-Time Transaction Risk Scoring & Decisions",
		description:
			"Score every transaction in under 100ms with 300+ risk features, configurable rules and automated approve, review or decline decisions.",
	},
	"ongoing-monitoring": {
		title: "Ongoing AML and Customer Risk Monitoring",
		description:
			"Re-screen your whole customer base as sanctions, PEP and adverse media lists change, with configurable alerts and an exportable audit trail.",
	},
};

/** Metadata for the /pricing alias route so it does not reuse the homepage tags. */
export const PRICING_ROUTE_SEO = {
	title: "VerifyAfrica Pricing – Plans and Platform Fees",
	description:
		"Compare VerifyAfrica's Growth and Enterprise plans, platform fees and per-verification pricing for KYC, AML and KYB across African markets.",
	canonical: "/",
} as const;

/**
 * Deliberate <title> and meta description for guide (resource) pages where
exact wording matters for search. Used verbatim by the resource detail page.
 */
export const RESOURCE_PAGE_SEO: Record<
	string,
	{ title: string; description: string }
> = {
	"verifyafrica-kyc-ghana-guide-2026": {
		title: "KYC Registration in Ghana: 2026 Guide (BoG, Ghana Card, NIA)",
		description:
			"How KYC registration works in Ghana in 2026: Bank of Ghana tiered KYC, Ghana Card and NIA checks, and FIC reporting.",
	},
	"verifyafrica-kyc-kenya-guide-2026": {
		title: "KYC in Kenya: 2026 Guide (CBK, IPRS, ID Verification)",
		description:
			"How KYC works in Kenya in 2026: CBK rules, IPRS identity checks, and what regulated teams must keep on file.",
	},
	"fintech-payments-compliance-africa-2026": {
		title: "Fintech & Payments Compliance Africa 2026 | VerifyAfrica",
		description:
			"A 2026 guide to fintech and payments compliance in Africa: licensing and regulators, KYC and KYB duties, transaction monitoring and cross-border rules.",
	},
};

export const DATA_DISPOSAL_POLICY_SEO = {
	title: "Data Disposal & Destruction Policy | VerifyAfrica",
	description:
		"Read VerifyAfrica's Data Disposal & Destruction Policy covering secure retention, archiving and certified destruction under GDPR, NDPR and U.S. law.",
	imageAlt: "VerifyAfrica Data Disposal & Destruction Policy",
	canonical: "/data-disposal-policy",
	noIndex: true,
} as const;
