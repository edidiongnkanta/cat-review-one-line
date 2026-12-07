import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const review =
  "★★★★☆ Human makes an adequate scratching post: warm, stable, and loudly surprised.";

// The human is furniture; the cat is the expert reviewer.
async function writeReview(): Promise<void> {
  const outputDirectory =
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(
    outputDirectory,
    "entry.txt",
  );

  if (
    review.length < 1 ||
    review.length > 120 ||
    /[\r\n]/.test(review)
  ) {
    throw new Error("The review must be one line of 1 to 120 characters.");
  }

  await mkdir(outputDirectory, {
    recursive: true,
  });
  await writeFile(
    outputPath,
    `${review}\n`,
    "utf8",
  );
}

await writeReview();
