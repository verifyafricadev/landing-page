import { Link } from "react-router-dom";
import {
	ArrowRightIcon,
	CheckIcon,
	DownloadIcon,
	FilePdfIcon,
	ListBulletsIcon,
	LockOpenIcon,
} from "@phosphor-icons/react";
import type { GuideSection } from "@/mocks/guideBodies";
import { track } from "@/lib/analytics";

interface RelatedLink {
	id: string;
	label: string;
}

interface GuideBodyProps {
	guideId: string;
	title: string;
	overview: string[];
	sections: GuideSection[];
	leadAfter: number;
	isUnlocked: boolean;
	hasPdf: boolean;
	onOpenGate: () => void;
	onDownload: () => void;
	relatedGuides: readonly RelatedLink[];
	relatedFeatures: readonly { path: string; label: string }[];
}

export default function GuideBody({
	guideId,
	title,
	overview,
	sections,
	leadAfter,
	isUnlocked,
	hasPdf,
	onOpenGate,
	onDownload,
	relatedGuides,
	relatedFeatures,
}: GuideBodyProps) {
	const beforeLead = sections.slice(0, leadAfter);
	const afterLead = sections.slice(leadAfter);

	const renderSection = (section: GuideSection, index: number) => (
		<section
			key={section.id}
			id={section.id}
			className="scroll-mt-28 rounded-xl border border-gray-100 bg-white p-6 md:p-8"
		>
			<h2 className="text-lg md:text-xl font-bold leading-snug text-secondary">
				{index + 1}. {section.heading}
			</h2>
			<p className="resource-answer mt-3 text-gray-600 leading-relaxed">
				{section.answer}
			</p>
			{section.points && section.points.length > 0 && (
				<div className="mt-5 rounded-lg border border-teal-100 bg-teal-50/60 p-4">
					<p className="mb-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
						In the full guide
					</p>
					<ul className="space-y-2">
						{section.points.map((point) => (
							<li
								key={point}
								className="flex items-start gap-2 text-sm leading-relaxed text-gray-700"
							>
								<CheckIcon className="mt-0.5 size-4 shrink-0 text-teal-600" />
								<span>{point}</span>
							</li>
						))}
					</ul>
				</div>
			)}
		</section>
	);

	return (
		<div className="space-y-6">
			{/* Table of contents */}
			<nav
				aria-label="On this page"
				className="rounded-xl border border-gray-200 bg-white p-6"
			>
				<h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-secondary">
					<ListBulletsIcon className="size-4 text-teal-600" />
					In this guide
				</h2>
				<ol className="mt-4 space-y-2">
					{sections.map((section, index) => (
						<li key={section.id}>
							<a
								href={`#${section.id}`}
								className="flex items-start gap-2 text-sm text-gray-600 hover:text-teal-700 cursor-pointer"
							>
								<span className="w-5 shrink-0 text-xs font-semibold text-teal-600">
									{index + 1}.
								</span>
								<span>{section.heading}</span>
							</a>
						</li>
					))}
				</ol>
			</nav>

			{/* What the guide covers */}
			{overview.length > 0 && (
				<div className="rounded-xl border border-gray-100 bg-white p-6 md:p-8">
					<h2 className="mb-4 text-lg font-bold text-secondary">
						What this guide covers
					</h2>
					<ul className="space-y-3">
						{overview.map((item) => (
							<li
								key={item}
								className="flex items-start gap-3 text-gray-600"
							>
								<span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-100">
									<CheckIcon className="size-3.5 text-teal-600" />
								</span>
								<span className="text-sm leading-relaxed">{item}</span>
							</li>
						))}
					</ul>
				</div>
			)}

			{beforeLead.map((section, index) => renderSection(section, index))}

			{/* Mid-page lead capture — the PDF is the bonus, the guide is readable */}
			<div
				id="get-the-pdf"
				className="scroll-mt-28 rounded-xl border border-teal-200 bg-gradient-to-br from-teal-50 to-emerald-50 p-6 md:p-8"
			>
				<div className="flex items-start gap-3">
					<div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal-100">
						<FilePdfIcon className="size-6 text-teal-700" />
					</div>
					<div className="min-w-0">
						<h2 className="text-lg font-bold text-secondary">
							{isUnlocked
								? "Your PDF copy is unlocked"
								: "Get this guide as a PDF"}
						</h2>
						<p className="mt-2 text-sm leading-relaxed text-gray-600">
							Every section of {title} is readable on this page. The PDF version
							is the same guide in a format you can keep and share with your
							team, including the checklists and templates referenced in it.
						</p>
					</div>
				</div>

				{isUnlocked ? (
					hasPdf ? (
						<button
							type="button"
							onClick={onDownload}
							className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-600 cursor-pointer whitespace-nowrap"
						>
							<DownloadIcon className="size-4" />
							Download the PDF
						</button>
					) : (
						<p className="mt-5 text-sm font-medium text-emerald-700">
							The full guide is published above.
						</p>
					)
				) : (
					<>
						<button
							type="button"
							onClick={() => {
								track("guide_pdf_gate_opened", { guide_id: guideId });
								onOpenGate();
							}}
							className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 cursor-pointer whitespace-nowrap"
						>
							<LockOpenIcon className="size-4" />
							Email me the PDF
						</button>
						<p className="mt-3 text-center text-xs text-gray-500">
							No spam. Unsubscribe any time.
						</p>
					</>
				)}
			</div>

			{afterLead.map((section, index) => renderSection(section, index + leadAfter))}

			{/* Onward links — the other country guides, the hub and the capabilities */}
			<div className="grid gap-4 sm:grid-cols-2">
				<div className="rounded-xl border border-gray-100 bg-white p-6">
					<h2 className="mb-3 text-sm font-bold text-secondary">
						Other country guides
					</h2>
					<ul className="space-y-2">
						{relatedGuides.map((guide) => (
							<li key={guide.id}>
								<Link
									to={`/resources/${guide.id}`}
									className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800 cursor-pointer"
								>
									<ArrowRightIcon className="size-3" aria-hidden />
									{guide.label}
								</Link>
							</li>
						))}
						<li>
							<Link
								to="/resources/fintech-payments-compliance-africa-2026"
								className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800 cursor-pointer"
							>
								<ArrowRightIcon className="size-3" aria-hidden />
								Fintech &amp; payments compliance in Africa
							</Link>
						</li>
					</ul>
				</div>
				<div className="rounded-xl border border-gray-100 bg-white p-6">
					<h2 className="mb-3 text-sm font-bold text-secondary">
						Capabilities referenced
					</h2>
					<ul className="space-y-2">
						{relatedFeatures.map((feature) => (
							<li key={feature.path}>
								<Link
									to={feature.path}
									className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800 cursor-pointer"
								>
									<ArrowRightIcon className="size-3" aria-hidden />
									{feature.label}
								</Link>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}