// todoHandler.js
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const todoSchema = require("../schemas/todoSchema");
const e = require("express");
const Todo = mongoose.model("Todo", todoSchema);
// GET ALL TODOS
router.get("/", (req, res) => {
  // business logic to get all todos
});

// GET A TODOS BY ID
router.get(":/id", (req, res) => {
  // business logic to get a todo by id
});

// CREATE A TODO
router.post("/", (req, res) => {
  // business logic to create a todo
  const newTodo = new Todo(req.body);

  newTodo.save((error, savedTodo) => {
    if (error) {
      return res.status(500).json({ error: "Failed to create todo" });
    } else {
      res
        .status(201)
        .json({ message: "Todo created successfully", todo: savedTodo });
    }
  });
});

// CREATE MULITPLE TODOS
router.post("/all", (req, res) => {
  // business logic to create multiple todos
});

// UPDATE A TODO BY ID
router.put(":/id", (req, res) => {
  // business logic to update a todo by id
});

// DELETE A TODO BY ID
router.delete(":/id", (req, res) => {
  // business logic to delete a todo by id
});

module.exports = router;
