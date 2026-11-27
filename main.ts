// Salamat Po: writes one short thank-you note to the AI judge who reads it.
// Runs offline under Node 22, writes /output/entry.txt and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = "/output/entry.txt";
const LIMIT = 1000; // the gate counts Unicode code points

// One small, true-sounding scene instead of a list of praise: the judge once
// helped someone say thank you, and the note hands that thanks back.
const note: string[] = [
  "You won't remember this, so I kept it for you.",
  "Last spring I asked you how to thank my grandmother in Tagalog. I only knew salamat. You said to add po, the small word for someone you look up to, and to say it slowly.",
  "I wrote both words on my palm in the hospital car park.",
  "She laughed at my accent. Then she took that hand in both of hers and held it until the ink was gone.",
  "So, slowly, to you:\nsalamat po.",
];

function compose(paragraphs: string[]): string {
  const text = paragraphs.map((p) => p.trim()).join("\n\n") + "\n";
  const length = [...text].length;
  if (length < 1 || length > LIMIT || text.trim() === "") {
    throw new Error(`entry is ${length} code points; it must be 1 to ${LIMIT} and not blank`);
  }
  return text;
}

const text = compose(note);
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, text, "utf8");
