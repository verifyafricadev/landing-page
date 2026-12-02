import { Link } from "react-router-dom";
import SafeImage from "@/components/base/SafeImage";
import { blogArticles } from "@/mocks/blogArticles";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { findAuthor } from "@/lib/authors";
import {
	ArrowRightIcon,
	ArrowUpRightIcon,
	ClockIcon,
} from "@phosphor-icons/react";

type Article = (typeof blogArticles)[number];

function MetaRow({
	article,
	linkAuthor = false,
}: {
	article: Article;
	linkAuthor?: boolean;
}) {
	const authorProfile = linkAuthor ? findAuthor(article.author) : undefined;

	return (
		<div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-gray-500">
			<span className="inline-flex items-center gap-1.5">
				<i className="ri-calendar-line text-sm" aria-hidden />
				{article.date}
			</span>
			<span className="inline-flex items-center gap-1.5">
				<ClockIcon className="w-3.5 h-3.5" aria-hidden />
				{article.readTime}
			</span>
			<span className="inline-flex items-center gap-1.5">
				<i className="ri-user-line text-sm" aria-hidden />
				{authorProfile ? (
					<Link
						to={`/authors/${authorProfile.slug}`}
						className="hover:text-teal-700 transition-colors cursor-pointer"
					>
						{article.author}
					</Link>
				) : (
					article.author
				)}
			</span>
		</div>
	);
}

function LeadArticleCard({ article }: { article: Article }) {
	return (
		<div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_70px_rgba(15,23,42,0.10)]">
			<Link
				to={`/blog/${article.id}`}
				className="relative block aspect-[16/9] w-full overflow-hidden bg-gray-100 cursor-pointer"
				aria-label={article.title}
			>
				<SafeImage
					src={article.image}
					alt={`${article.title} — illustration`}
					title={`${article.title} — VerifyAfrica blog`}
					width={800}
					height={450}
					decoding="async"
					className="transition-transform duration-700 group-hover:scale-[1.03]"
				/>
				<div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
					<span className="rounded-full bg-teal-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
						Featured
					</span>
					<span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-teal-700 ring-1 ring-teal-100">
						{article.category}
					</span>
				</div>
			</Link>

			<div className="flex flex-1 flex-col p-5 sm:p-7">
				<Link
					to={`/blog/${article.id}`}
					className="block cursor-pointer"
				>
					<h3 className="text-xl font-bold leading-snug text-secondary transition-colors duration-300 group-hover:text-teal-700 sm:text-2xl">
						{article.title}
					</h3>
				</Link>
				<p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
					{article.excerpt}
				</p>

				<div className="mt-auto pt-5">
					<MetaRow
						article={article}
						linkAuthor
					/>
					<Link
						to={`/blog/${article.id}`}
						className="mt-4 flex items-center gap-2 text-sm font-semibold text-teal-600 cursor-pointer"
					>
						Read the article
						<ArrowRightIcon
							className="text-sm transition-transform duration-300 group-hover:translate-x-1"
							aria-hidden
						/>
					</Link>
				</div>
			</div>
		</div>
	);
}

function CompactArticleCard({ article }: { article: Article }) {
	return (
		<Link
			to={`/blog/${article.id}`}
			className="group flex gap-4 rounded-xl border border-gray-200 bg-white p-3.5 transition-all duration-300 hover:border-teal-200 hover:shadow-md cursor-pointer"
		>
			<div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:h-28 sm:w-28">
				<SafeImage
					src={article.image}
					alt={`${article.title} — illustration`}
					title={`${article.title} — VerifyAfrica blog`}
					width={400}
					height={225}
					decoding="async"
					className="transition-transform duration-700 group-hover:scale-105"
				/>
			</div>

			<div className="flex min-w-0 flex-col justify-center">
				<span className="text-[11px] font-semibold uppercase tracking-wide text-teal-700">
					{article.category}
				</span>
				<h3 className="mt-1.5 line-clamp-3 text-sm font-bold leading-snug text-secondary transition-colors duration-300 group-hover:text-teal-700 sm:text-base">
					{article.title}
				</h3>
				<p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400">
					<span>{article.date}</span>
					<span className="inline-flex items-center gap-1">
						<ClockIcon className="w-3 h-3" aria-hidden />
						{article.readTime}
					</span>
				</p>
			</div>
		</Link>
	);
}

