// todoHandler.js
const express = require("express");
const router = express.Router();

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
