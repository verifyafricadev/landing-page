import { Link } from "react-router-dom";
import {
	ArrowRightIcon,
	NotebookIcon,
	CheckCircleIcon,
} from "@phosphor-icons/react";
import SafeImage from "@/components/base/SafeImage";
import { track } from "@/lib/analytics";

const RECAP_PATH =
	"/blog/closing-nigerias-compliance-bottleneck-roundtable-recap";

const takeaways = [
	"Where onboarding actually breaks: the handoffs, not the rules",
	"Whose job it is to close the gap, and where the panel disagreed",
	"The four changes each speaker would make first",
];

/**
 * Post-event redirect band. The roundtable has already happened, so anyone
 * landing on this page is routed straight to the written recap instead of
 * being left to register for a session that is over.
 */
export default function RecapBanner() {
	return (
		<section
			id="recap"
			className="scroll-mt-28 bg-white py-14 sm:py-16"
		>
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
				<div className="relative overflow-hidden rounded-2xl bg-secondary text-white grid lg:grid-cols-[1.12fr_1fr]">
					<div
						className="absolute -top-28 -left-20 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
						style={{
							background:
								"radial-gradient(circle, #f59e0b 0%, transparent 70%)",
						}}
						aria-hidden="true"
					/>
					<div
						className="absolute inset-0 opacity-[0.06] pointer-events-none"
						style={{
							backgroundImage:
								"linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
							backgroundSize: "52px 52px",
						}}
						aria-hidden="true"
					/>

					<div className="relative p-7 sm:p-10 lg:p-12">
						<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-5">
							<NotebookIcon className="w-3.5 h-3.5" />
							Recap published
						</div>

						<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight mb-4 text-balance">
							Missed it? Read the recap.
						</h2>

						<p className="text-sm sm:text-base text-white/70 leading-relaxed mb-6 max-w-xl text-pretty">
							The session is over, but the whole conversation is written up:
							Justice Nwankwo, Elijah Etoh, Sydney Okparaeke and Oyin Olusesi on
							where identity verification actually breaks down in Nigeria, and
							what it takes to fix it.
						</p>

						<ul className="space-y-2.5 mb-8">
							{takeaways.map((item) => (
								<li
									key={item}
									className="flex items-start gap-2.5 text-sm text-white/75 leading-relaxed"
								>
									<CheckCircleIcon className="w-4 h-4 shrink-0 mt-0.5 text-teal-300" />
									<span>{item}</span>
								</li>
							))}
						</ul>

						<div className="flex flex-col sm:flex-row sm:items-center gap-3">
							<Link
								to={RECAP_PATH}
								onClick={() =>
									track("roundtable_recap_clicked", {
										source: "roundtable_page_banner",
									})
								}
								className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-amber-400 text-secondary text-sm font-semibold hover:bg-amber-300 transition-colors cursor-pointer active:scale-[0.98] whitespace-nowrap group"
							>
								Read the full recap
								<ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
							</Link>
							<span className="text-xs text-white/50">
								7 min read · No sign-up required
							</span>
						</div>
					</div>

					<div className="relative h-56 sm:h-72 lg:h-full min-h-[240px]">
						<SafeImage
							src="https://readdy.ai/api/search-image?query=Minimalist%20editorial%20illustration%20of%20three%20separate%20stations%20in%20a%20row%2C%20a%20small%20person%20silhouette%2C%20an%20ID%20document%20shape%20and%20a%20registry%20terminal%2C%20with%20one%20thin%20amber%20break%20in%20the%20connecting%20line%20between%20them%2C%20symbolising%20the%20handoffs%20where%20KYC%20onboarding%20fails%2C%20dark%20teal%20emerald%20gradient%20with%20warm%20amber%20accents%2C%20clean%20corporate%20editorial%20style%2C%20elegant%20composition%2C%20no%20text&width=800&height=450&seq=compliance-bottleneck-card-01&orientation=landscape"
							alt="Illustration of the handoffs between people, ID documents and registries where KYC onboarding breaks down"
							title="Closing Nigeria's compliance bottleneck — roundtable recap"
						/>
						<div
							className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-secondary via-secondary/40 to-transparent"
							aria-hidden="true"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}