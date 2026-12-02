export const ROUNDTABLE = {
	title: "Verify Once, Trust Everywhere",
	subtitle: "Closing Nigeria's Compliance Bottleneck",
	dateLabel: "Saturday, October 17, 2026",
	timeLabel: "1:00 PM WAT",
	durationLabel: "60–75 minutes",
	formatLabel: "Live, virtual · Google Meet",
	startIso: "2026-10-17T13:00:00+01:00",
	endIso: "2026-10-17T14:15:00+01:00",
	path: "/roundtable",
} as const;

/** True once the event has finished; hides promotion and closes registration. */
export const isRoundtableOver = () =>
	Date.now() > Date.parse(ROUNDTABLE.endIso);
