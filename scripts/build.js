import { cp, mkdir, readFile, rm, stat } from "node:fs/promises";
import { join } from "node:path";

const sourceDirectory = "src";
const outputDirectory = "dist";
const requiredFiles = ["index.html", "app.js", "task-store.js", "styles.css"];

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const file of requiredFiles) {
  const source = join(sourceDirectory, file);
  const fileStats = await stat(source);

  if (!fileStats.isFile()) {
    throw new Error(`A build bemenete nem fájl: ${source}`);
  }

  await cp(source, join(outputDirectory, file));
}

const html = await readFile(join(outputDirectory, "index.html"), "utf8");

if (!html.includes('src="./app.js"') || !html.includes('href="./styles.css"')) {
  throw new Error("Az index.html nem hivatkozik a buildelt erőforrásokra.");
}

console.log(`Build kész: ${outputDirectory}/ (${requiredFiles.length} fájl)`);
