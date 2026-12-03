// Lazy load the article bodies — only fetched when needed, not parsed on initial load
export async function getArticleBody(
	category: string,
	id?: string,
): Promise<{
	paragraphs: string[];
	takeaways: string[];
	faqs: { question: string; answer: string }[];
	images: { url: string; caption: string }[];
}> {
	const {
		articleBodyById,
		articleBodyByCategory,
		articleTakeawaysById,
		articleFAQsById,
		articleImagesById,
	} = await import("@/mocks/articleBodies");
	const paragraphs =
		id && articleBodyById[id]
			? articleBodyById[id]
			: (articleBodyByCategory[category] ??
				articleBodyByCategory["Best Practices"]);
	const takeaways =
		id && articleTakeawaysById[id]
			? articleTakeawaysById[id]
			: [
					"Stay ahead of regulatory changes with automated monitoring tools.",
					"A risk-based approach maximises compliance efficiency without sacrificing coverage.",
					"Technology and human expertise must work together for optimal outcomes.",
					"Documentation and audit trails are as important as the decisions themselves.",
				];
	const faqs =
		id && articleFAQsById?.[id]
			? articleFAQsById[id]
			: [];
	const images = id && articleImagesById?.[id] ? articleImagesById[id] : [];
	return { paragraphs, takeaways, faqs, images };
}

export type ArticleBody = Awaited<ReturnType<typeof getArticleBody>>;

/**
 * Set by the build-time prerender, which cannot wait for the page's effect to
 * load the body. Always undefined in the browser.
 */
export const prerenderStore = globalThis as { __articleBody?: ArticleBody };
