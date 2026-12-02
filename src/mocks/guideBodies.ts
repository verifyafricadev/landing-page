/**
 * Published body content for the four country guides.
 *
 * Every statement below is built only from facts already published on these
 * guide pages (their summaries, teaser bullets and gated checklists). No new
 * law, section number, deadline, fine, threshold or statistic is introduced.
 *
 * Each section is one H2 with a self-contained 60–120 word answer directly
 * under it, followed by the checklist items that already existed in the guide.
 */

export interface GuideSection {
	id: string;
	heading: string;
	answer: string;
	/** Checklist items that already existed in the guide's gated content. */
	points?: string[];
}

export interface GuideBody {
	/** Number of sections shown before the lead-capture block. */
	leadAfter: number;
	sections: GuideSection[];
}

export const guideBodies: Record<string, GuideBody> = {
	"verifyafrica-kyc-ghana-guide-2026": {
		leadAfter: 3,
		sections: [
			{
				id: "how-kyc-registration-works-in-ghana",
				heading:
					"How KYC registration works in Ghana (tiered KYC at Bank of Ghana)",
				answer:
					"KYC registration in Ghana is tiered by the Bank of Ghana: simplified, standard and enhanced due diligence each carry their own document requirements and transaction limits, so the level of verification a customer goes through matches the risk and the size of the relationship. Identity is anchored on the Ghana Card through the National Identification Authority (NIA), which is being phased in as the primary ID, with fallback procedures for legacy voter ID and NHIS card holders. Alongside onboarding, Ghana's Financial Intelligence Centre (FIC) sets AML/CFT reporting obligations, and the Data Protection Act governs lawful processing of biometric data and cross-border transfers.",
				points: [
					"Ghanaian PEP screening guide covering West African databases, adverse media sources and political exposure tiering",
				],
			},
			{
				id: "bog-tiered-kyc-framework",
				heading: "What the Bank of Ghana tiered KYC framework requires",
				answer:
					"The framework classifies every customer into simplified, standard or enhanced due diligence before onboarding begins. Simplified due diligence sets the lightest document requirements and the lowest transaction limits; standard due diligence applies to ordinary retail relationships; enhanced due diligence adds documentation and scrutiny where risk is higher. Because the classification drives both what a customer must provide and how far they can transact, the tier has to be recorded and revisited rather than set once. Ghanaian fintechs and rural banks alike map their onboarding flows to these three tiers so verification effort matches the risk and the size of the relationship.",
				points: [
					"Complete Ghana KYC requirement matrix by customer risk tier with BoG-aligned document acceptance rules and transaction limit mapping",
					"BoG financial institution licensing KYC prerequisites: prudential guidelines compliance, customer onboarding audit checklists and remediation templates",
				],
			},
			{
				id: "ghana-card-nia-verification",
				heading: "How Ghana Card and NIA verification work",
				answer:
					"The Ghana Card, issued by the National Identification Authority, is being phased in as the sole primary identity document, and verification runs against NIA records rather than a photographed card alone. Applications built for legacy documents keep fallback procedures for voter ID and NHIS card holders while that rollout completes. A direct NIA query returns the registered identity record for the number supplied, which is what produces an audit trail a regulator can follow; a scan only proves that a card exists. The guide maps NIA endpoints, sandbox onboarding and error handling for real-time verification.",
				points: [
					"Ghana Card verification API integration guide with NIA endpoint mapping, sandbox onboarding steps and error handling for real-time verification",
				],
			},
			{
				id: "data-protection-act",
				heading: "What the Data Protection Act requires when processing KYC data",
				answer:
					"KYC processing of biometric data needs a lawful processing ground under Ghana's Data Protection Act, registration as a data controller with the Data Protection Commission, and attention to cross-border transfer restrictions when verification happens outside Ghana. Data minimisation applies: collect what the check needs rather than everything a form could ask for. A data protection impact assessment is the practical way to document the lawful basis, the retention period and the transfer route before go-live. Getting this right at design time is cheaper than retrofitting consent and transfer controls once the onboarding flow is already live.",
				points: [
					"Ghana Data Protection Act data protection impact assessment template tailored for biometric KYC processing and DPC registration workflows",
				],
			},
			{
				id: "fic-reporting",
				heading: "What the Financial Intelligence Centre expects from reporting entities",
				answer:
					"Ghana's Financial Intelligence Centre sets the AML/CFT reporting obligations that sit on top of onboarding: suspicious transaction reporting with a defined workflow and escalation path, and sector-specific expectations for banks, forex bureaus and mobile money operators. Reporting is only credible if the underlying checks produce records a compliance officer can review, so the KYC file and the STR workflow have to connect. The guide includes a suspicious transaction reporting template with filing workflows, deadlines and escalation matrices, rather than leaving the obligation as a policy statement nobody has operationalised.",
				points: [
					"FIC suspicious transaction reporting template with STR filing workflows, deadlines and escalation matrices for banks and mobile money operators",
				],
			},
			{
				id: "sector-kyc-obligations",
				heading: "Which sectors carry additional KYC obligations in Ghana",
				answer:
					"Beyond the Bank of Ghana's core requirements, sector regulators add their own expectations: SEC Ghana sets capital markets KYC, the National Communications Authority sets mobile money agent verification mandates, and the Ghana Investment Promotion Centre applies foreign investment due diligence. Mobile money and agent networks also carry biometric enrolment and transaction monitoring expectations. This means a single Ghanaian group can face three or four sets of requirements at once. The guide includes preparation packs for SEC Ghana and NCA examinations so the evidence exists before an inspection asks for it.",
				points: [
					"Mobile money and MTN MoMo agent KYC workflow: BoG agent eligibility criteria, biometric enrolment, liveness detection and transaction monitoring thresholds",
					"SEC Ghana and NCA compliance examination preparation pack: inspection checklists, documentation requirements and remediation templates",
				],
			},
		],
	},

	"verifyafrica-kyc-kenya-guide-2026": {
		leadAfter: 3,
		sections: [
			{
				id: "how-kyc-works-in-kenya",
				heading: "How KYC works in Kenya",
				answer:
					"KYC in Kenya is tiered by the Central Bank of Kenya: low-risk, medium-risk and high-risk classifications drive which documents are required, what transaction limits apply and how often the relationship is reviewed. Identity is verified through the Integrated Population Registration System (IPRS) via Huduma Namba / NIIMS, with fallback procedures for legacy ID holders. On top of CBK supervision sit POCAMLA amendments - expanded reporting entity categories, strengthened beneficial ownership thresholds and proliferation financing risk assessment obligations under the FRC - plus the Data Protection Act's rules on biometric processing, data minimisation and cross-border transfer.",
				points: [
					"Kenyan PEP and domestic influential person screening guide with East African databases, adverse media sources and political exposure tiering",
				],
			},
			{
				id: "cbk-tiered-kyc",
				heading: "What the CBK tiered KYC framework requires",
				answer:
					"The framework sorts every customer into a low-risk, medium-risk or high-risk classification, and that classification decides three things at once: which documents are required, what transaction limits apply, and how frequently the relationship is reviewed. A low-risk customer is not asked for a high-risk file, which is how tiering keeps onboarding proportionate. The classification has to follow the risk assessment rather than the customer's preference, and it has to be revisited as the relationship changes. The guide maps document acceptance rules and transaction limits against each tier so onboarding and monitoring stay consistent.",
				points: [
					"Complete Kenya KYC requirement matrix by customer risk tier with CBK-aligned document acceptance rules and transaction limit mapping",
				],
			},
			{
				id: "pocamla-amendments",
				heading: "What the POCAMLA amendments changed",
				answer:
					"The POCAMLA amendments expanded the categories of reporting entity, strengthened beneficial ownership thresholds, and added proliferation financing risk assessment obligations under the Financial Reporting Centre. For a Kenyan fintech that means the registration question is no longer settled by the licence alone: the entity has to confirm whether it now falls inside the reporting regime. The guide includes a reporting entity registration checklist with compliance officer appointment and AML programme documentation templates. Treating the amendment as a documentation update rather than a scope change is the predictable way to discover a gap during supervision.",
				points: [
					"POCAMLA reporting entity registration checklist with FRC compliance officer appointment and AML programme documentation templates",
				],
			},
			{
				id: "huduma-namba-iprs",
				heading: "How Huduma Namba and IPRS verification work",
				answer:
					"Identity in Kenya is resolved through the Integrated Population Registration System, reached via Huduma Namba / NIIMS, rather than inferred from a document image. Where a live connection exists the check returns the registered record for the number supplied, which is the evidence trail an examiner can follow. Rollout of digital ID adoption is phased, so onboarding flows keep fallback procedures for legacy ID holders instead of turning a transition into a rejection. The guide covers NIIMS endpoint mapping, sandbox onboarding steps and error handling for real-time verification.",
				points: [
					"Huduma Namba API integration guide with NIIMS endpoint mapping, sandbox onboarding steps and error handling for real-time verification",
				],
			},
			{
				id: "kenya-data-protection-act",
				heading: "What the Data Protection Act requires for biometric KYC",
				answer:
					"Kenya's Data Protection Act requires lawful processing grounds for biometric data, data minimisation, and controls on cross-border transfer when verification runs outside the country. Registration with the Office of the Data Protection Commissioner applies to financial institutions processing this data at scale. A data protection impact assessment is the practical record of purpose, retention and transfer route, and it is easier to write before launch than to reconstruct afterwards. Building the controls into the onboarding design keeps the KYC file defensible without adding a second consent journey later.",
				points: [
					"Kenya Data Protection Act data protection impact assessment template tailored for biometric KYC processing and ODPC filing workflows",
				],
			},
			{
				id: "kenya-sector-enforcement",
				heading: "Which sectors face additional KYC enforcement in Kenya",
				answer:
					"Beyond CBK supervision, sector regulators add their own identity requirements: CBK prudential guidelines apply to digital credit providers, the Betting Control and Licensing Board sets betting operator identity verification mandates, and the Capital Markets Authority covers capital market intermediaries. Mobile money and M-Pesa agent networks carry their own enrolment and monitoring expectations. A Kenyan group can therefore be examined by several authorities on the same onboarding flow. The guide includes FRC reporting templates and CBK digital credit provider licensing prerequisites so each requirement has a documented owner.",
				points: [
					"FRC suspicious transaction and suspicious activity reporting templates with STR/SAR filing workflows, deadlines and escalation matrices",
					"Mobile money and M-Pesa agent KYC workflow: CBK agent eligibility criteria, biometric enrolment, liveness detection and transaction monitoring thresholds",
					"CBK digital credit provider licensing KYC prerequisites: prudential guidelines compliance, customer onboarding audit checklists and remediation templates",
				],
			},
		],
	},

	"verifyafrica-kyc-nigeria-guide-2026": {
		leadAfter: 3,
		sections: [
			{
				id: "how-kyc-works-in-nigeria",
				heading: "How KYC works in Nigeria",
				answer:
					"KYC in Nigeria is built on a tiered framework set by the Central Bank of Nigeria, with BVN, NIN and NIMC integration requirements differing across Tier 1, Tier 2 and Tier 3 customers. Higher tiers carry more documentation and wider transaction limits, so the level of verification a customer completes determines what the account can actually do. Identity is resolved against national systems rather than inferred from a document image wherever a connection exists, and NFIU guidelines add reporting obligations on top. The practical result is that onboarding flow, document rules and limits all move together with the customer's tier.",
				points: [
					"Nigeria-specific PEP and sanctions screening guide: accessing local databases, adverse media sources and watchlist coverage",
				],
			},
			{
				id: "nigeria-tiered-kyc",
				heading: "What Nigeria's tiered KYC framework requires",
				answer:
					"Nigeria's tiered framework assigns each customer to Tier 1, Tier 2 or Tier 3, and each tier carries its own document requirements and transaction limits. The tiers exist so a low-value relationship can be opened with lighter verification while higher-value accounts require a fuller file. Because the tier controls what the customer can transact, it has to be set from the verification result rather than chosen by the customer during onboarding. The guide maps the requirement matrix by tier with risk weighting and document acceptance rules, so limits and evidence stay aligned as the relationship grows.",
				points: [
					"Complete Nigeria KYC requirement matrix by customer tier with risk weighting and document acceptance rules",
				],
			},
			{
				id: "bvn-nin-nimc",
				heading: "How BVN, NIN and NIMC integration fit together",
				answer:
					"The BVN identifies a banking customer across Nigerian institutions, while the NIN is the national identity number issued through NIMC. KYC design has to treat them as different layers rather than substitutes: one anchors the banking relationship, the other anchors the person. Where a live connection exists, the check should resolve the registered record for the number supplied instead of accepting a document image. The guide sets out the BVN verification API integration checklist with endpoint mapping and sample payloads, plus the NIN linkage timeline for migrating an existing customer base.",
				points: [
					"BVN verification API integration checklist with endpoint mapping, sample payloads and sandbox test cases",
					"NIN linkage compliance timeline: 18-month migration roadmap for existing customer bases with batch verification strategies",
				],
			},
			{
				id: "nigerian-id-documents",
				heading: "Which identity documents Nigerian KYC accepts",
				answer:
					"Nigeria accepts several document types, including the international passport, driver's licence, permanent voter's card and NIN slip, and each has its own verification standard. Image quality matters: resolution, lighting, angle and anti-tampering checks determine whether a document can be validated at all. A document check confirms the document exists; a registry check confirms the person behind it, so the two should not be confused. The guide documents image quality standards for each Nigerian ID type, so a step does not fail on capture quality and quietly become a false rejection.",
				points: [
					"Document image quality standards: resolution, lighting, angle and anti-tampering requirements for each Nigerian ID type",
					"Enhanced due diligence trigger conditions specific to Nigerian regulatory expectations and sector-specific thresholds",
				],
			},
			{
				id: "agent-banking-mobile-money",
				heading: "What CBN and NFIU expect from agent banking and mobile money",
				answer:
					"Agent banking and mobile money carry obligations that go beyond opening an account: biometric capture at enrolment, geolocation of the transaction, and real-time reporting under updated NFIU guidelines. Because the agent is the point of contact, agent eligibility and agent-level controls form part of the compliance perimeter rather than sitting outside it. The guide includes an agent banking KYC workflow covering biometric enrolment, liveness detection and geotagged transaction logging, so the evidence trail follows the customer instead of stopping at the branch.",
				points: [
					"Agent banking KYC workflow diagram: biometric enrolment, liveness detection and geotagged transaction logging",
				],
			},
			{
				id: "nigeria-enforcement",
				heading: "What enforcement looks like for Nigerian fintechs",
				answer:
					"Enforcement in Nigeria has focused on the operational consequences of weak controls: CBN fines, operational restrictions, and the lessons that follow a failed examination. The pattern is consistent rather than surprising, and the guide reviews recent cases for what actually triggered them. CBN's 2026 digital identity mandates and updated compliance deadlines for fintechs, mobile money operators and agent banking networks set the current timeline. Treating the requirement matrix and the audit trail as one deliverable is the difference between passing an examination and rebuilding after one.",
				points: [
					"CBN suspicious transaction reporting template with filing workflows, deadlines and escalation matrices",
				],
			},
		],
	},

	"verifyafrica-kyc-southafrica-guide-2026": {
		leadAfter: 3,
		sections: [
			{
				id: "how-kyc-works-in-south-africa",
				heading: "How KYC works in South Africa",
				answer:
					"KYC in South Africa sits under FICA, supervised by the Financial Intelligence Centre, with the Prudential Authority and the Financial Sector Conduct Authority covering prudential and conduct obligations respectively. Accountable institutions must register with the FIC and maintain a risk management and compliance programme before taking on clients. Identity verification runs against Home Affairs records through DHA Smart ID, with the Green ID Book on a deprecation path. POPIA governs how the personal and biometric data collected during that process is lawfully processed, minimised and transferred.",
				points: [
					"South African PEP and domestic influential person screening guide with African-specific databases and adverse media sources",
				],
			},
			{
				id: "fica-2024-amendments",
				heading: "What the FICA 2024 amendments changed",
				answer:
					"The 2024 amendments to FICA added accountable institution categories, expanded KYC obligations, and updated the requirements for a risk management and compliance programme. In practice more entities fall inside the regime, and existing programmes need to be re-read against the amended text rather than assumed to be current. The guide sets out an accountable institution registration checklist with compliance officer appointment and programme documentation. Where an institution cannot show a programme that matches the amended obligations, the gap becomes visible at examination rather than at onboarding.",
				points: [
					"FICA Accountable Institution registration checklist with compliance officer appointment and risk programme documentation",
				],
			},
			{
				id: "fic-guidance-existing-customers",
				heading: "What FIC guidance means for existing customer relationships",
				answer:
					"FIC guidance covers targeted financial sanctions alignment, proliferation financing risk assessment, and customer due diligence remediation timelines for relationships already on the books. The point is that KYC is not finished at onboarding: existing files have to be brought up to the current standard within a defined window. The guide includes a targeted financial sanctions screening workflow aligned to S/RES/1373 with real-time list updates, so re-screening is an operational control rather than a policy intention. Remediation is easier to defend when both the review date and the decision are recorded.",
				points: [
					"FIC Targeted Financial Sanctions screening workflow with S/RES/1373 alignment and real-time list updates",
				],
			},
			{
				id: "popia-kyc-data",
				heading: "What POPIA requires for KYC and biometric data",
				answer:
					"POPIA requires lawful processing conditions, consent where that is the applicable basis, data minimisation, and restrictions on cross-border transfer when verifying South African citizens. Biometric matching in particular should be justified by the check it serves rather than collected because the camera is already open. A data protection impact assessment is the practical record of that reasoning, covering purpose, retention and transfer route. Building these controls into the onboarding design is materially cheaper than retrofitting consent and transfer terms after launch, and it keeps the audit trail defensible.",
				points: [
					"POPIA data protection impact assessment template tailored for KYC and biometric data processing",
				],
			},
			{
				id: "dha-smart-id",
				heading: "How DHA Smart ID verification works",
				answer:
					"DHA Smart ID verification queries Home Affairs records through the available APIs rather than relying on a photographed card, and it is the direction South African identity checking is moving as the Green ID Book is deprecated. Biometric matching requirements apply at account opening for regulated institutions. A direct query returns the registered record, which is the evidence an examiner can follow; a document scan only establishes that a card exists. The guide covers endpoint mapping, sandbox access and error handling for the integration.",
				points: [
					"DHA Smart ID verification API integration guide with endpoint mapping, sandbox access and error handling",
					"VASP KYC compliance under FIC guidance: travel rule implementation, wallet screening and transaction monitoring thresholds",
				],
			},
			{
				id: "south-africa-enforcement",
				heading: "What enforcement looks like for South African institutions",
				answer:
					"South African enforcement runs through several channels at once: FIC administrative penalties, Prudential Authority restrictions, and SARB fintech licensing prerequisites that include KYC readiness. A programme that looks adequate on paper can still fail on remediation evidence, or on a sanctions list that was never re-checked after onboarding. The guide includes a regulatory examination preparation pack with FIC inspection checklists, documentation requirements and remediation templates. Preparing the evidence before the inspection is the difference between a finding and a clean report.",
				points: [
					"South African regulatory examination preparation pack: FIC inspection checklists, documentation requirements and remediation templates",
					"Complete South Africa KYC requirement matrix by customer risk tier with FICA-aligned document acceptance rules",
				],
			},
		],
	},
};

/** The four country guide resource ids, in reading order. */
export const COUNTRY_GUIDE_IDS = [
	"verifyafrica-kyc-nigeria-guide-2026",
	"verifyafrica-kyc-ghana-guide-2026",
	"verifyafrica-kyc-kenya-guide-2026",
	"verifyafrica-kyc-southafrica-guide-2026",
] as const;