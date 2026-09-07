import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { Resend } from "npm:resend@4.0.0";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SALES_EMAIL = "sales@verifyafrica.io";
const FROM_EMAIL = "VerifyAfrica <noreply@verifyafrica.io>";

Deno.serve(async (req: Request) => {
	if (req.method !== "POST") {
		return new Response(JSON.stringify({ error: "Method not allowed" }), {
			status: 405,
			headers: { "Content-Type": "application/json" },
		});
	}

	try {
		if (!RESEND_API_KEY) {
			console.error("RESEND_API_KEY not configured");
			return new Response(
				JSON.stringify({ success: false, error: "RESEND_API_KEY not configured" }),
				{ status: 500, headers: { "Content-Type": "application/json" } },
			);
		}

		const body = await req.json();
		const { first_name, last_name, email, phone, job_title, organization } =
			body;

		const resend = new Resend(RESEND_API_KEY);
		const fullName = `${first_name || ""} ${last_name || ""}`.trim();

		const salesText = [
			"New Roundtable Registration from VerifyAfrica Website",
			"",
			"Event: Verify Once, Trust Everywhere — Saturday, October 17, 2026, 1:00 PM WAT",
			"",
			"Registrant:",
			`- Name: ${fullName || "Not provided"}`,
			`- Email: ${email || "Not provided"}`,
			`- Phone: ${phone || "Not provided"}`,
			`- Job title: ${job_title || "Not provided"}`,
			`- Organization: ${organization || "Not provided"}`,
		].join("\n");

		const salesResult = await resend.emails.send({
			from: FROM_EMAIL,
			to: [SALES_EMAIL],
			subject: `Roundtable registration: ${fullName || "Unknown"} — ${organization || "Unknown org"}`,
			text: salesText,
		});

		if (salesResult.error) {
			console.error("Resend error:", salesResult.error);
			return new Response(
				JSON.stringify({ success: false, error: salesResult.error.message }),
				{ status: 500, headers: { "Content-Type": "application/json" } },
			);
		}

		if (email) {
			try {
				const confirmText = [
					`Hi ${first_name || "there"},`,
					"",
					"You're in. Your seat is reserved for VerifyAfrica's October roundtable:",
					"",
					"Verify Once, Trust Everywhere: Closing Nigeria's Compliance Bottleneck",
					"Saturday, October 17, 2026 · 1:00 PM WAT · Live on Google Meet",
					"",
					"We'll send your Google Meet link and calendar invite ahead of the session.",
					"",
					"— The VerifyAfrica team",
				].join("\n");

				await resend.emails.send({
					from: FROM_EMAIL,
					to: [email],
					subject: "You're in: VerifyAfrica October Roundtable",
					text: confirmText,
				});
			} catch (confirmErr) {
				console.error("Confirmation email failed:", confirmErr);
			}
		}

		return new Response(
			JSON.stringify({ success: true, id: salesResult.data?.id }),
			{ status: 200, headers: { "Content-Type": "application/json" } },
		);
	} catch (err) {
		console.error("Unexpected error:", err);
		return new Response(
			JSON.stringify({ success: false, error: "Internal server error" }),
			{ status: 500, headers: { "Content-Type": "application/json" } },
		);
	}
});
