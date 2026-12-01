import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const legacyOnlyPaths = [
	"category/storage",
	"category/uploaders",
	"installation/running-manually",
	"installation/running-with-docker-caddy-traefik",
	"installation/running-with-docker-traefik-and-nginx",
	"installation/running-with-docker-npm",
	"storage/using-network-storage",
	"uploaders/obsidian-image-uploader",
	"uploaders/using-fswatch",
	"uploaders/using-mac-os-native",
];

const config: Config = {
	title: "Chibisafe",
	tagline: "Self-hosted file storage and sharing",
	favicon: "img/favicon.ico",
	url: "https://chibisafe.app",
	baseUrl: "/",
	organizationName: "chibisafe",
	projectName: "guides",
	deploymentBranch: "gh-pages",
	trailingSlash: false,
	onBrokenLinks: "throw",
	onBrokenMarkdownLinks: "throw",
	i18n: {
		defaultLocale: "en",
		locales: ["en"],
	},
	presets: [
		[
			"classic",
			{
				docs: {
					sidebarPath: "./sidebars.ts",
					editUrl: "https://github.com/chibisafe/guides/tree/main/",
					lastVersion: "current",
					versions: {
						current: { label: "v7", path: "" },
						"6": { label: "v6", path: "v6", banner: "unmaintained" },
					},
				},
				blog: false,
				theme: {
					customCss: "./src/css/custom.css",
				},
			} satisfies Preset.Options,
		],
	],
	plugins: [
		[
			"@docusaurus/plugin-client-redirects",
			{
				redirects: [
					{ from: "/docs", to: "/docs/intro" },
					{ from: "/docs/v6", to: "/docs/v6/intro" },
					{
						from: "/docs/installation/using-network-storage",
						to: "/docs/v6/storage/using-network-storage",
					},
					...legacyOnlyPaths.map((path) => ({
						from: `/docs/${path}`,
						to: `/docs/v6/${path}`,
					})),
				],
			},
		],
	],
	themes: [
		[
			"@easyops-cn/docusaurus-search-local",
			{
				indexBlog: false,
				indexPages: false,
				hashed: true,
			},
		],
	],
	themeConfig: {
		image: "img/og.jpg",
		navbar: {
			title: "Chibisafe",
			logo: { alt: "Chibisafe logo", src: "img/logo.svg" },
			items: [
				{
					type: "docSidebar",
					sidebarId: "tutorialSidebar",
					position: "left",
					label: "Documentation",
				},
				{ type: "docsVersionDropdown", position: "left" },
				{ to: "pathname:///api-reference/", target: "_self", label: "API Reference", position: "left" },
				{ href: "https://github.com/chibisafe/chibisafe", label: "GitHub", position: "right" },
				{ href: "https://discord.gg/5g6vgwn", label: "Discord", position: "right" },
				{ href: "https://patreon.com/pitu", label: "Patreon", position: "right" },
			],
		},
		colorMode: {
			defaultMode: "dark",
			respectPrefersColorScheme: true,
		},
		prism: {
			theme: prismThemes.github,
			darkTheme: prismThemes.oneDark,
			additionalLanguages: ["bash", "yaml", "nginx"],
		},
	} satisfies Preset.ThemeConfig,
};

export default config;
