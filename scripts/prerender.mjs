import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const distClientDir = path.resolve(rootDir, "dist/client");
const distServerEntry = path.resolve(rootDir, "dist/server/entry-server.js");

const routes = ["/", "/about"];

const template = await fs.readFile(
  path.join(distClientDir, "index.html"),
  "utf-8"
);

const { render } = await import(pathToFileURL(distServerEntry).href);

async function writeRoute(route, html) {
  if (route === "/") {
    await fs.writeFile(path.join(distClientDir, "index.html"), html, "utf-8");
    return;
  }

  const cleanRoute = route.replace(/^\//, "");

  // Supports /about/
  const folderOutputPath = path.join(distClientDir, cleanRoute, "index.html");
  await fs.mkdir(path.dirname(folderOutputPath), { recursive: true });
  await fs.writeFile(folderOutputPath, html, "utf-8");

  // Supports /about
  const htmlOutputPath = path.join(distClientDir, `${cleanRoute}.html`);
  await fs.writeFile(htmlOutputPath, html, "utf-8");
}

for (const route of routes) {
  const result = await render(route);

  const appHtml = typeof result === "string" ? result : result.html;

  if (!appHtml) {
    throw new Error(`No HTML returned for route: ${route}`);
  }

  const finalHtml = template.replace("<!--ssr-outlet-->", appHtml);

  if (finalHtml.includes("<!--ssr-outlet-->")) {
    throw new Error(`SSR outlet was not replaced for route: ${route}`);
  }

  await writeRoute(route, finalHtml);

  console.log(`Prerendered ${route}`);
}
``;
