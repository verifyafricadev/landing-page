import { useState, FormEvent } from "react";
import { track } from "@/lib/analytics";
import {
	ArrowRightIcon,
	CalendarIcon,
	CheckIcon,
	LockIcon,
} from "@phosphor-icons/react";

const FORM_URL = "https://readdy.ai/api/form/daf89jhtto0ceqqnh7kg";
const SUPABASE_URL = import.meta.env.VITE_PUBLIC_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env
	.VITE_PUBLIC_SUPABASE_ANON_KEY as string;
const NOTIFY_URL = `${SUPABASE_URL}/functions/v1/roundtable-registration-email`;

const inputBase =
	"w-full px-4 py-3 text-sm bg-white border rounded-md outline-none transition-[border-color,box-shadow] duration-200 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 placeholder:text-gray-400";
const labelBase = "block text-sm font-medium text-gray-700 mb-1.5";

const PUBLIC_EMAIL_DOMAIN_ERROR_MESSAGE =
	"Please use your work email address.";

const BLOCKED_REGISTER_EMAIL_DOMAINS = new Set([
	"aol.com",
	"fastmail.com",
	"gmail.com",
	"gmx.com",
	"googlemail.com",
	"hey.com",
	"hotmail.com",
	"icloud.com",
	"live.com",
	"mail.com",
	"me.com",
	"msn.com",
	"outlook.com",
	"pm.me",
	"proton.me",
	"protonmail.com",
	"yahoo.com",
	"ymail.com",
	"zoho.com",
]);

const isBlockedRegisterEmailDomain = (value: string): boolean => {
	const domain = value.trim().split(/@(.+)/)[1]?.trim().toLowerCase();
	return domain ? BLOCKED_REGISTER_EMAIL_DOMAINS.has(domain) : false;
};

