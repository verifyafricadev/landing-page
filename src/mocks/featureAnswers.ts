/**
 * Self-contained answer blocks for product pages.
 *
 * Every answer below opens with a direct definition or direct answer and then
 * adds one concrete supporting detail. All regulator names, registries and
 * figures are reused from facts already published elsewhere on the site — no
 * new laws, numbers, certifications or statistics are introduced here.
 */

export interface AnswerBlock {
	question: string;
	answer: string;
}

export const featureAnswers: Record<string, AnswerBlock[]> = {
	"identity-verification": [
		{
			question: "What is identity verification in Africa?",
			answer:
				"Identity verification in Africa means checking a person's ID against the country's own national database - NIMC NIN in Nigeria, IPRS in Kenya, NIA in Ghana, Home Affairs in South Africa - not just scanning a document. A scan proves a card exists; a registry check proves the person does. Where a live registry connection is available, the check returns the registered record for that identity number, and the result lands in under 3 seconds with a full audit trail attached.",
		},
		{
			question: "How long does an identity verification check take?",
			answer:
				"Most identity verification checks return in under 3 seconds. The engine extracts the document data, validates it, cross-checks the national registry where a connection exists, and returns a risk score with a pass, fail or review decision. Cases that need a human eye are flagged rather than silently rejected, and a full audit trail is stored for regulatory review. All 54 African countries are supported, with coverage depth varying by market.",
		},
		{
			question: "Is identity data stored after a verification check?",
			answer:
				"Document images are processed and discarded by default, and extracted identity data is retained according to your own data retention policy on NDPR and GDPR compliant infrastructure. That separation matters for African operations, where data minimisation is an explicit requirement under Nigeria's NDPR, South Africa's POPIA and Kenya's Data Protection Act. You keep the audit record regulators ask for without holding on to the underlying images longer than your policy allows.",
		},
	],

	"business-verification-kyb": [
		{
			question: "What is business verification (KYB) in Africa?",
			answer:
				"Business verification, or KYB, is the process of confirming that a company is genuinely registered, who controls it, and who ultimately benefits from it before you onboard it as a customer. In African markets this means querying the national business registry directly - CAC in Nigeria, CIPC in South Africa, RGC in Ghana, ORC in Kenya - rather than relying on documents the company supplies itself. A company's own certificate proves it exists on paper; a registry query proves it exists today.",
		},
		{
			question: "What does a KYB check actually confirm?",
			answer:
				"A KYB check confirms four things: the company's official registration record, its directors, its ownership structure, and its ultimate beneficial owners above your threshold. VerifyAfrica's default UBO threshold is 25% ownership or control and is fully configurable, so it can be aligned to FATF guidance and the local requirement in each market. Each director and beneficial owner is then verified individually as a person and screened against sanctions, PEP and adverse media data.",
		},
		{
			question: "How often should business verification be repeated?",
			answer:
				"Business verification should not stop at onboarding. Company status, directors and ownership all change, and a record that was clean on day one can be stale within months. Ongoing monitoring re-checks company status, director changes and new sanctions exposure continuously, and alerts you when something moves rather than waiting for the next periodic review. That continuous layer is what turns a one-off KYB check into a defensible ongoing due diligence programme.",
		},
	],

	"aml-sanctions-screening": [
		{
			question: "What is AML sanctions screening?",
			answer:
				"AML sanctions screening is the process of checking a customer or entity against sanctions lists, politically exposed person (PEP) databases and adverse media before and during a business relationship. VerifyAfrica screens against 1,500+ lists including OFAC, UN, EU, HMT and FATF sources, plus PEP coverage across 200+ countries, with results returning in under 500ms so the check fits inside a live onboarding flow rather than queueing behind it.",
		},
		{
			question: "How does screening reduce false positives?",
			answer:
				"False positives are reduced by scoring each potential match on confidence rather than treating every name similarity as a hit. Contextual data such as date of birth, nationality and available identifiers is used to filter matches, and the fuzzy matching engine handles name variations, transliterations, nicknames and aliases. The goal is not fewer alerts for their own sake, but alerts a compliance team can actually act on - a clear match, with the reasons visible, instead of a queue nobody can clear.",
		},
		{
			question: "What is continuous sanctions monitoring?",
			answer:
				"Continuous monitoring re-screens your existing customer base automatically as sanctions, PEP and adverse media lists change, so a customer who was clean at onboarding does not stay silently clean after a new listing appears. Alerts are delivered by webhook, email or dashboard, each carrying the full match context and a route into case management. Standard monitoring delivers alerts within an hour of a list update, and every screening event and decision is written to an exportable audit trail.",
		},
	],

	"transaction-risk-scoring": [
		{
			question: "What is a transaction risk score?",
			answer:
				"A transaction risk score is a single numeric rating assigned to a transaction at the moment it happens, built from identity signals, behavioural data and transaction patterns, which then drives an automated approve, review or decline decision. VerifyAfrica scores each transaction in under 100ms using 300+ risk features including velocity checks, peer benchmarking and historical patterns, so the score can sit inside a live payment authorisation flow rather than in a nightly batch.",
		},
		{
			question: "What does a transaction data risk score measure?",
			answer:
				"A transaction data risk score measures how far a specific payment departs from what is expected for that customer, channel and counterparty. The engine enriches each transaction with derived features - how often this customer transacts, how the amount compares to their own history and to anonymised peers, and whether the device or channel has changed - then combines several models into an ensemble score. Higher scores route to review or decline, lower scores pass without adding friction.",
		},
		{
			question: "Can transaction risk rules be customised?",
			answer:
				"Yes. Decision logic is fully configurable, either through a visual rules builder for velocity limits, amount thresholds and custom conditions, or through ML score thresholds, and you can bring your own models into the decisioning engine via the model API. Feedback on decisions in the dashboard is used to retrain models and tune rules, which is how false positives come down over time. Scoring latency stays under 100ms at the 99th percentile on the standard path.",
		},
	],
};

