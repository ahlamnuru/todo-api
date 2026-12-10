import { Router } from "express";
import requireKey from "../middleware/requireKey.js";

const router = Router();

let todos = [
  { id: 1, title: "Learn Express", done: false },
];
let nextId = 2;

router.get("/", (req, res) => {
  const { done } = req.query;

  if (done === "true") {
    return res.json(todos.filter((t) => t.done === true));
  }

  if (done === "false") {
    return res.json(todos.filter((t) => t.done === false));
  }

  res.json(todos);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.json(todo);
});