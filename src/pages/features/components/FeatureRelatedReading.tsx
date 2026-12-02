import { Link } from "react-router-dom";
import { blogArticles } from "@/mocks/blogArticles";
import { resources } from "@/pages/resources/page";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
	ArrowRightIcon,
	ArrowUpRightIcon,
	BookOpenIcon,
	ClockIcon,
} from "@phosphor-icons/react";

interface FeatureRelatedReadingProps {
	slugs: string[];
	heading?: string;
	/** Short line explaining why this reading is relevant to the feature. */
	description?: string;
	/** Guide (resource) ids to surface alongside the articles. */
	resourceIds?: string[];
}

type Article = (typeof blogArticles)[number];

export default function FeatureRelatedReading({
	slugs,
	heading = "Read before you decide",
	description = "A closer look at the decisions this capability exists to solve.",
	resourceIds = [],
}: FeatureRelatedReadingProps) {
	const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

	const articles = slugs
		.map((slug) => blogArticles.find((article) => article.id === slug))
		.filter((article): article is Article => Boolean(article));

	const guides = resourceIds
		.map((id) => resources.find((resource) => resource.id === id))
		.filter((resource): resource is (typeof resources)[number] =>
			Boolean(resource),
		);

	if (articles.length === 0 && guides.length === 0) return null;

	return (
		<section className="relative overflow-hidden py-16 md:py-24 bg-secondary">
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(45,212,191,0.18),transparent_32%),radial-gradient(circle_at_92%_88%,rgba(255,255,255,0.08),transparent_28%)]" />
			<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
				<div
					ref={ref}
					className={`transition-all duration-700 ${
						isVisible
							? "opacity-100 translate-y-0"
							: "opacity-0 translate-y-8"
					}`}
				>
					<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8 md:mb-10">
						<div className="max-w-2xl">
							<span className="inline-block px-4 py-1.5 bg-white/10 text-teal-200 text-sm font-semibold rounded-full mb-4 ring-1 ring-white/10">
								From the Blog
							</span>
							<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
								{heading}
							</h2>
							<p className="text-base text-gray-300">{description}</p>
						</div>
						<Link
							to="/blog"
							className="group inline-flex items-center gap-2 text-sm font-semibold text-teal-300 hover:text-teal-200 whitespace-nowrap cursor-pointer"
						>
							All articles
							<span className="w-7 h-7 flex items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
								<ArrowUpRightIcon className="text-sm" aria-hidden />
							</span>
						</Link>
					</div>

					<div className="grid grid-cols-1 gap-4 md:gap-6">
						{articles.map((article) => (
							<article key={article.id}>
								<Link
									to={`/blog/${article.id}`}
									className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_70px_rgba(15,23,42,0.10)] lg:grid-cols-[0.85fr_1.15fr] cursor-pointer"
								>
									<div className="relative h-52 w-full overflow-hidden bg-gray-100 sm:h-64 lg:h-full lg:min-h-[300px]">
										<img
											src={article.image}
											alt={`${article.title} — illustration`}
											title={`${article.title} — VerifyAfrica blog`}
											className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
										/>
										<span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-teal-700 ring-1 ring-teal-100">
											{article.category}
										</span>
									</div>

									<div className="flex flex-col p-6 sm:p-7">
										<div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-gray-400">
											<span className="inline-flex items-center gap-1.5">
												<i
													className="ri-calendar-line text-sm"
													aria-hidden
												/>
												{article.date}
											</span>
											<span className="inline-flex items-center gap-1.5">
												<ClockIcon
													className="text-sm"
													aria-hidden
												/>
												{article.readTime}
											</span>
											<span className="inline-flex items-center gap-1.5">
												<i
													className="ri-user-line text-sm"
													aria-hidden
												/>
												{article.author}
											</span>
										</div>

										<h3 className="mt-4 text-xl sm:text-2xl font-bold leading-snug text-secondary transition-colors duration-300 group-hover:text-teal-700">
											{article.title}
										</h3>

										<p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-600">
											{article.excerpt}
										</p>

										<div className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-teal-600">
											Read the article
											<ArrowRightIcon
												className="text-sm transition-transform duration-300 group-hover:translate-x-1"
												aria-hidden
											/>
										</div>
									</div>
								</Link>
							</article>
						))}
					</div>

					{guides.length > 0 && (
						<div className="mt-6 grid grid-cols-1 gap-4 md:gap-6 sm:grid-cols-2">
							{guides.map((guide) => (
								<Link
									key={guide.id}
									to={`/resources/${guide.id}`}
									className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white/5 p-5 transition-colors duration-300 hover:border-teal-300/40 hover:bg-white/10 cursor-pointer"
								>
									<div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-teal-300">
										<BookOpenIcon
											className="text-sm"
											aria-hidden
										/>
										Free guide
									</div>
									<h3 className="mt-2 text-sm font-bold leading-snug text-white sm:text-base">
										{guide.title}
									</h3>
									<p className="mt-2 line-clamp-2 text-xs leading-relaxed text-gray-400">
										{guide.description}
									</p>
									<span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300">
										Read the guide
										<ArrowRightIcon
											className="text-xs transition-transform duration-300 group-hover:translate-x-1"
											aria-hidden
										/>
									</span>
								</Link>
							))}
						</div>
					)}
				</div>
			</div>
		</section>
	);
}