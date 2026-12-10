import express from "express";

const app = express();

app.use(express.json());

let todos = [{ id: 1, title: "Learn Express", done: false }];
let nextId = 2;

app.get("/", (req, res) => {
  res.json({ message: "Todo API is running" });
});

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id); // params are strings, so convert
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.json(todo);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
