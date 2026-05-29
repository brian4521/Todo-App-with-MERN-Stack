// External Module
const express = require("express");
const todoItemRouter = express.Router();

// Local Module
const todoItemsController = require("../controllers/todoItemsController");

todoItemRouter.post("/", todoItemsController.todoItemCreate);

module.exports = todoItemRouter;
