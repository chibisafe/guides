import { Integrations, Screenshots } from "../components/Showcase";
import { X, ExternalLink, Github, MessageCircle, Heart } from "lucide-react";
import { TagDemo, StatsDemo, FolderDemos } from "../components/FeatureDemos";
import LibraryDemo from "../components/LibraryDemo";
import { type ReactNode, useRef } from "react";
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
	const dialog = useRef<HTMLDialogElement>(null);
	const video = useRef<HTMLVideoElement>(null);
	const ad = useBaseUrl("/chibisafe-ad.mp4");
	const captions = useBaseUrl("/chibisafe-ad.vtt");

	return (
		<Layout
			title="Your self-hosted file library"
			description="Upload, organize and share files on your own server with chibisafe. Explore nested tags, bulk edits, resumable uploads and webhooks."
		>
			<main className={styles.home}>
				<header className={styles.intro}>
					<h1>
						Your taste is questionable.
						<br />
						<span>How you organize&nbsp;it shouldn’t be.</span>
					</h1>
					<p>
						chibisafe is a free, open-source file library you host yourself. Organize your screenshots, clips and
						actual homework, then share them with a link.
					</p>
					<div className={styles.actions}>
						<Link className={styles.primaryAction} to="/docs/installation/running-with-docker">
							Install v7 with Docker
						</Link>
						<button
							className={styles.secondaryAction}
							onClick={() => {
								dialog.current?.showModal();
								video.current?.play().catch(() => {
									/* Native controls remain available. */
								});
							}}
						>
							<svg width="15" height="16" viewBox="0 0 15 16" aria-hidden="true">
								<path fill="currentColor" d="M2 1 14 8 2 15Z" />
							</svg>
							Watch the ad <span>0:18</span>
						</button>
					</div>
				</header>
				<dialog
					ref={dialog}
					className={styles.player}
					aria-label="chibisafe ad"
					onClose={() => video.current?.pause()}
				>
					<form method="dialog">
						<button aria-label="Close" title="Close">
							<X aria-hidden="true" />
						</button>
					</form>
					<video controls playsInline preload="none" src={ad} ref={video}>
						<track kind="captions" src={captions} srcLang="en" label="English" />
					</video>
					<a href={ad} aria-label="Open video directly" title="Open video directly">
						<ExternalLink size={18} />
					</a>
				</dialog>
				<LibraryDemo />
				<Integrations />
				<section className={styles.features} aria-labelledby="features">
					<h2 id="features">One day you’ll sort that folder.</h2>
					<p>Might as well start with ours. Try these examples right in your browser.</p>
					<div className={styles.examples}>
						<article>
							<h3>Tag Luffy. Find One Piece.</h3>
							<p>
								Make Luffy a <Link to="/docs/library/folders-and-tags#create-a-tag-hierarchy">child tag</Link> of
								One Piece. Filter by the series to see the whole crew, or pick a character to narrow it down.
							</p>
							<TagDemo />
						</article>
						<article>
							<h3>Where did all that space go?</h3>
							<p>
								Switch between file count and size in <Link to="/docs/library/statistics">library statistics</Link>
								. In this collection just 32 videos take up most of the disk.
							</p>
							<StatsDemo />
						</article>
						<FolderDemos />
					</div>
				</section>
				<Screenshots />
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
						<p>
							<Link to="/docs/installation/upgrade-from-v6">Upgrade to v7</Link> or keep the original guides handy.
						</p>
						<Link to="/docs/v6/intro">Read the v6 guides</Link>
					</aside>
				</section>
				<footer className={styles.footer}>
					<img src={useBaseUrl("/img/logo.svg")} width="76" height="80" loading="lazy" alt="" />
					<h2>Built by people with too many screenshots.</h2>
					<p>
						We're a group of weebs building the file host we wanted for ourselves. chibisafe is free, open
						source and a passion project.
					</p>
					<div className={styles.actions}>
						<a href="https://github.com/chibisafe/chibisafe">
							<Github size={18} />
							Contribute on GitHub
						</a>
						<a href="https://discord.gg/5g6vgwn">
							<MessageCircle size={18} />
							Join Discord
						</a>
						<a href="https://www.patreon.com/pitu">
							<Heart size={18} />
							Support the project
						</a>
					</div>
				</footer>
			</main>
		</Layout>
	);
}
