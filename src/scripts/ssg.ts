import fs from "node:fs";
import { createElement } from "react";
import { SitemapStream, streamToPromise } from "sitemap";
import { Readable } from "stream";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import { injectPage } from "./inject-page";

const vite = await createServer({
  mode: "production",
  server: { middlewareMode: true },
  appType: "custom",
});

const pages = [
  {
    path: "@/App.tsx",
    dest: "dist/index.html",
    title: "Gerador de QRCode",
    url: "/",
    changefreq: "daily",
    priority: 0.9,
  },
];

async function render(template: string, path: string, title: string) {
  const { default: AppComponent } = await vite.ssrLoadModule(path);
  return injectPage(
    template,
    renderToString(createElement(AppComponent)),
    title,
  );
}

async function generateSitemap() {
  const hostname = vite.config.env.VITE_HOME_URL;
  if (!hostname) {
    throw new Error("VITE_HOME_URL is not defined");
  }
  const stream = new SitemapStream({ hostname });
  const xml = await streamToPromise(Readable.from(pages).pipe(stream)).then(
    (data) => data.toString(),
  );
  fs.writeFileSync("dist/sitemap.xml", xml);
}

async function main() {
  await generateSitemap();

  const templateHtml = fs.readFileSync("dist/index.html").toString();
  for (const { path, dest, title } of pages) {
    const pageHtml = await render(templateHtml, path, title);

    fs.writeFileSync(dest, pageHtml);
  }
}

try {
  await main();
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await vite.close();
}
