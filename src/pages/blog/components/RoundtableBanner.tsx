import { Link } from "react-router-dom";
import {
	ArrowRightIcon,
	BroadcastIcon,
	CalendarBlankIcon,
	ClockIcon,
	VideoCameraIcon,
} from "@phosphor-icons/react";
import { ROUNDTABLE } from "@/constants/roundtable";
import { track } from "@/lib/analytics";

interface RoundtableBannerProps {
	/** Optional source id so we can attribute clicks to a specific article */
	source?: string;
}

/**
 * Inline CTA banner that promotes the upcoming live roundtable.
 * Rendered inside blog articles to convert readers into registrations.
 */
export default function RoundtableBanner({ source }: RoundtableBannerProps) {
	return (
		<aside className="mt-10 relative overflow-hidden rounded-2xl bg-secondary text-white">
			{/* Warm amber accent glow */}
			<div
				className="absolute -top-24 -right-16 w-64 h-64 rounded-full opacity-20 blur-3xl"
				style={{ background: "radial-gradient(circle, #f59e0b 0%, transparent 70%)" }}
				aria-hidden="true"
			/>
			<div
				className="absolute inset-0 opacity-[0.06]"
				style={{
					backgroundImage:
						"linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
					backgroundSize: "48px 48px",
				}}
				aria-hidden="true"
			/>

			<div className="relative p-6 sm:p-8">
				<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
					<BroadcastIcon className="w-3.5 h-3.5" />
					Live roundtable · Free to attend
				</div>

				<h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug mb-2 text-balance">
					{ROUNDTABLE.title}
				</h2>
				<p className="text-sm text-white/70 leading-relaxed mb-6 max-w-xl">
					{ROUNDTABLE.subtitle}. Join VerifyAfrica CEO Justice Nwankwo and a panel
					of compliance leaders as they unpack where verification actually breaks
					down in Nigeria — and what it takes to fix it.
				</p>

				<div className="flex flex-wrap gap-x-6 gap-y-2 mb-6 text-sm text-white/80">
					<span className="inline-flex items-center gap-2">
						<CalendarBlankIcon className="w-4 h-4 text-amber-300" />
						{ROUNDTABLE.dateLabel}
					</span>
					<span className="inline-flex items-center gap-2">
						<ClockIcon className="w-4 h-4 text-amber-300" />
						{ROUNDTABLE.timeLabel} · {ROUNDTABLE.durationLabel}
					</span>
					<span className="inline-flex items-center gap-2">
						<VideoCameraIcon className="w-4 h-4 text-amber-300" />
						{ROUNDTABLE.formatLabel}
					</span>
				</div>

				<Link
					to={ROUNDTABLE.path}
					onClick={() =>
						track("roundtable_banner_clicked", { source: source ?? "blog_article" })
					}
					className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-400 text-secondary text-sm font-semibold hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap group"
				>
					Reserve My Seat
					<ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
				</Link>
			</div>
		</aside>
	);
}