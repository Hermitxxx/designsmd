import clsx from "clsx";

export function cn(...inputs) {
  return clsx(inputs);
}

export async function copyToClipboard(value) {
  await navigator.clipboard.writeText(value);
}

export function downloadMarkdown(content, fileName = "DESIGN.md") {
  const blob = new Blob([content], { type: "text/markdown" });
  const href = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(href);
}
