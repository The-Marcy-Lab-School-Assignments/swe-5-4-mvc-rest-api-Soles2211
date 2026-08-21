const todoModel = require("../models/todoModel");

module.exports.listTodos = (req, res) => {
  const getTodos = todoModel.list();
  res.status(200).send(getTodos);
};

module.exports.findTodo = (req, res) => {
  const { id } = req.params;
  const todo = todoModel.find(Number(id));

  if (!todo) {
    return res.status(404).send({ message: `No todo with the id ${id}` });
  }
  res.status(200).send(todo);
};

module.exports.createTodo = (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).send({ message: "Invalid Task" });
  }

  const newTodo = todoModel.create(task);
  res.status(201).send(newTodo);
};

module.exports.updateTodo = (req, res) => {
  const { isDone } = req.body;
  const { id } = req.params;

  if (typeof isDone !== "boolean") {
    res.status(400).send({ message: "Invalid request body" });
  }

  const updatedTodo = todoModel.update(Number(id), isDone);

  if (!updatedTodo) {
    res.status(404).send({ message: `No todo with the id ${id}` });
  }

  res.status(200).send(updatedTodo);
};

module.exports.deleteTodo = (req, res) => {
  const { id } = req.params;
  const deleted = todoModel.delete(Number(id));

  if (!deleted) {
    res.status(404).send({ message: `No todo with the id ${id}` });
  }

  res.sendStatus(204);
};
