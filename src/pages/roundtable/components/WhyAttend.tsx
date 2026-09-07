import {
	ChatsCircleIcon,
	ClipboardTextIcon,
	PresentationIcon,
	UsersThreeIcon,
	type Icon,
} from "@phosphor-icons/react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ROUNDTABLE } from "@/constants/roundtable";

const reasons: { icon: Icon; title: string; description: string }[] = [
	{
		icon: ClipboardTextIcon,
		title: "Where onboarding actually breaks",
		description:
			"A working session on the exact point a customer is trying to sign up, not a recap of KYC as a solved slide in a pitch deck.",
	},
	{
		icon: UsersThreeIcon,
		title: "The desks that live this",
		description:
			"Hear what smoother compliance looks like from payments, privacy and tech, a compliance officer, and the team building verification infrastructure.",
	},
	{
		icon: ChatsCircleIcon,
		title: "Live audience Q&A",
		description:
			"Bring the bottleneck you live with. The session is moderated discussion first, then open questions from the room.",
	},
	{
		icon: PresentationIcon,
		title: "A short look at the fix",
		description:
			"We close with a concise VerifyAfrica demo, how teams are already verifying once and reusing that trust, instead of repeating KYC at every institution.",
	},
];

const topics = [
	"Where compliance actually breaks down at the point of onboarding a customer.",
	"Whose job it is to close the identity verification gap: registries, regulators, or private infrastructure.",
	"What “smoother compliance” looks like from a compliance officer's desk, a regulator's desk, and a payments company's desk.",
	"One change, policy or technical, that could meaningfully cut onboarding friction in Nigeria over the next 12 months.",
];

export default function WhyAttend() {
	const { ref, isVisible } = useScrollAnimation();

	return (
		<section
			id="why-attend"
			className="scroll-mt-32 py-20 sm:py-24 bg-white"
		>
			<div
				ref={ref}
				className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12"
			>
				<div className="text-center max-w-3xl mx-auto mb-14">
					<span className="inline-block text-xs font-semibold tracking-widest uppercase text-teal-600 mb-3">
						Why you should attend
					</span>
					<h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4 text-balance">
						This is a working session, not a product pitch
					</h2>
					<p className="text-gray-500 leading-relaxed text-pretty">
						Nigeria&apos;s ID and KYC landscape is fragmented. This call brings
						identity, payments, and compliance people onto one Meet to talk
						about how it can work better in practice.
					</p>
				</div>

				<div className="grid sm:grid-cols-2 gap-5 mb-16">
					{reasons.map((reason, index) => {
						const Icon = reason.icon;
						return (
							<div
								key={reason.title}
								className={`group p-7 rounded-2xl border border-gray-100 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.16)] hover:-translate-y-1 transition-[transform,opacity,box-shadow] duration-200 ${
									isVisible
										? "opacity-100 translate-y-0"
										: "opacity-0 translate-y-8"
								}`}
								style={{ transitionDelay: `${index * 100}ms` }}
							>
								<div className="w-12 h-12 flex items-center justify-center bg-teal-50 rounded-xl mb-5 group-hover:scale-110 transition-transform duration-300">
									<Icon className="text-xl text-teal-600" />
								</div>
								<h3 className="text-lg font-bold text-secondary mb-2 text-balance">
									{reason.title}
								</h3>
								<p className="text-sm text-gray-500 leading-relaxed text-pretty">
									{reason.description}
								</p>
							</div>
						);
					})}
				</div>

				<div className="rounded-2xl bg-secondary text-white p-8 sm:p-10 mb-16 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.45)]">
					<h3 className="text-xl sm:text-2xl font-bold mb-6 text-balance">
						What we&apos;ll cover
					</h3>
					<ol className="space-y-4">
						{topics.map((topic, index) => (
							<li
								key={topic}
								className="flex gap-4 text-sm sm:text-base text-white/80 leading-relaxed text-pretty"
							>
								<span className="tabular-nums shrink-0 text-teal-300 font-semibold">
									{String(index + 1).padStart(2, "0")}
								</span>
								<span>{topic}</span>
							</li>
						))}
					</ol>
				</div>

				<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
					{[
						{ label: "When", value: ROUNDTABLE.dateLabel },
						{ label: "Time", value: ROUNDTABLE.timeLabel },
						{ label: "Length", value: ROUNDTABLE.durationLabel },
						{ label: "Where", value: ROUNDTABLE.formatLabel },
					].map((item) => (
						<div
							key={item.label}
							className="rounded-xl border border-gray-100 bg-gray-50 px-5 py-4"
						>
							<p className="text-xs font-semibold uppercase tracking-wider text-teal-600 mb-1">
								{item.label}
							</p>
							<p className="text-sm font-medium text-secondary">{item.value}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
