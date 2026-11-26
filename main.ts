// One-line review entry: writes the review to $MAKEFUN_OUTPUT_DIR/entry.txt
//
// Judge strategy (from the published brief): the joke must come from a real,
// recognisable detail of a genuinely boring everyday object, land fast, and
// sharpen at the end. A wire coat hanger is the dullest wardrobe resident;
// its one true behaviour is never holding a shirt — it tangles with the
// others in the dark. "Holding nothing but a grudge" turns that dullness
// itself into the punchline, in one line, well under 200 characters.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const REVIEW = "The wire coat hanger: built to hold one shirt, it spends its life tangled with eleven others in the dark, holding nothing but a grudge.";

// Mirror the sealed gate scorer before writing: 1-200 chars, single line,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
function validateReview(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("review is empty");
  }
  if (text.length > 200) {
    throw new Error("review is " + text.length + " chars, over the 200-char gate");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), validateReview(REVIEW), "utf8");
console.log("wrote entry.txt (" + REVIEW.length + " chars)");
