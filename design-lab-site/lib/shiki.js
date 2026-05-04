import { createHighlighter } from "shiki";

let highlighterPromise;

export async function getMarkdownHtml(markdown) {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["one-dark-pro"],
      langs: ["md", "markdown"]
    });
  }

  const highlighter = await highlighterPromise;
  return highlighter.codeToHtml(markdown, {
    lang: "md",
    theme: "one-dark-pro"
  });
}
