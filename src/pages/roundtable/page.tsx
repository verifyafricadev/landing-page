import { lazy, Suspense } from "react";
import { useDemoModal } from "../../hooks/useDemoModal";
import Navbar from "@/pages/home/components/Navbar";
import RoundtableHero from "./components/RoundtableHero";
import SEOHead from "../../components/feature/SEOHead";
import { ROUNDTABLE_SEO, SITE_URL } from "@/constants/seo";
import { isRoundtableOver, ROUNDTABLE } from "@/constants/roundtable";
import {
	createBreadcrumbList,
	createWebPageSchema,
	SCHEMA_IDS,
} from "@/lib/schema";

const RecapBanner = lazy(() => import("./components/RecapBanner"));
const WhyAttend = lazy(() => import("./components/WhyAttend"));
const RoundtableForm = lazy(() => import("./components/RoundtableForm"));
const Footer = lazy(() => import("@/pages/home/components/Footer"));

const roundtableSchema = [
	createWebPageSchema({
		path: ROUNDTABLE_SEO.canonical,
		name: ROUNDTABLE_SEO.title,
		description: ROUNDTABLE_SEO.description,
		speakableCssSelectors: isRoundtableOver()
			? ["#why-attend"]
			: ["#why-attend", "#register"],
	}),
	createBreadcrumbList(ROUNDTABLE_SEO.canonical, [
		{ name: "Home", path: "/" },
		{ name: "October Roundtable", path: ROUNDTABLE_SEO.canonical },
	]),
	{
		"@context": "https://schema.org",
		"@type": "Event",
		name: `${ROUNDTABLE.title}: ${ROUNDTABLE.subtitle}`,
		description: ROUNDTABLE_SEO.description,
		startDate: ROUNDTABLE.startIso,
		endDate: ROUNDTABLE.endIso,
		eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
		eventStatus: "https://schema.org/EventScheduled",
		location: {
			"@type": "VirtualLocation",
			url: `${SITE_URL}${ROUNDTABLE.path}`,
		},
		organizer: { "@id": SCHEMA_IDS.organization },
		isAccessibleForFree: true,
		inLanguage: "en",
		url: `${SITE_URL}${ROUNDTABLE.path}`,
		offers: isRoundtableOver() ? undefined : {
			"@type": "Offer",
			price: 0,
			priceCurrency: "NGN",
			availability: "https://schema.org/InStock",
			url: `${SITE_URL}${ROUNDTABLE.path}#register`,
		},
	},
];

export default function RoundtablePage() {
	const { openDemo } = useDemoModal();

	return (
		<div className="min-h-screen bg-white">
			<SEOHead
				title={ROUNDTABLE_SEO.title}
				description={ROUNDTABLE_SEO.description}
				ogDescription={ROUNDTABLE_SEO.ogDescription}
				twitterDescription={ROUNDTABLE_SEO.twitterDescription}
				keywords={ROUNDTABLE_SEO.keywords}
				canonical={ROUNDTABLE_SEO.canonical}
				image={ROUNDTABLE_SEO.image}
				imageWidth={ROUNDTABLE_SEO.imageWidth}
				imageHeight={ROUNDTABLE_SEO.imageHeight}
				imageAlt={ROUNDTABLE_SEO.imageAlt}
				schema={roundtableSchema}
			/>
			<Navbar
				onRequestDemo={openDemo}
				variant="solid"
			/>
			<RoundtableHero />
			<Suspense fallback={<div className="h-96 bg-white" />}>
				<RecapBanner />
			</Suspense>
			<Suspense fallback={<div className="h-96 bg-white" />}>
				<WhyAttend />
			</Suspense>
			{!isRoundtableOver() && (
				<Suspense fallback={<div className="h-96 bg-gray-50" />}>
					<RoundtableForm />
				</Suspense>
			)}
			<Suspense fallback={null}>
				<Footer />
			</Suspense>
		</div>
	);
}
