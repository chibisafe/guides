import { useState, useRef } from "react";
import { Webhook, Puzzle, Scan, Terminal, MessagesSquare, Maximize2, X, ArrowUpRight } from "lucide-react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "../pages/index.module.css";

const tools = [
	{
		label: "Webhooks",
		icon: Webhook,
		title: "Let the group chat know.",
		body: "Send new uploads to Discord, storage alerts to ntfy or JSON to your own service. Pick the events and details in Administration → Webhooks.",
	},
	{
		label: "Extension",
		icon: Puzzle,
		title: "Right-click. Straight to Homework.",
		body: "Save an image from the page you’re on. The Chrome and Firefox extension can send it straight to a folder on your instance.",
		url: "https://github.com/chibisafe/browser-extension",
		action: "Get the browser extension",
	},
	{
		label: "ShareX",
		icon: Scan,
		title: "From hotkey to share link.",
		body: "Take a screenshot or record a clip with ShareX. Import the uploader config from Tools and send captures straight to your server.",
		url: "/docs/integrations/sharex",
		action: "Set up ShareX",
	},
	{
		label: "REST API",
		icon: Terminal,
		title: "A home for your scripts, too.",
		body: "Upload a file with one request. Add a folder or tag header to put it in the right place before it even hits the gallery.",
		url: "/docs/integrations/uploads",
		action: "Read the upload guide",
	},
	{
		label: "MCP",
		icon: MessagesSquare,
		title: "Ask your AI.",
		body: "Connect a compatible chat client to chibisafe over MCP. Sign in with OAuth and choose which permissions to grant.",
		url: "/docs/integrations/mcp",
		action: "Connect an MCP client",
	},
];

function WebhookDemo() {
	const [event, setEvent] = useState("File uploaded");
	const [showName, setShowName] = useState(true);
	return (
		<div className={styles.demo}>
			<div className={styles.row}>
				<select aria-label="Webhook event" value={event} onChange={(e) => setEvent(e.target.value)}>
					<option>File uploaded</option>
					<option>Upload failed</option>
					<option>Storage threshold reached</option>
				</select>
				{event !== "Storage threshold reached" && (
					<label>
						<input type="checkbox" checked={showName} onChange={(e) => setShowName(e.target.checked)} /> Filename
					</label>
				)}
			</div>
			<div className={styles.message} key={event}>
				<img src={useBaseUrl("/img/logo.svg")} width="38" height="40" alt="" />
				<div>
					<strong>chibisafe</strong> · Discord preview{" "}
					<p role="status">
						{event === "Storage threshold reached"
							? "Storage is at 90% capacity."
							: event + (showName ? " · episode-1071.mp4" : "")}
					</p>
				</div>
			</div>
		</div>
	);
}

export function Integrations() {
	const [active, setActive] = useState(0);
	const tool = tools[active];
	const art = useBaseUrl("/img/library/Asuka-medium.webp");
	return (
		<section className={styles.showcase} aria-labelledby="integrations">
			<h2 id="integrations">Works with your favorite tools.</h2>
			<div className={styles.switcher} role="group" aria-label="Integrations">
				{tools.map(({ label, icon: Icon }, i) => (
					<button key={label} aria-pressed={active === i} onClick={() => setActive(i)}>
						<Icon size={18} aria-hidden="true" />
						{label}
					</button>
				))}
			</div>
			<div className={styles.integration} key={tool.label}>
				<div>
					<h3>{tool.title}</h3>
					<p>{tool.body}</p>
					{tool.url && (
						<Link to={tool.url}>
							{tool.action} <ArrowUpRight size={16} aria-hidden="true" />
						</Link>
					)}
				</div>
				{active === 0 ? (
					<WebhookDemo />
				) : (
					<div className={styles.demo}>
						{tool.label === "Extension" && (
							<div className={styles.extension}>
								<img src={art} alt="Asuka" />
								<div>
									<strong>asuka.webp</strong>
									<p>Saved to Homework</p>
								</div>
							</div>
						)}
						{tool.label === "ShareX" && (
							<>
								<strong>ShareX config</strong>
								<p>Tools → ShareX config → Import into ShareX</p>
								<code>chibisafe.sxcu</code>
							</>
						)}
						{tool.label === "REST API" && (
							<pre>{`curl "$ORIGIN/api/v1/upload" \\
  -H "X-API-Key: $CHIBISAFE_API_KEY" \\
  -F 'file=@screenshot.png'`}</pre>
						)}
						{tool.label === "MCP" && (
							<>
								<strong>Example prompt</strong>
								<p>“Find my One Piece screenshots from last month.”</p>
								<code>https://files.example.com/api/mcp</code>
							</>
						)}
					</div>
				)}
			</div>
		</section>
	);
}

const shots = [
	{
		name: "Gallery",
		file: "gallery",
		alt: "Files in gallery view with four anime prints and the upload controls",
	},
	{ name: "Filters", file: "filters", alt: "File filters for source, creator, domain and file type" },
	{
		name: "Statistics",
		file: "statistics",
		alt: "Instance storage, average file size and file mix in Administration",
	},
];
export function Screenshots() {
	const [active, setActive] = useState(0);
	const dialog = useRef<HTMLDialogElement>(null);
	const shot = shots[active];
	const src = useBaseUrl("/img/product/" + shot.file + ".png");
	return (
		<section className={styles.showcase} aria-labelledby="screens">
			<h2 id="screens">Inside chibisafe.</h2>
			<div role="group" className={styles.switcher} aria-label="Product screenshots">
				{shots.map(({ name }, i) => (
					<button key={name} aria-pressed={active === i} onClick={() => setActive(i)}>
						{name}
					</button>
				))}
			</div>
			<button
				className={styles.shot}
				onClick={() => dialog.current?.showModal()}
				aria-label={"Enlarge " + shot.name + " screenshot"}
			>
				<img key={src} src={src} width="1200" height="870" loading="lazy" alt={shot.alt} />
				<Maximize2 aria-hidden="true" />
			</button>
			<dialog className={styles.zoom} aria-label={shot.name + " screenshot"} ref={dialog}>
				<form method="dialog">
					<button aria-label="Close" title="Close">
						<X aria-hidden="true" />
					</button>
				</form>
				<div className={styles.pan}>
					<img src={src} loading="lazy" alt={shot.alt} />
				</div>
			</dialog>
		</section>
	);
}
