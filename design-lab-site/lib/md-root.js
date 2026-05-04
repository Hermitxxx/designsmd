import path from "path";
import { existsSync } from "fs";

let cachedRoot = null;

export function getMdsRoot() {
  if (cachedRoot) {
    return cachedRoot;
  }

  const candidates = [
    path.resolve(process.cwd(), "design-mds"),
    path.resolve(process.cwd(), "..", "design-mds")
  ];

  const found = candidates.find((candidate) => existsSync(candidate));
  cachedRoot = found || candidates[0];
  return cachedRoot;
}
