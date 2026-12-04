// WordPress care plans shown as cards (CarePlanCards) and confirmed on the
// "Plan your website" page. Figures match the "greencrown studio – Care
// Plans" PDF, with ad-hoc work at £60/hour.

export type CarePlan = {
	/** Used in links: /plan-your-website?plan=<slug> */
	slug: string;
	name: string;
	price: string;
	priceNote: string;
	/** Monthly hours, shown in bold under the price (same spot on each card). */
	hours?: string;
	features: string[];
	/** Shown after the features without a tick: something not included. */
	note?: string;
	featured?: boolean;
	/** Card colour: lime when featured; otherwise light mauve or white. */
	mauve?: boolean;
	/** Spans the full row under the priced cards. */
	wide?: boolean;
	cta: string;
};

export const CARE_PLANS: CarePlan[] = [
	{
		slug: "basic",
		name: "Basic",
		price: "£15",
		priceNote: "per month",
		features: [
			"Hosting",
			"One backup a month",
			"Automatic WordPress core security updates",
		],
		note: "Fixes, changes, plugin updates and hack recovery at £60 an hour",
		cta: "Get started",
	},
	{
		slug: "care",
		hours: "1 hour a month",
		mauve: true,
		name: "Care",
		price: "£60",
		priceNote: "per month",
		features: [
			"Everything in Basic, with weekly backups",
			"Plugin updates kept on top of",
			"Restored from backup if it breaks or is hacked",
		],
		cta: "Get started",
	},
	{
		slug: "growth",
		hours: "7 hours a month",
		name: "Growth",
		price: "£240",
		priceNote: "per month",
		features: [
			"Everything in Care",
			"Design changes and new features",
			"SEO content to help customers find you",
		],
		featured: true,
		cta: "Get started",
	},
	{
		slug: "pro",
		hours: "14 hours a month",
		mauve: true,
		name: "Pro",
		price: "£450",
		priceNote: "per month",
		features: [
			"Everything in Growth",
			"Priority turnaround, within 2 working days",
			"A monthly check-in call",
		],
		cta: "Get started",
	},
	{
		slug: "tailored",
		wide: true,
		name: "Tailored",
		price: "Let's talk",
		priceNote: "",
		features: [
			"Custom-built sites and other platforms",
			"Moving off Wix, Squarespace or Ionos",
			"Larger builds, content or SEO programmes",
			"A plan shaped to what you need",
		],
		cta: "Talk to us",
	},
];

export const getCarePlan = (slug: string | undefined) =>
	CARE_PLANS.find((plan) => plan.slug === slug);
