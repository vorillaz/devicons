import fs from "fs";

export const ensureDir = (dir: string) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

export const checkIfFileExists = (filePath: string) => {
  return fs.existsSync(filePath);
};

export const nukeFolder = (folder: string) => {
  if (fs.existsSync(folder)) {
    fs.rmSync(folder, { recursive: true, force: true });
  }
  ensureDir(folder);
};

// Icon names already listed in some page's `icons:` frontmatter, so variants
// with any suffix (aspire-line, wordpress-icon-alt) don't get a stub page.
export const listedIcons = (mdxDir: string): Set<string> => {
  const listed = new Set<string>();
  if (!fs.existsSync(mdxDir)) return listed;
  for (const file of fs.readdirSync(mdxDir)) {
    if (!file.endsWith(".mdx")) continue;
    const src = fs.readFileSync(`${mdxDir}/${file}`, "utf-8");
    const match = src.match(/^icons:\s*\[([\s\S]*?)\]/m);
    if (!match) continue;
    for (const item of match[1].split(",")) {
      const name = item.trim().replace(/^["']|["']$/g, "");
      if (name) listed.add(name);
    }
  }
  return listed;
};
