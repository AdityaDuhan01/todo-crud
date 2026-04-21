const express = require("express");
const app = express();

let todos = [];

app.use(express.json());

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  todos.push(req.body);
  res.send("Todo added");
});

app.delete("/todos/:id", (req, res) => {
  todos.splice(req.params.id, 1);
  res.send("Deleted");
});

app.listen(3000, () => console.log("Server running"));