const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("combined"));

const MONGO_URL = process.env.MONGO_URL || "mongodb://mongo:27017/devopsdb";

const connectWithRetry = () => {
  mongoose.connect(MONGO_URL)
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch((err) => {
      console.error("MongoDB connection error:", err.message);
      setTimeout(connectWithRetry, 5000);
    });
};
connectWithRetry();

const TodoSchema = new mongoose.Schema({ task: { type: String, required: true } }, { timestamps: true });
const Todo = mongoose.model("Todo", TodoSchema);

app.get("/healthz", (req, res) => res.json({ status: "ok" }));

app.get("/api/todos", async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: 1 });
  res.json(todos);
});

app.post("/api/todos", async (req, res) => {
  try {
    const { task } = req.body;
    if (!task) return res.status(400).json({ error: "task is required" });
    const created = await Todo.create({ task });
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete("/api/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Todo.findByIdAndDelete(id);
    res.json({ deleted: id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
