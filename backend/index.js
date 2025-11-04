import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import notesRouter from "./routes/router.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use("/notes", notesRouter);

app.get("/", (req, res) => {
  res.send("Markdown Notes API is running");
});

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