export default function RoundtableForm() {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [submitError, setSubmitError] = useState(false);
	const [errors, setErrors] = useState<Record<string, string>>({});

	const validate = (form: HTMLFormElement) => {
		const newErrors: Record<string, string> = {};
		const data = new FormData(form);
		if (!data.get("first_name"))
			newErrors.first_name = "First name is required";
		if (!data.get("last_name")) newErrors.last_name = "Last name is required";
		const emailVal = data.get("email") as string;
		if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
			newErrors.email = "Valid work email is required";
		} else if (isBlockedRegisterEmailDomain(emailVal)) {
			newErrors.email = PUBLIC_EMAIL_DOMAIN_ERROR_MESSAGE;
		}
		if (!data.get("phone"))
			newErrors.phone = "Phone number is required for event reminders";
		if (!data.get("job_title")) newErrors.job_title = "Job title is required";
		if (!data.get("organization"))
			newErrors.organization = "Organization is required";
		return newErrors;
	};

	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		const validationErrors = validate(form);
		setErrors(validationErrors);
		if (Object.keys(validationErrors).length > 0) return;

		setIsSubmitting(true);
		setSubmitError(false);

		const formData = new FormData(form);

		const honeypotVal = ((formData.get("website_alt") as string) || "").trim();
		if (honeypotVal) {
			setIsSubmitting(false);
			setIsSubmitted(true);
			return;
		}

		const payload = {
			first_name: formData.get("first_name"),
			last_name: formData.get("last_name"),
			email: formData.get("email"),
			phone: formData.get("phone"),
			job_title: formData.get("job_title"),
			organization: formData.get("organization"),
		};

		try {
			if (FORM_URL) {
				const params = new URLSearchParams();
				Object.entries(payload).forEach(([key, value]) => {
					params.append(key, String(value ?? ""));
				});
				fetch(FORM_URL, {
					method: "POST",
					headers: {
						"Content-Type": "application/x-www-form-urlencoded",
					},
					body: params.toString(),
				}).catch(() => {
					// Readdy is optional — email notification is the source of truth
				});
			}

			const response = await fetch(NOTIFY_URL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					apikey: SUPABASE_ANON_KEY,
					Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
				},
				body: JSON.stringify(payload),
			});

			if (response.ok) {
				track("roundtable_form_submitted", {
					job_title: String(payload.job_title),
					organization: String(payload.organization),
				});
				setIsSubmitted(true);
			} else {
				setSubmitError(true);
			}
		} catch {
			setSubmitError(true);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section
			id="register"
			className="scroll-mt-32 py-20 sm:py-24 bg-gray-50"
		>
			<div className="max-w-lg mx-auto px-4 sm:px-6">
				<div className="bg-white rounded-2xl shadow-[0_25px_60px_-20px_rgba(15,23,42,0.18)] p-8">
					{isSubmitted ? (
						<div className="text-center py-12">
							<div className="w-16 h-16 flex items-center justify-center bg-teal-100 rounded-full mx-auto mb-5">
								<CheckIcon className="text-3xl text-teal-600" />
							</div>
							<h3 className="text-xl font-bold text-secondary mb-2 text-balance">
								You&apos;re in.
							</h3>
							<p className="text-sm text-gray-500 max-w-sm mx-auto text-pretty">
								Check your email for confirmation. We&apos;ll send your Google
								Meet link and calendar invite ahead of October 17.
							</p>
						</div>
					) : (
						<>
							<div className="mb-6">
								<div className="inline-flex items-center px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-xs font-semibold tracking-wide uppercase mb-4">
									<span className="w-4 h-4 flex items-center justify-center mr-1.5">
										<CalendarIcon className="text-sm" />
									</span>
									Reserve your seat
								</div>
								<h3 className="text-2xl font-bold text-secondary mb-2 text-balance">
									Register for the roundtable
								</h3>
								<p className="text-sm text-gray-500 text-pretty">
									Free and virtual. We&apos;ll use your details for event
									reminders and to share the Meet link.
								</p>
							</div>

							<form
								id="roundtable-registration-form"
								data-readdy-form
								onSubmit={handleSubmit}
								className="relative space-y-4"
							>
								<input
									type="text"
									name="website_alt"
									tabIndex={-1}
									autoComplete="off"
									aria-hidden="true"
									className="absolute left-[-9999px] h-0 w-0 overflow-hidden opacity-0"
								/>

								<div className="grid grid-cols-2 gap-4">
									<div>
										<label
											htmlFor="rt_first_name"
											className={labelBase}
										>
											First Name *
										</label>
										<input
											type="text"
											id="rt_first_name"
											name="first_name"
											placeholder="Ada"
											className={`${inputBase} ${errors.first_name ? "border-red-400 focus:ring-red-200 focus:border-red-400" : "border-gray-200"}`}
										/>
										{errors.first_name && (
											<p className="text-xs text-red-500 mt-1">
												{errors.first_name}
											</p>
										)}
									</div>
									<div>
										<label
											htmlFor="rt_last_name"
											className={labelBase}
										>
											Last Name *
										</label>
										<input
											type="text"
											id="rt_last_name"
											name="last_name"
											placeholder="Okeke"
											className={`${inputBase} ${errors.last_name ? "border-red-400 focus:ring-red-200 focus:border-red-400" : "border-gray-200"}`}
										/>
										{errors.last_name && (
											<p className="text-xs text-red-500 mt-1">
												{errors.last_name}
											</p>
										)}
									</div>
								</div>

								<div>
									<label
										htmlFor="rt_email"
										className={labelBase}
									>
										Work Email *
									</label>
									<input
										type="email"
										id="rt_email"
										name="email"
										placeholder="ada@company.com"
										className={`${inputBase} ${errors.email ? "border-red-400 focus:ring-red-200 focus:border-red-400" : "border-gray-200"}`}
									/>
									{errors.email && (
										<p className="text-xs text-red-500 mt-1">{errors.email}</p>
									)}
								</div>

								<div>
									<label
										htmlFor="rt_phone"
										className={labelBase}
									>
										Phone Number *
									</label>
									<input
										type="tel"
										id="rt_phone"
										name="phone"
										placeholder="+234 800 000 0000"
										className={`${inputBase} ${errors.phone ? "border-red-400 focus:ring-red-200 focus:border-red-400" : "border-gray-200"}`}
									/>
									<p className="text-xs text-gray-400 mt-1">
										WhatsApp preferred, for reminders
									</p>
									{errors.phone && (
										<p className="text-xs text-red-500 mt-1">{errors.phone}</p>
									)}
								</div>

								<div>
									<label
										htmlFor="rt_job_title"
										className={labelBase}
									>
										Job Title *
									</label>
									<input
										type="text"
										id="rt_job_title"
										name="job_title"
										placeholder="Head of Compliance"
										className={`${inputBase} ${errors.job_title ? "border-red-400 focus:ring-red-200 focus:border-red-400" : "border-gray-200"}`}
									/>
									{errors.job_title && (
										<p className="text-xs text-red-500 mt-1">
											{errors.job_title}
										</p>
									)}
								</div>

								<div>
									<label
										htmlFor="rt_organization"
										className={labelBase}
									>
										Organization *
									</label>
									<input
										type="text"
										id="rt_organization"
										name="organization"
										placeholder="Acme Payments"
										className={`${inputBase} ${errors.organization ? "border-red-400 focus:ring-red-200 focus:border-red-400" : "border-gray-200"}`}
									/>
									{errors.organization && (
										<p className="text-xs text-red-500 mt-1">
											{errors.organization}
										</p>
									)}
								</div>

								{submitError && (
									<div className="p-3 bg-red-50 border border-red-200 rounded-lg">
										<p className="text-sm text-red-700">
											Something went wrong. Please try again or email us at
											sales@verifyafrica.io.
										</p>
									</div>
								)}

								<button
									type="submit"
									disabled={isSubmitting}
									className="w-full py-3.5 bg-teal-600 text-white text-sm font-semibold rounded-lg hover:bg-teal-700 transition-[background-color,box-shadow,transform] duration-200 hover:shadow-lg hover:shadow-teal-600/20 active:scale-[0.96] disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer"
								>
									{isSubmitting ? (
										<>
											<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
											Submitting...
										</>
									) : (
										<>
											Reserve My Seat
											<ArrowRightIcon className="text-base" />
										</>
									)}
								</button>

								<p className="text-xs text-gray-400 text-center flex items-center justify-center gap-1.5 flex-wrap">
									<span className="w-3.5 h-3.5 flex items-center justify-center">
										<LockIcon className="text-xs" />
									</span>
									Your information is secure. By submitting, you agree to our{" "}
									<a
										href="/privacy-policy"
										target="_blank"
										rel="noopener noreferrer"
										className="underline underline-offset-2 hover:text-teal-500 transition-colors cursor-pointer"
									>
										Privacy Policy
									</a>
									.
								</p>
							</form>
						</>
					)}
				</div>
			</div>
		</section>
	);
}
