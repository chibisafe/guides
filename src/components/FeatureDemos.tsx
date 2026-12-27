import { useState } from "react";
import Link from "@docusaurus/Link";
import { files, Thumbnail, FileGrid } from "./LibraryDemo";
import styles from "../pages/index.module.css";

const crew = [
	{ tag: "Luffy", names: ["straw-hat.webp", "gear-five.mp4"] },
	{ tag: "Nami", names: ["clima-tact.png"] },
	{ tag: "Zoro", names: ["three-swords.jpg"] },
];

export function TagDemo() {
	const [filter, setFilter] = useState("One Piece");
	const results = crew.filter((item) => filter === "One Piece" || item.tag === filter);
	return (
		<div className={styles.demo}>
			<div className={styles.tree} role="group" aria-label="Tag filter">
				{["One Piece", ...crew.map((item) => item.tag)].map((name) => (
					<button key={name} aria-pressed={name === filter} onClick={() => setFilter(name)}>
						{name}
					</button>
				))}
			</div>
			<div className={styles.matches} aria-live="polite">
				{results.flatMap((item) =>
					item.names.map((name) => (
						<div className={styles.row} key={name}>
							{name}
							<span>{item.tag}</span>
						</div>
					)),
				)}
			</div>
		</div>
	);
}

const totals = [
	{ kind: "Images", files: 781, gb: 2.4 },
	{ kind: "Videos", files: 32, gb: 14.1 },
	{ kind: "Other", files: 187, gb: 1.5 },
];

export function StatsDemo() {
	const [size, setSize] = useState(true);
	const total = totals.reduce((sum, item) => sum + (size ? item.gb : item.files), 0);
	return (
		<div className={styles.demo}>
			<div className={styles.row}>
				<strong>{size ? total + " GB" : "1,000 files"}</strong>
				<div role="group" aria-label="Group by">
					<button aria-pressed={!size} onClick={() => setSize(false)}>
						Files
					</button>
					<button aria-pressed={size} onClick={() => setSize(true)}>
						Size
					</button>
				</div>
			</div>
			<div className={styles.bar} aria-hidden="true">
				{totals.map((item) => (
					<span key={item.kind} style={{ width: (100 * (size ? item.gb : item.files)) / total + "%" }} />
				))}
			</div>
			<div className={styles.legend} aria-live="polite">
				{totals.map((item) => (
					<div key={item.kind}>
						{item.kind}
						<strong>{size ? item.gb + " GB" : item.files}</strong>
					</div>
				))}
			</div>
		</div>
	);
}

export function FolderDemos() {
	const [favorites, setFavorites] = useState(files.slice(0, 2));
	const [selected, setSelected] = useState(files.slice(2, 4));
	const [expiry, setExpiry] = useState("24 hours");
	const [preview, setPreview] = useState(false);
	const remove = selected.every((file) => favorites.includes(file));
	return (
		<>
			<article>
				<h3>Sort a batch in one go</h3>
				<p>
					Select files and{" "}
					<Link to="/docs/library/folders-and-tags#change-memberships">add or remove folders and tags</Link>. Watch
					Favorites update without making extra copies.
				</p>
				<div className={styles.demo}>
					<div className={styles.row}>
						<strong>{selected.length} selected</strong>
						<button onClick={() => setSelected(selected.length === files.length ? [] : files)}>
							{selected.length === files.length ? "Clear selection" : "Select all"}
						</button>
					</div>
					<div className={styles.strip}>
						{files.map((file) => (
							<label key={file.name} className={styles.pick}>
								<Thumbnail tag={file.tag} />
								<input
									type="checkbox"
									aria-label={file.name}
									checked={selected.includes(file)}
									onChange={(e) =>
										setSelected(e.target.checked ? [...selected, file] : selected.filter((item) => item !== file))
									}
								/>
							</label>
						))}
					</div>
					<div className={styles.row}>
						<button
							className={styles.try}
							disabled={!selected.length}
							onClick={() =>
								setFavorites(
									remove
										? favorites.filter((file) => !selected.includes(file))
										: files.filter((file) => favorites.includes(file) || selected.includes(file)),
								)
							}
						>
							{selected.length && remove ? "Remove from" : "Add to"} Favorites
						</button>
						<span role="status">{favorites.length} in Favorites</span>
					</div>
				</div>
			</article>
			<article>
				<h3>Share the folder, skip the account</h3>
				<p>
					Give friends a <Link to="/docs/library/sharing">link to Favorites</Link>. Choose when it expires and
					preview what they’ll see. The calculus homework is optional.
				</p>
				<div className={styles.demo}>
					<div className={styles.row}>
						<strong>Favorites</strong>
						{preview ? (
							<span>Guest preview</span>
						) : (
							<label>
								Expiry{" "}
								<select value={expiry} onChange={(e) => setExpiry(e.target.value)}>
									<option>24 hours</option>
									<option>7 days</option>
									<option>Never</option>
								</select>
							</label>
						)}
					</div>
					{preview && favorites.length ? (
						<div className={styles.guest}>
							<FileGrid results={favorites} />
						</div>
					) : favorites.length ? (
						<div className={styles.strip}>
							{favorites.map((file) => (
								<div key={file.name} role="img" aria-label={file.name}>
									<Thumbnail tag={file.tag} />
								</div>
							))}
						</div>
					) : (
						<p className={styles.missing}>Add a file to Favorites to preview it.</p>
					)}
					<div className={styles.row}>
						{preview && <span>{expiry === "Never" ? "No expiry" : "Expires in " + expiry}</span>}
						<button
							className={styles.try}
							disabled={!favorites.length && !preview}
							onClick={() => setPreview(!preview)}
						>
							{preview ? "Back to settings" : "Preview as guest"}
						</button>
					</div>
				</div>
			</article>
		</>
	);
}
