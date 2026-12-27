import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
	tutorialSidebar: [
		"intro",
		{
			type: "category",
			label: "Install & Upgrade",
			link: { type: "generated-index", slug: "/category/installation" },
			items: [
				"installation/running-with-docker",
				"installation/reverse-proxy",
				"installation/storage-and-backups",
				"installation/upgrade-from-v6",
			],
		},
		{
			type: "category",
			label: "Use Chibisafe",
			link: { type: "generated-index", slug: "/category/library" },
			items: [
				"library/upload-files",
				"library/browse-and-preview",
				"library/folders-and-tags",
				"library/sharing",
				"library/account",
				"library/statistics",
			],
		},
		{
			type: "category",
			label: "Administer",
			link: { type: "generated-index", slug: "/category/administration" },
			items: [
				"administration/users-and-roles",
				"administration/moderation",
				"administration/audit-log",
				"administration/webhooks",
				"administration/troubleshooting",
			],
		},
		{
			type: "category",
			label: "Integrate",
			link: { type: "generated-index", slug: "/category/integrations" },
			items: [
				"integrations/api-keys",
				"integrations/uploads",
				"integrations/files-api",
				"integrations/sharex",
				"integrations/mcp",
				"integrations/statistics-api",
			],
		},
		{
			type: "category",
			label: "Contribute",
			link: { type: "generated-index", slug: "/category/contributing" },
			items: ["contributing/development", "contributing/architecture"],
		},
	],
};

export default sidebars;
