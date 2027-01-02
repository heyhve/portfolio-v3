import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";

const pages = {
  "/": ["I build products", "Check my profile", "Experience"],
  "/about": ["A little about me", "Product Management", "Tools I use", "Experience", "Say hello"],
  "/projects": ["Three apps, one pair of hands.", "/projects/aube", "Prompt Lab", "BatiScrib", "/prompt-lab.svg", "/projects/batiscrib", "/projects/prompt-lab"],
  "/projects/aube": ["Time, at a glance.", "Early development", "Design preview · Light mode", "Design preview · Dark mode", "Standard", "Compact", "https://github.com/heyhve/aube"],
  "/projects/prompt-lab": ["All projects", "https://prompt-lab.app", "https://github.com/heyhve/prompt-library", "/github-mark.svg"],
  "/projects/batiscrib": ["All projects", "Coming soon", "Describe the job", "Check the numbers"],
  "/articles": ["How to Prepare for a First Conversation with a User", "Finding the balance between preparation, curiosity, and genuine discovery.", "Jan 2027", "Medium", "/articles/user-conversation.webp"],
  "/contact": ["Let’s talk", "Email", "LinkedIn"],
};

for (const [path, content] of Object.entries(pages)) {
  test(path, () => {
    const fileName = path === "/" ? "/index" : path;
    const html = readFileSync("dist" + fileName + ".html", "utf8");
    if (path === "/projects") {
      assert.match(html, /href="\/projects\/prompt-lab".*href="\/projects\/batiscrib".*href="\/projects\/aube"/s);
      assert.equal(readFileSync("dist/projects/index.html", "utf8"), html);
    }
    if (path === "/articles") {
      assert.equal(readFileSync("dist/articles/index.html", "utf8"), html);
      assert.match(html, /href="\/articles\/" aria-current="page"/);
      assert.ok(html.includes('href="https://medium.com/@heyhayssem/how-to-prepare-for-a-first-conversation-with-a-user-c998dd31469c" target="_blank" rel="noopener noreferrer"'));
      assert.match(html, /<ul class="article-list">/);
      const [, srcSet] = html.match(/<img class="article-cover"[^>]+srcSet="([^"]+)"/i);
      for (const candidate of srcSet.split(", ")) {
        const [src, width] = candidate.split(" ");
        assert.ok(existsSync("dist" + src), src);
        assert.ok(statSync("dist" + src).size < 16000, src);
        assert.match(width, /^\d+w$/);
      }
      assert.ok(html.includes('sizes="(max-width: 380px) 70px, (max-width: 700px) 84px, (max-width: 1082px) 17vw, 184px"'));
    }
    const main = html.split("<main")[1].split("</main>")[0];
    if (path === "/projects" || path === "/projects/aube") {
      const logo = readFileSync("public/aube.svg", "base64");
      assert.ok(main.includes("data:image/svg+xml;base64," + logo));
      assert.doesNotMatch(html, /href="\/aube.svg"|src="\/aube.svg"/);
    }
    assert.equal(main.match(/<h1\b/g)?.length, 1);
    for (const label of content) assert.ok(main.includes(label), label);
    for (const link of ["/", "/about", "/projects/", "/articles/", "/contact", "mailto:heyhayssem@gmail.com", "https://github.com/heyhve", "https://www.linkedin.com/in/hayssem-elsayed/"]) {
      assert.ok(html.includes('href="' + link + '"'), link);
    }
    for (const [, file] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
      const localPath = file.split(/[?#]/)[0];
      const target = localPath.endsWith("/") ? localPath + "index.html" : localPath;
      assert.ok(existsSync("dist" + target) || existsSync("dist" + target + ".html"), file);
    }
    if (path === "/projects/aube") {
      assert.doesNotMatch(main, /Coming soon|Download|Visit website/i);
    } else if (path.startsWith("/projects/")) {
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

test("Serve the BatiScrib font locally without a Google Fonts request", () => {
  const html = readFileSync("dist/projects/index.html", "utf8");
  const [, stylesheet] = html.match(/href="(\/assets\/[^"]+\.css)"/);
  const css = readFileSync("dist" + stylesheet, "utf8");
  assert.doesNotMatch(html + css, /fonts\.(googleapis|gstatic)\.com/);
  assert.ok(css.includes("/fonts/jost-batiscrib-800.woff2"));
  assert.equal(readFileSync("dist/fonts/jost-batiscrib-800.woff2").toString("ascii", 0, 4), "wOF2");
});
