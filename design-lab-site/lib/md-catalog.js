import path from "path";
import { readdir, readFile } from "fs/promises";
import { getMdsRoot } from "@/lib/md-root";

const MDS_ROOT = getMdsRoot();

function titleCase(value) {
  return String(value || "")
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

function stripQuotes(value) {
  return String(value || "").trim().replace(/^['"]|['"]$/g, "");
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    return {};
  }

  const lines = match[1].split(/\r?\n/);
  const root = {};
  const stack = [{ indent: -1, obj: root }];

  for (const rawLine of lines) {
    if (!rawLine.trim()) {
      continue;
    }

    const parsed = rawLine.match(/^(\s*)([A-Za-z0-9-]+):\s*(.*)$/);
    if (!parsed) {
      continue;
    }

    const indent = parsed[1].length;
    const key = parsed[2];
    const value = parsed[3];

    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
      stack.pop();
    }

    const parent = stack[stack.length - 1].obj;
    if (!value) {
      parent[key] = {};
      stack.push({ indent, obj: parent[key] });
    } else {
      parent[key] = stripQuotes(value);
    }
  }

  return root;
}

function normalizeHex(color, fallback) {
  const value = String(color || "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(value) || /^#[0-9a-fA-F]{3}$/.test(value)) {
    return value.toUpperCase();
  }
  return fallback;
}

function buildTokens(frontmatter) {
  const colors = frontmatter.colors || {};
  const rounded = frontmatter.rounded || {};
  const typography = frontmatter.typography || {};
  const body = typography.body || {};

  return {
    bg: normalizeHex(colors.neutral, "#101010"),
    surface: normalizeHex(colors.surface, "#181818"),
    surfaceAlt: normalizeHex(colors.secondary, "#2A2A2A"),
    accent: normalizeHex(colors.tertiary, "#FFFFFF"),
    accentFg: normalizeHex(colors["on-primary"], "#111111"),
    text: normalizeHex(colors.primary, "#F5F5F5"),
    muted: normalizeHex(colors.secondary, "#9A9A9A"),
    border: normalizeHex(colors.secondary, "#2F2F2F"),
    fontFamily: body.fontFamily || "Inter",
    borderRadius: rounded.md || rounded.lg || "8px",
    shadow: "0 8px 24px rgba(0,0,0,0.26)",
    gradientFrom: "",
    gradientTo: ""
  };
}

export async function getAllMdsDesigns() {
  const categoryEntries = await readdir(MDS_ROOT, { withFileTypes: true });
  const categories = categoryEntries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort((a, b) => a.localeCompare(b));

  const allDesigns = [];

  for (const categoryDir of categories) {
    const categoryPath = path.join(MDS_ROOT, categoryDir);
    const designEntries = await readdir(categoryPath, { withFileTypes: true });
    const designDirs = designEntries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort((a, b) => a.localeCompare(b));

    for (const designDir of designDirs) {
      const mdPath = path.join(categoryPath, designDir, "design.md");
      let markdownContent = "";

      try {
        markdownContent = await readFile(mdPath, "utf-8");
      } catch {
        continue;
      }

      const frontmatter = parseFrontmatter(markdownContent);
      const name = frontmatter.name || titleCase(designDir);
      const description = frontmatter.description || `${name} design system from ${titleCase(categoryDir)}.`;
      const slug = `${categoryDir}--${designDir}`;
      const categoryLabel = titleCase(categoryDir);
      const tokens = buildTokens(frontmatter);

      allDesigns.push({
        slug,
        name,
        designDir,
        category: categoryLabel,
        categoryDir,
        styleCategory: categoryLabel,
        tagline: description,
        tags: [categoryDir, designDir.replaceAll("-", " "), "design-md"],
        description,
        markdownContent,
        tokens
      });
    }
  }

  return allDesigns;
}

export async function getAllMdsCategories() {
  const categoryEntries = await readdir(MDS_ROOT, { withFileTypes: true });
  return categoryEntries
    .filter((entry) => entry.isDirectory())
    .map((entry) => titleCase(entry.name))
    .sort((a, b) => a.localeCompare(b));
}
