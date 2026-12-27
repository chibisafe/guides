import { readFile, writeFile } from "node:fs/promises";

const [tag] = process.argv.slice(2);
if (!tag || !/^v7\.\d+\.\d+(?:-[\w.-]+)?$/.test(tag)) {
	throw new Error("Pass a v7 release tag, for example npm run update:openapi -- v7.0.0");
}

const releaseBase = "https://github.com/chibisafe/chibisafe/releases";
const assetUrl = `${releaseBase}/download/${tag}/openapi.json`;
const referenceDirectory = new URL("../static/api-reference/", import.meta.url);
const pagePath = new URL("index.html", referenceDirectory);
const sourceBlock = /<!-- openapi-source:start -->[\s\S]*?<!-- openapi-source:end -->/;
const page = await readFile(pagePath, "utf8");
if (!sourceBlock.test(page)) throw new Error("The API reference is missing its source markers");

const response = await fetch(assetUrl, { signal: AbortSignal.timeout(30_000) });
if (!response.ok) throw new Error(`Could not download ${assetUrl} (HTTP ${response.status})`);

const document = await response.text();
const schema = JSON.parse(document);
if (!/^3\.1\.\d+$/.test(schema?.openapi) || !Object.keys(schema.paths ?? {}).some((path) => path.startsWith("/api/v1/"))) {
	throw new Error(`The ${tag} release asset is missing the v7 OpenAPI schema`);
}

const releaseSource = [
	"<!-- openapi-source:start -->",
	'<p class="reference-source">',
	`\tChibisafe <a href="${releaseBase}/tag/${tag}">${tag}</a>`,
	"</p>",
	`<a id="openapi-download" href="./openapi.json?v=${tag.slice(1)}" download>Download OpenAPI JSON</a>`,
	"<!-- openapi-source:end -->",
].join("\n\t\t\t");

await writeFile(new URL("openapi.json", referenceDirectory), document);
await writeFile(pagePath, page.replace(sourceBlock, releaseSource));
console.log(`Updated the API reference for ${tag}`);
