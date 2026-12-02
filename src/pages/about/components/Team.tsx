import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { AUTHORS } from "@/lib/authors";
import { useScrollAnimation } from "../../../hooks/useScrollAnimation";

function initialsOf(name: string): string {
	return name
		.trim()
		.split(" ")
		.filter(Boolean)
		.map((part) => part[0])
		.join("");
}

export default function Team() {
	const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

	return (
		<section
			id="team"
			ref={ref}
			className="bg-white py-20 md:py-24"
		>
			<div className="mx-auto max-w-6xl px-6 lg:px-12">
				<div
					className={`mb-12 max-w-2xl transition-all duration-700 ${
						isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
					}`}
				>
					<span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-teal-600">
						The team
					</span>
					<h2 className="mb-4 text-3xl font-bold text-secondary lg:text-4xl">
						The people behind the writing
					</h2>
					<p className="text-base leading-relaxed text-gray-500">
						Every byline on this site belongs to someone on the team. These are
						their published roles, with a link to everything they have written.
					</p>
				</div>

				<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
					{AUTHORS.map((author, index) => (
						<Link
							key={author.slug}
							to={`/authors/${author.slug}`}
							className={`group flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 transition-all duration-500 hover:border-teal-200 hover:bg-teal-50/40 cursor-pointer ${
								isVisible
									? "opacity-100 translate-y-0"
									: "opacity-0 translate-y-6"
							}`}
							style={{ transitionDelay: `${index * 90}ms` }}
						>
							<div className="mb-5 flex size-14 items-center justify-center rounded-full bg-teal-100">
								<span className="text-base font-bold text-teal-700">
									{initialsOf(author.name)}
								</span>
							</div>
							<h3 className="text-base font-bold leading-snug text-secondary group-hover:text-teal-700 transition-colors">
								{author.name}
							</h3>
							<p className="mt-1 text-sm text-teal-700">{author.role}</p>
							<p className="mt-3 text-xs leading-relaxed text-gray-500">
								Articles published under their byline on this site.
							</p>
							<span className="mt-auto flex items-center gap-2 pt-5 text-xs font-semibold text-teal-700">
								Read their articles
								<ArrowRightIcon className="size-3 transition-transform duration-300 group-hover:translate-x-1" />
							</span>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}