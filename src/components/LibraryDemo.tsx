import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "../pages/index.module.css";

export const files = [
	{ name: "rem.webp", tag: "Rem" },
	{ name: "asuka.webp", tag: "Asuka" },
	{ name: "shinobu.webp", tag: "Shinobu" },
	{ name: "aqua.webp", tag: "Aqua" },
	{ name: "calculus.pdf", tag: "" },
];
const hints = {
	"All files": "Try Anime, then Rem. Only one of these files is actually homework.",
	Anime: "Anime includes every character tag below it.",
	Rem: "Rem is a child of Anime. This file shows up under both.",
	Documents: "There it is. Now you just have to do it.",
};
const filters = Object.keys(hints) as (keyof typeof hints)[];
export function Thumbnail({ tag }: { tag: string }) {
	const base = useBaseUrl("/img/library/");
	if (tag) return <img src={base + tag + "-medium.webp"} alt="" />;
	return (
		<div className={styles.pdf} aria-hidden="true">
			<svg viewBox="0 0 64 76" width="56" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
				<path d="M9 4h29l17 17v50H9zM38 4v17h17" />
				<text x="32" y="52" fill="currentColor" stroke="none" textAnchor="middle" fontWeight="700">
					PDF
				</text>
			</svg>
		</div>
	);
}

export default function LibraryDemo() {
	const [filter, setFilter] = useState<keyof typeof hints>("All files");
	const [query, setQuery] = useState("");
	const results = files.filter(({ name, tag }) => {
		const match =
			filter === "All files" || (filter === "Documents" ? !tag : filter === "Anime" ? !!tag : tag === filter);
		return match && name.includes(query.trim().toLowerCase());
	});
	return (
		<section className={styles.library} aria-label="Sample library">
			<div className={styles.toolbar}>
				<h2>
					<svg
						width="23"
						height="23"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.7"
						aria-hidden="true"
					>
						<path d="M2 7V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z" />
					</svg>
					Homework <small>{results.length}</small>
				</h2>
				<input
					type="search"
					placeholder="Search filenames"
					aria-label="Search filenames"
					value={query}
					onChange={(e) => {
						setQuery(e.target.value);
					}}
				/>
				<div role="group" aria-label="Filter sample files">
					{filters.map((item) => (
						<button
							key={item}
							aria-pressed={filter === item}
							onClick={() => {
								setFilter(item);
							}}
						>
							{item}
						</button>
					))}
				</div>
			</div>
			{results.length ? (
				<FileGrid results={results} />
			) : (
				<div className={styles.empty}>
					No files match this search.
					<button
						onClick={() => {
							setQuery("");
							setFilter("All files");
						}}
					>
						Clear filters
					</button>
				</div>
			)}
			<p role="status">
				{query ? results.length + " matching " + (results.length === 1 ? "file" : "files") : hints[filter]}
			</p>
		</section>
	);
}

export function FileGrid({ results }: { results: typeof files }) {
	const viewer = useRef<HTMLDialogElement>(null);
	const [index, setIndex] = useState<number | null>(null);
	const current = index === null ? null : results[index];
	const base = useBaseUrl("/img/library/");
	function move(offset: number) {
		setIndex((i) => (i === null ? null : (i + offset + results.length) % results.length));
	}
	return (
		<>
			<div className={styles.files}>
				{results.map(({ name, tag }, i) => (
					<figure key={name}>
						<button
							className={styles.openFile}
							aria-label={"Preview " + name}
							onClick={() => {
								setIndex(i);
								viewer.current?.showModal();
							}}
						>
							<Thumbnail tag={tag} />
						</button>
						<figcaption>{name}</figcaption>
					</figure>
				))}
			</div>
			<dialog
				className={styles.viewer}
				ref={viewer}
				aria-label="File preview"
				onClose={() => setIndex(null)}
				onKeyDown={(e) => {
					if (e.key === "ArrowLeft") move(-1);
					if (e.key === "ArrowRight") move(1);
				}}
			>
				<form method="dialog" className={styles.row}>
					<strong aria-live="polite">{current?.name}</strong>
					<button aria-label="Close" title="Close">
						<X aria-hidden="true" size={21} />
					</button>
				</form>
				{current &&
					(current.tag ? (
						<img src={base + current.tag + "-large.webp"} alt={current.tag} />
					) : (
						<div className={styles.paper}>
							<h3>Calculus I</h3>
							<p>Homework · Due tomorrow</p>
							<p>Find the derivative of f(x) = x² + 3x.</p>
							<p>Show your work.</p>
						</div>
					))}
				<div className={styles.row}>
					<button aria-label="Previous" title="Previous" disabled={results.length < 2} onClick={() => move(-1)}>
						<ChevronLeft aria-hidden="true" />
					</button>
					<span>
						{(index ?? 0) + 1} / {results.length}
					</span>
					<button aria-label="Next" title="Next" disabled={results.length < 2} onClick={() => move(1)}>
						<ChevronRight aria-hidden="true" />
					</button>
				</div>
			</dialog>
		</>
	);
}
