import { lazy, Suspense, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import SafeImage from "@/components/base/SafeImage";
import Navbar from "@/pages/home/components/Navbar";
import SEOHead from "@/components/feature/SEOHead";
import { useDemoModal } from "@/hooks/useDemoModal";
import { blogArticles } from "@/mocks/blogArticles";
import {
	AUTHORS,
	authorUrl,
	createAuthorPersonSchema,
} from "@/lib/authors";
import { buildPageTitle, clampDescription, DEFAULT_OG_IMAGE, SITE_URL } from "@/constants/seo";
import { createBreadcrumbList } from "@/lib/schema";
import {
	ArrowLeftIcon,
	ArrowRightIcon,
	ClockIcon,
} from "@phosphor-icons/react";

const Footer = lazy(() => import("@/pages/home/components/Footer"));

function initialsOf(name: string): string {
	return name
		.trim()
		.split(" ")
		.filter(Boolean)
		.map((part) => part[0])
		.join("");
}

export default function AuthorPage() {
	const { slug } = useParams<{ slug: string }>();
	const { openDemo } = useDemoModal();

	const author = useMemo(
		() => AUTHORS.find((profile) => profile.slug === slug),
		[slug],
	);

	const articles = useMemo(
		() =>
			author
				? blogArticles.filter((article) => article.author === author.name)
				: [],
		[author],
	);

	const topics = useMemo(
		() => Array.from(new Set(articles.map((article) => article.category))),
		[articles],
	);

	if (!author) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-gray-50">
				<SEOHead
					title="Author Not Found | VerifyAfrica"
					description="This author profile could not be found. Read VerifyAfrica's KYC, AML and KYB articles written by our compliance team."
					canonical="/blog"
					noIndex
					{...DEFAULT_OG_IMAGE}
				/>
				<div className="text-center">
					<h1 className="mb-2 text-xl font-bold text-secondary">
						Author Not Found
					</h1>
					<p className="mb-6 text-sm text-gray-500">
						This author profile does not exist or has moved.
					</p>
					<Link
						to="/blog"
						className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 cursor-pointer"
					>
						<ArrowLeftIcon className="size-4" />
						Back to the blog
					</Link>
				</div>
			</div>
		);
	}

	const profilePath = `/authors/${author.slug}`;
	const profileUrl = authorUrl(author.slug);
	const pageTitle = buildPageTitle(`${author.name} – ${author.role}`, " | VerifyAfrica");
	const pageDescription = clampDescription(
		`${author.name} is ${author.role} at VerifyAfrica, writing on ${topics.join(", ")}. Read every article they have published on identity and compliance in Africa.`,
	);

	const personSchema = {
		"@context": "https://schema.org",
		...createAuthorPersonSchema(author.name, author.role),
		description: `${author.name} is ${author.role} at VerifyAfrica.`,
		knowsAbout: topics.length > 0 ? topics : ["KYC", "AML", "KYB"],
	};

	const schema = [
		personSchema,
		{
			"@context": "https://schema.org",
			"@type": "ProfilePage",
			"@id": `${profileUrl}#webpage`,
			url: profileUrl,
			name: pageTitle,
			description: pageDescription,
			inLanguage: "en",
			isPartOf: { "@id": `${SITE_URL}/#website` },
			mainEntity: { "@id": `${profileUrl}#person` },
		},
		createBreadcrumbList(profilePath, [
			{ name: "Home", path: "/" },
			{ name: "Blog", path: "/blog" },
			{ name: author.name, path: profilePath },
		]),
	];

	const otherAuthors = AUTHORS.filter((profile) => profile.slug !== author.slug);

	return (
		<div className="min-h-screen bg-white">
			<SEOHead
				title={pageTitle}
				description={pageDescription}
				keywords={`${author.name}, ${author.role}, verifyafrica author, KYC articles Africa, AML insights`}
				canonical={profilePath}
				imageAlt={`${author.name} – ${author.role} at VerifyAfrica`}
				schema={schema}
				{...DEFAULT_OG_IMAGE}
			/>
			<Navbar
				onRequestDemo={openDemo}
				variant="solid"
			/>

			<section className="bg-gradient-to-b from-teal-50/70 to-white pt-28 pb-12 md:pt-32 md:pb-16">
				<div className="mx-auto max-w-4xl px-6">
					<Link
						to="/blog"
						className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800 cursor-pointer"
					>
						<ArrowLeftIcon className="size-3.5" />
						All articles
					</Link>

					<div className="flex flex-col gap-6 sm:flex-row sm:items-start">
						<div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-teal-100 ring-4 ring-white">
							<span className="text-2xl font-bold text-teal-700">
								{initialsOf(author.name)}
							</span>
						</div>
						<div className="min-w-0">
							<h1 className="text-3xl font-bold leading-tight text-secondary md:text-4xl">
								{author.name}
							</h1>
							<p className="mt-2 text-sm font-semibold text-teal-700">
								{author.role} · VerifyAfrica
							</p>
							<p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600">
								{author.name} writes for VerifyAfrica on{" "}
								{topics.length > 0 ? topics.join(", ") : "compliance in African markets"}.
								Every article below was published on this site under their byline.
							</p>
							{topics.length > 0 && (
								<div className="mt-5 flex flex-wrap gap-2">
									{topics.map((topic) => (
										<span
											key={topic}
											className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 ring-1 ring-teal-100"
										>
											{topic}
										</span>
									))}
								</div>
							)}
						</div>
					</div>
				</div>
			</section>

			<section className="py-12 md:py-16">
				<div className="mx-auto max-w-4xl px-6">
					<div className="mb-8 flex items-baseline justify-between gap-4 border-b border-gray-100 pb-4">
						<h2 className="text-xl font-bold text-secondary">
							Articles by {author.name}
						</h2>
						<span className="text-sm text-gray-400">
							{articles.length} {articles.length === 1 ? "article" : "articles"}
						</span>
					</div>

					{articles.length === 0 ? (
						<p className="text-sm text-gray-500">
							No articles are published under this byline yet.
						</p>
					) : (
						<div className="space-y-4">
							{articles.map((article) => (
								<Link
									key={article.id}
									to={`/blog/${article.id}`}
									className="group flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-4 transition-colors hover:border-teal-200 hover:bg-teal-50/30 sm:flex-row cursor-pointer"
								>
									<div className="h-32 w-full shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:h-24 sm:w-40">
										<SafeImage
											src={article.image}
											alt={`${article.title} — illustration`}
											title={`${article.title} — VerifyAfrica blog`}
											width={400}
											height={225}
											loading="lazy"
											decoding="async"
											className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
										/>
									</div>
									<div className="min-w-0 flex-1">
										<span className="text-xs font-semibold text-teal-600">
											{article.category}
										</span>
										<h3 className="mt-1 text-base font-bold leading-snug text-secondary transition-colors group-hover:text-teal-700">
											{article.title}
										</h3>
										<p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-500">
											{article.excerpt}
										</p>
										<p className="mt-3 flex items-center gap-3 text-xs text-gray-400">
											<span>{article.date}</span>
											<span className="flex items-center gap-1">
												<ClockIcon className="size-3.5" />
												{article.readTime}
											</span>
										</p>
									</div>
								</Link>
							))}
						</div>
					)}
				</div>
			</section>

			<section className="border-t border-gray-100 bg-gray-50 py-12 md:py-16">
				<div className="mx-auto max-w-4xl px-6">
					<h2 className="mb-6 text-lg font-bold text-secondary">
						More from the team
					</h2>
					<div className="grid gap-4 sm:grid-cols-3">
						{otherAuthors.map((profile) => (
							<Link
								key={profile.slug}
								to={`/authors/${profile.slug}`}
								className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-teal-200 cursor-pointer"
							>
								<div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-100">
									<span className="text-xs font-bold text-teal-700">
										{initialsOf(profile.name)}
									</span>
								</div>
								<div className="min-w-0">
									<p className="truncate text-sm font-semibold text-secondary group-hover:text-teal-700">
										{profile.name}
									</p>
									<p className="truncate text-xs text-gray-500">{profile.role}</p>
								</div>
								<ArrowRightIcon className="ml-auto size-3.5 shrink-0 text-teal-600" />
							</Link>
						))}
					</div>
					<p className="mt-6 text-xs text-gray-400">
						All roles are the ones published with the bylines on this site.
					</p>
				</div>
			</section>

			<Suspense fallback={null}>
				<Footer />
			</Suspense>
		</div>
	);
}