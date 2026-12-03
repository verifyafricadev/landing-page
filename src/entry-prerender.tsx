/* eslint-disable react-refresh/only-export-components */
/**
 * Build-time only: renders one route to HTML so crawlers that do not run
 * JavaScript still receive that page's text and head tags.
 */
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import { AppRoutes } from "./router";
import { DemoModalProvider } from "./hooks/useDemoModal";
import { PAGE_SEO } from "./constants/pageSeo";
import * as seo from "./constants/seo";
import { blogArticles } from "./mocks/blogArticles";
import { getArticleBody, prerenderStore } from "./pages/blog/article/articleBody";

export { PAGE_SEO, seo };

export async function render(url: string) {
	const store = globalThis as { __seoProps?: Record<string, unknown> };
	store.__seoProps = undefined;
	const article = blogArticles.find((a) => url === `/blog/${a.id}`);
	prerenderStore.__articleBody = article
		? await getArticleBody(article.category, article.id)
		: undefined;
	const errors: unknown[] = [];
	const { prelude } = await prerender(
		<I18nextProvider i18n={i18n}>
			<StaticRouter location={url}>
				<DemoModalProvider>
					<AppRoutes />
				</DemoModalProvider>
			</StaticRouter>
		</I18nextProvider>,
		{
			onError: (error) => void errors.push(error),
			// Keep all text in place rather than moving large sections into hidden
			// blocks that only a script reveals.
			progressiveChunkSize: Infinity,
		},
	);
	const html = await new Response(prelude).text();
	if (errors.length) throw errors[0];
	return { html, head: store.__seoProps };
}