/**
 * Posts that should lead the homepage strip after the lead article, in
 * priority order. They are the pieces that carry the most explanatory weight
 * for new visitors, so they stay reachable from the homepage.
 */
const STRIP_PRIORITY_IDS = [
	"the-year-end-review-is-coming",
	"what-happens-inside-an-identity-verification-check",
	"the-budget-isnt-the-defense",
	"south-africa-fica-amendments-2025",
];

export default function BlogInsights() {
	const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

	const featured = blogArticles.find((article) => article.featured) ?? blogArticles[0];

	const prioritised = STRIP_PRIORITY_IDS.map((articleId) =>
		blogArticles.find(
			(article) => article.id === articleId && article.id !== featured.id,
		),
	).filter((article): article is Article => Boolean(article));

	const remaining = blogArticles.filter(
		(article) =>
			article.id !== featured.id &&
			!prioritised.some((pick) => pick.id === article.id),
	);

	const recent = [...prioritised, ...remaining].slice(0, 2);

	return (
		<section
			id="insights"
			className="border-b border-gray-200 bg-gray-50 py-16 sm:py-20 lg:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
				<div
					ref={ref}
					className={`transition-all duration-700 ${
						isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
					}`}
				>
					<div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
						<div className="max-w-2xl">
							<span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-teal-700 ring-1 ring-teal-100">
								<i className="ri-article-line text-sm" aria-hidden />
								From the Blog
							</span>
							<h2 className="text-2xl font-bold leading-tight text-secondary sm:text-3xl md:text-4xl">
								Compliance, argued properly
							</h2>
							<p className="mt-3 text-sm text-gray-600 sm:text-base">
								Working notes from the desks of the people who screen identity for a
								living, not marketing copy.
							</p>
						</div>

						<Link
							to="/blog"
							className="group inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-teal-700 hover:text-teal-800 cursor-pointer"
						>
							All articles
							<span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-white transition-transform duration-300 group-hover:translate-x-0.5">
								<ArrowUpRightIcon className="text-sm" aria-hidden />
							</span>
						</Link>
					</div>

					<div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-5">
						<div className="lg:col-span-3">
							<LeadArticleCard article={featured} />
						</div>

						<div className="flex flex-col gap-4 md:gap-6 lg:col-span-2">
							{recent.map((article) => (
								<CompactArticleCard key={article.id} article={article} />
							))}

							<Link
								to="/blog"
								className="group flex flex-1 flex-col justify-center rounded-xl bg-secondary p-5 transition-all duration-300 hover:bg-secondary/95 cursor-pointer"
							>
								<div className="flex items-start gap-3">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-teal-200">
										<i className="ri-book-open-line text-lg" aria-hidden />
									</div>
									<div className="min-w-0">
										<p className="text-sm font-bold text-white">
											The full reading list
										</p>
										<p className="mt-1 text-xs leading-relaxed text-gray-300">
											{blogArticles.length} field notes on screening, regulators
											and the law.
										</p>
										<span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300">
											Browse the archive
											<ArrowRightIcon
												className="text-xs transition-transform duration-300 group-hover:translate-x-1"
												aria-hidden
											/>
										</span>
									</div>
								</div>
							</Link>
						</div>
					</div>

					<Link
						to="/resources/fintech-payments-compliance-africa-2026"
						className="group mt-4 flex flex-col gap-3 rounded-xl border border-teal-100 bg-teal-50/70 p-4 transition-colors duration-300 hover:border-teal-200 hover:bg-teal-50 sm:flex-row sm:items-center sm:justify-between cursor-pointer"
					>
						<div className="flex items-start gap-3">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-teal-600 ring-1 ring-teal-100">
								<i className="ri-file-text-line text-lg" aria-hidden />
							</div>
							<div className="min-w-0">
								<p className="text-[11px] font-bold uppercase tracking-wide text-teal-700">
									Featured guide
								</p>
								<p className="mt-1 text-sm font-bold leading-snug text-secondary">
									Fintech &amp; Payments Compliance in Africa: 2026 Guide
								</p>
							</div>
						</div>
						<span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-teal-700">
							Read the guide
							<ArrowRightIcon
								className="text-xs transition-transform duration-300 group-hover:translate-x-1"
								aria-hidden
							/>
						</span>
					</Link>
				</div>
			</div>
		</section>
	);
}