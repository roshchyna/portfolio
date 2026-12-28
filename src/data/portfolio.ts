export type Experience = {
	company: string;
	dates: string;
	description: string;
	role: string;
	tags: string[];
};

export const experiences: Experience[] = [
	{
		company: "Booli.ai by Fulcrum Technology Solutions",
		dates: "2023 - 2026",
		role: "Frontend Developer",
		description:
			"Redesigned filters across 17 pages so security analysts could save, share, and restore searches. Led the React 19 migration across 70+ files and built shared components for 15+ screens. Established reusable component patterns in Storybook that four frontend engineers adopted. Added 20 component test suites and made regression checks a requirement for merging dashboard changes. Reduced the size of self-hosted fonts by 76%, from 563 KB to 134 KB, through font subsetting and WOFF2 conversion.",
		tags: [
			"React",
			"TypeScript",
			"TanStack Query",
			"Highcharts",
			"Playwright",
			"GitLab CI",
		],
	},
	{
		company: "iptiQ by Swiss Re",
		dates: "2022 - 2023",
		role: "Associate Software Engineer",
		description:
			"Unified three insurance quote workflows under one GraphQL API, removing duplicate services and mapping code. Extended Node.js and TypeScript pricing logic to handle taxes, discounts, and multiple currencies. Built APIs for policy documents and service requests.",
		tags: [
			"TypeScript",
			"React",
			"Node.js",
			"GraphQL",
			"Apollo",
			"REST APIs",
			"Jest",
		],
	},
	{
		company: "VP Software",
		dates: "2019 - 2022",
		role: "Frontend Developer",
		description:
			"Built product catalogs for nine countries, including right-to-left layouts for Arabic, and added server-side rendering to 30 Next.js pages. Built a ticketing system that let property managers add service forms across web and React Native apps without a new release.",
		tags: [
			"React",
			"Next.js",
			"React Native",
			"TypeScript",
			"GraphQL",
			"Directus",
			"AWS Lambda",
		],
	},
];

export const primarySkills = [
	"React",
	"TypeScript",
	"JavaScript",
	"Next.js",
	"React Native",
	"GraphQL",
	"Node.js",
	"REST APIs",
	"Accessibility",
	"Automated testing",
];
