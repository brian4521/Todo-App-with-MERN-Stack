// External Module
const express = require("express");
const todoItemRouter = express.Router();

// Local Module
const todoItemsController = require("../controllers/todoItemsController");


todoItemRouter.get("/", todoItemsController.todoItemsList);
todoItemRouter.post("/", todoItemsController.todoItemCreate);
todoItemRouter.put("/:id/completed", todoItemsController.markTodoItemCompleted);
todoItemRouter.delete("/:id", todoItemsController.todoItemDelete);


module.exports = todoItemRouter;
