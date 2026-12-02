import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { ScrollIndicator } from "@/components/ui/scroll-indicator";
import { ArrowRightIcon, BroadcastIcon } from "@phosphor-icons/react";
import { isRoundtableOver, ROUNDTABLE } from "@/constants/roundtable";

export default function RoundtableHero() {
	const isOver = isRoundtableOver();

	return (
		<section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
			<Fragment>
				<div
					className="absolute inset-0 opacity-[0.07]"
					style={{
						backgroundImage:
							"linear-gradient(rgba(15,23,42,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,.8) 1px, transparent 1px)",
						backgroundSize: "64px 64px",
					}}
				/>
			</Fragment>

			<div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-40 pb-32 max-w-5xl mx-auto">
				<Fragment>
					<div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-secondary/15 bg-secondary/5 backdrop-blur-sm text-secondary text-sm font-medium mb-8">
						<BroadcastIcon />
						<span className="text-xs sm:text-sm">
							{isOver ? "This roundtable has ended" : "Free virtual roundtable"} ·{" "}
							{ROUNDTABLE.dateLabel} · {ROUNDTABLE.timeLabel}
						</span>
					</div>

					<h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-secondary tracking-tighter leading-none mb-8 text-balance">
						{ROUNDTABLE.title}
					</h1>

					<p className="text-lg sm:text-xl text-secondary max-w-3xl leading-relaxed mb-4 text-pretty">
						A live roundtable on closing Nigeria&apos;s compliance gap. Every
						pitch deck talks about &ldquo;KYC in Nigeria&rdquo; like it&apos;s
						one solved problem. It isn&apos;t.
					</p>

					<p className="text-base sm:text-lg text-secondary/70 max-w-2xl leading-relaxed mb-12 text-pretty">
						Join VerifyAfrica CEO Justice Nwankwo, Kora&apos;s Sydney
						Okparaeke, privacy and tech expert Oyin Olusesi, and compliance
						leader Elijah Etoh for a live conversation about where verification
						actually breaks down, and what it would take to fix it. We&apos;ll
						close with a short look at how VerifyAfrica is already helping close
						that gap.
					</p>

					{!isOver && (
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Button
								size="lg"
								asChild
								className="h-auto px-7 py-3.5 bg-teal-500 text-white font-semibold hover:bg-teal-400 cursor-pointer active:scale-[0.96]"
							>
								<a href="#register">
									Reserve My Seat
									<ArrowRightIcon />
								</a>
							</Button>
							<Button
								variant="outline"
								size="lg"
								asChild
								className="h-auto px-7 py-3.5 border-secondary/30 bg-transparent text-secondary font-semibold hover:border-secondary/60 hover:bg-secondary/10 hover:text-secondary cursor-pointer active:scale-[0.96]"
							>
								<a href="#why-attend">Why you should attend</a>
							</Button>
						</div>
					)}
				</Fragment>
			</div>

			<ScrollIndicator />
		</section>
	);
}
