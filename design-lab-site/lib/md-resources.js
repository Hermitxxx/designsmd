import path from "path";
import { readdir, readFile } from "fs/promises";
import { getMdsRoot } from "@/lib/md-root";

const MDS_ROOT = getMdsRoot();

async function walkMarkdownFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const result = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      result.push(...(await walkMarkdownFiles(fullPath)));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      result.push(fullPath);
    }
  }

  return result;
}

function titleCase(value) {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

export async function getStyleDirectories() {
  const entries = await readdir(MDS_ROOT, { withFileTypes: true });
  return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
}

export async function getMarkdownResourcesByDirectory(dirName) {
  if (!dirName) {
    return [];
  }

  const styleDirectory = path.join(MDS_ROOT, dirName);
  let markdownFiles = [];

  try {
    markdownFiles = await walkMarkdownFiles(styleDirectory);
  } catch {
    return [];
  }

  const resources = await Promise.all(
    markdownFiles.map(async (filePath) => {
      const raw = await readFile(filePath, "utf-8");
      const relative = path.relative(styleDirectory, filePath).replaceAll("\\", "/");
      const chunks = relative.split("/");
      const designName = chunks.length > 1 ? titleCase(chunks[chunks.length - 2]) : titleCase(chunks[0].replace(".md", ""));

      return {
        id: relative,
        designName,
        relativePath: relative,
        content: raw
      };
    })
  );

  return resources.sort((a, b) => a.designName.localeCompare(b.designName));
}

export async function getMarkdownResources(styleLabel) {
  const dirName = String(styleLabel || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

  return getMarkdownResourcesByDirectory(dirName);
}
