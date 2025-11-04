import express from "express";
import { v4 as uuidv4 } from "uuid";
import { loadNotes, saveNotes } from "../utils/storage.js";

const router = express.Router();

// create note
router.post("/", async (req, res) => {
  const { title, content } = req.body;

  if (!content && !title) {
    return res
      .status(400)
      .json({ error: "Note must have at least a title or content" });
  }
  try {
    const data = await loadNotes();

    const newNote = {
      id: uuidv4(),
      title: title || "Untitled",
      content: content || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    data.notes.push(newNote);
    await saveNotes(data);

    res.status(201).json(newNote);
  } catch (err) {
    console.error("Error creating note:", err);
    res.status(500).json({ error: "Failed to create note" });
  }
});

// get all notes
router.get("/", async (req, res) => {
  try {
    const data = await loadNotes();

    const notesList = data.notes.map((note) => ({
      id: note.id,
      title: note.title,
    }));

    res.status(200).json(notesList);
  } catch (err) {
    console.error("Error fetching notes:", err);
    res.status(500).json({ error: "Failed to load notes" });
  }
});

// get note by id
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const data = await loadNotes();
    const note = data.notes.find((n) => n.id == id);
    if (!note) {
      return res.status(404).json({ error: `Note not found with id ${id}` });
    }

    res.status(200).json(note);
  } catch (err) {
    console.error("Error fetching note: ", err);
    res.status(500).json({ error: "Failed to load note" });
  }
});

// update note
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  try {
    const data = await loadNotes();
    const note = data.notes.find((n) => n.id == id);
    if (!note) {
      return res.status(404).json({ error: `Note not found with id ${id}` });
    }
    if (typeof title === "string") {
      note.title = title;
    }
    if (typeof content === "string") {
      note.content = content;
    }

    note.updatedAt = new Date().toISOString();

    await saveNotes(data);

    res.status(200).json(note);
  } catch (err) {
    console.error("Error updating note: ", err);
    res.status(500).json({ error: "Failed to update note" });
  }
});

// delete note
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const data = await loadNotes();
    const i = data.notes.findIndex((n) => n.id === id);

    if (i < 0) {
      return res.status(404).json({ error: `Note not found with id ${id}` });
    }

    data.notes.splice(i, 1);

    await saveNotes(data);

    res.status(200).json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error("Error deleting note: ", err);
    res.status(500).json({ error: "Failed to delete note" });
  }
});

export default router;
