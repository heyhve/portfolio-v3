import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig } from "vite";
import {
  ArticlesPage,
  ContactPage,
  HomePage,
  ProfilePage,
  ProjectsPage,
  ProjectPage,
  projects,
  SiteFrame,
} from "./src/PortfolioSite.jsx";

const pages = { index: HomePage, about: ProfilePage, contact: ContactPage, projects: ProjectsPage, articles: ArticlesPage };
for (const project of projects) {
  pages["projects/" + project.slug] = () => React.createElement(ProjectPage, { project });
}

function render(html, page) {
  const Page = pages[page];
  const content = renderToStaticMarkup(
    React.createElement(SiteFrame, { page }, React.createElement(Page)),
  );
  return html.replace("<!--portfolio-->", () => content);
}

export default defineConfig({
  plugins: [
    {
      name: "portfolio-pages",
      enforce: "post",
      transformIndexHtml(html, context) {
        if (!context.server) return html;
        const path = new URL(context.originalUrl, "http://localhost").pathname;
        const page = path.replace(/^\//, "").replace(/(\.html|\/)$/, "");
        return render(html, Object.hasOwn(pages, page) ? page : "index");
      },
      generateBundle: {
        order: "post",
        handler(_, bundle) {
          const index = bundle["index.html"];
          const template = index.source;
          for (const page of Object.keys(pages)) {
            const source = render(template, page);
            if (page === "projects" || page === "articles") {
              this.emitFile({ type: "asset", fileName: page + "/index.html", source });
            }
            if (page === "index") index.source = source;
            else
              this.emitFile({
                type: "asset",
                fileName: page + ".html",
                source,
              });
          }
        },
      },
    },
  ],
});
