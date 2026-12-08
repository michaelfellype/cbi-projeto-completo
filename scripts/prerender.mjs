import { createServer } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

// Static HTML keeps the complete copy available to crawlers and without JavaScript.
// Vite's SSR loader transforms JSX; no extra production dependency is needed.
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const markup = renderToString(createElement(App));
  const file = new URL("../dist/index.html", import.meta.url);
  const template = await readFile(file, "utf8");
  if (!template.includes("<!--app-html-->"))
    throw new Error("Prerender marker not found in dist/index.html");
  await writeFile(
    file,
    template.replace(
      '<div id="root"><!--app-html--></div>',
      `<div id="root" data-prerendered="true">${markup}</div>`,
    ),
  );
  console.log(
    "✓ Página pré-renderizada: conteúdo indexável e pronto para hospedagem estática.",
  );
} finally {
  await vite.close();
}
