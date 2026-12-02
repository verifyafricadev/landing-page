import type { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import type { AnswerBlock } from "@/mocks/featureAnswers";

interface FeatureAnswerBlocksProps {
	blocks: AnswerBlock[];
	eyebrow?: string;
	heading?: string;
	description?: string;
	/** Optional extra content rendered under the answers (e.g. a guide link). */
	footer?: ReactNode;
}

/**
 * Renders quotable Q&A blocks: each question is an H2, each answer is a
 * self-contained paragraph. Answers carry the `.feature-answer` class so the
 * page's SpeakableSpecification can point at them for answer engines.
 */
export default function FeatureAnswerBlocks({
	blocks,
	eyebrow = "In Short",
	heading = "Direct answers, before the detail",
	description = "The questions buyers and compliance teams actually ask, answered without the surrounding pitch.",
	footer,
}: FeatureAnswerBlocksProps) {
	const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

	if (!blocks || blocks.length === 0) return null;

	return (
		<section className="border-y border-gray-100 bg-gray-50 py-16 md:py-24">
			<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
				<div
					ref={ref}
					className={`transition-all duration-700 ${
						isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
					}`}
				>
					<div className="mb-10 max-w-2xl">
						<span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-teal-700 ring-1 ring-teal-100">
							<i
								className="ri-question-answer-line text-sm"
								aria-hidden
							/>
							{eyebrow}
						</span>
						<h2 className="text-2xl font-bold leading-tight text-secondary sm:text-3xl md:text-4xl">
							{heading}
						</h2>
						<p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
							{description}
						</p>
					</div>

					<div className="space-y-4">
						{blocks.map((block) => (
							<div
								key={block.question}
								className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7"
							>
								<h2 className="text-lg font-bold leading-snug text-secondary sm:text-xl">
									{block.question}
								</h2>
								<p className="feature-answer mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
									{block.answer}
								</p>
							</div>
						))}
					</div>

					{footer && <div className="mt-6">{footer}</div>}
				</div>
			</div>
		</section>
	);
}