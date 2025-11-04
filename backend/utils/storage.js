import fs from "fs";
import path from "path";

const dataDir = path.resolve("data");
const notesFile = path.join(dataDir, "notes.json");

export async function loadNotes() {
  try {
    const raw = await fs.readFileSync(notesFile, "utf8");
    if (!raw.trim()) {
      return { notes: [] };
    }
    return JSON.parse(raw);
  } catch {
    return { notes: [] };
  }
}

export async function saveNotes(data) {
  await fs.writeFileSync(notesFile, JSON.stringify(data, null, 2));
}
