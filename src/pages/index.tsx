import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Layout from "@theme/Layout";
import styles from "./index.module.css";

const sections = [
	{
		title: "Install & Upgrade",
		description: "Set up Docker, HTTPS, backups, and migration.",
		path: "/docs/category/installation",
	},
	{
		title: "Use Chibisafe",
		description: "Upload, organize, preview, and share files.",
		path: "/docs/category/library",
	},
	{
		title: "Administer",
		description: "Manage accounts, permissions, and moderation.",
		path: "/docs/category/administration",
	},
	{
		title: "Integrate",
		description: "Connect uploaders, API clients, and chat apps.",
		path: "/docs/category/integrations",
	},
	{
		title: "Contribute",
		description: "Set up a development checkout and find your way around the code.",
		path: "/docs/category/contributing",
	},
];

export default function Home(): ReactNode {
	const logo = useBaseUrl("/img/logo.svg");

	return (
		<Layout
			title="Chibisafe documentation"
			description="Install or upgrade Chibisafe, use your file library, and connect uploaders and other clients."
		>
			<main className={styles.home}>
				<header className={styles.intro}>
					<div>
						<h1>Chibisafe documentation</h1>
						<p>Run your own file library, share what you need, and connect the tools you use.</p>
						<div className={styles.actions}>
							<Link className={styles.primaryAction} to="/docs/installation/running-with-docker">
								Install v7
							</Link>
							<Link className={styles.secondaryAction} to="/docs/installation/upgrade-from-v6">
								Upgrade from v6
							</Link>
						</div>
					</div>
					<img className={styles.logo} src={logo} alt="" width="156" height="156" />
				</header>

				<section className={styles.directory} aria-labelledby="browse-guides">
					<div>
						<h2 id="browse-guides">Browse the guides</h2>
						<ul className={styles.links}>
							{sections.map(({ title, description, path }) => (
								<li key={path}>
									<Link to={path}>
										<span className={styles.linkTitle}>{title}</span>
										<span>{description}</span>
									</Link>
								</li>
							))}
						</ul>
					</div>
					<aside className={styles.legacy}>
						<h2>Still on v6?</h2>
						<p>Find the original installation, storage, and uploader instructions.</p>
						<Link to="/docs/v6/intro">Read the v6 guides</Link>
					</aside>
				</section>
			</main>
		</Layout>
	);
}
