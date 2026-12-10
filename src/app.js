import express from "express";
import logger from "./middleware/logger.js";
import todosRouter from "./routes/todos.js";

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ message: "Todo API is running" });
});

app.use("/todos", todosRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});