/**
 * Feature pages that should surface a specific article in their "From the Blog"
 * section (in addition to what is already declared on the feature itself).
 */
export const featureRelatedArticles: Record<string, string[]> = {
	"identity-verification": [
		"what-happens-inside-an-identity-verification-check",
		"liveness-detection-skin-tone-bias",
	],
	"business-verification-kyb": [
		"business-verification-resets-at-every-border",
		"unmasking-ubo-live-registry-verification-vs-scraped-databases",
	],
	"aml-sanctions-screening": [
		"the-director-who-was-flagged",
		"beyond-primary-user-aml-screening-close-associates",
	],
	"fraud-detection": ["the-budget-isnt-the-defense"],
	"transaction-risk-scoring": ["the-budget-isnt-the-defense"],
	"ongoing-monitoring": ["the-director-who-was-flagged"],
};

/** Guides (resource ids) surfaced beside the related reading on a feature page. */
export const featureRelatedResources: Record<string, string[]> = {
	"identity-verification": [
		"verifyafrica-kyc-kenya-guide-2026",
		"verifyafrica-kyc-ghana-guide-2026",
		"fintech-payments-compliance-africa-2026",
	],
	"business-verification-kyb": ["fintech-payments-compliance-africa-2026"],
	"aml-sanctions-screening": ["fintech-payments-compliance-africa-2026"],
	"transaction-risk-scoring": ["fintech-payments-compliance-africa-2026"],
};

/** Summary answer blocks rendered on the /features hub. */
export const featuresHubAnswers: AnswerBlock[] = [
	{
		question: "What does the VerifyAfrica platform actually do?",
		answer:
			"VerifyAfrica runs identity verification, business verification (KYB), AML and sanctions screening, biometrics and liveness detection, address verification, fraud detection, transaction risk scoring and ongoing monitoring from one platform across all 54 African countries. One integration covers KYC, AML and KYB rather than stitching three vendors together, and every check writes to a single audit trail that regulators can follow from identity number to decision.",
	},
	{
		question: "Do the checks query government registries directly?",
		answer:
			"Yes. Where a live connection exists, checks query the sovereign registry rather than inferring from a document image - NIMC NIN in Nigeria, IPRS in Kenya, NIA and the Ghana Card in Ghana, Home Affairs in South Africa, and CAC, CIPC, RGC and ORC for company data. Direct registry queries return the registered record, which is what makes an audit trail defensible; document scanning only proves a card exists, not that the person or company behind it does.",
	},
	{
		question: "Can these capabilities run as one API?",
		answer:
			"Identity, business and transaction checks all run through one REST API with mobile SDKs for iOS and Android, so a fintech, bank or marketplace can add KYC, KYB and transaction risk scoring without integrating separate vendors. Each capability returns a risk score and a pass, review or decline decision, and the whole set shares the same case management and reporting layer rather than producing disconnected exports for a compliance team to reconcile by hand.",
	},
	{
		question: "How are these checks kept proportionate to risk?",
		answer:
			"Checks are tiered rather than flat. A low-risk customer can be verified with a lighter set of documents, while higher-risk relationships move into enhanced due diligence, ongoing monitoring or manual review. Because screening results are confidence-scored and transaction decisions are rule-driven, friction is added where risk actually sits instead of being applied evenly to everyone - which is what keeps honest customers from being pushed out while organised fraud walks through.",
	},
];