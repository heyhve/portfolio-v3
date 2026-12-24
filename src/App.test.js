import { after, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router";
import { createServer } from "vite";

const vite = await createServer({
  cacheDir: "node_modules/.vite-tests",
  server: { middlewareMode: true, ws: false, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
after(() => vite.close());
const { PortfolioRoutes } = await vite.ssrLoadModule("/src/App.jsx");

const pages = {
  "/": ["I build products", "Check my profile", "Experience"],
  "/about": ["A little about me", "Product Management", "Tools I use", "Experience", "Say hello"],
  "/projects": ["Prompt Lab", "BatiScrib", "/prompt-lab.svg", "/projects/batiscrib", "/projects/prompt-lab"],
  "/projects/prompt-lab": ["All projects", "https://prompt-lab.app", "https://github.com/heyhve/prompt-library", "/github-mark.svg"],
  "/projects/batiscrib": ["All projects", "Coming soon", "Describe the job", "Check the numbers"],
  "/contact": ["Let’s talk", "Email", "LinkedIn"],
};

for (const [path, content] of Object.entries(pages)) {
  test(path, () => {
    const html = renderToStaticMarkup(createElement(StaticRouter, { location: path }, createElement(PortfolioRoutes)));
    const main = html.split("<main")[1].split("</main>")[0];
    assert.equal(main.match(/<h1\b/g)?.length, 1);
    for (const label of content) assert.ok(main.includes(label), label);
    for (const link of ["/", "/about", "/projects", "/contact", "mailto:heyhayssem@gmail.com", "https://github.com/heyhve", "https://www.linkedin.com/in/hayssem-elsayed/"]) {
      assert.ok(html.includes('href="' + link + '"'), link);
    }
    for (const [, file] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
      assert.ok(Object.hasOwn(pages, file) || existsSync("public" + file), file);
    }
    if (path.startsWith("/projects/")) {
      const shots = [...main.matchAll(/href="([^"]+\.jpg)"/g)];
      assert.equal(shots.length, 2);
      for (const [, file] of shots) assert.ok(main.includes('src="' + file + '"'));
    }
    if (path === "/projects/batiscrib") {
      assert.match(main, /<button disabled="">Coming soon<\/button>/);
      assert.doesNotMatch(main, /github|localhost|127\.0\.0\.1/i);
    }
  });
}
