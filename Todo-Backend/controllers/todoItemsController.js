const todoItem = require("../models/todo-item")

exports.todoItemCreate= async (req,res,next)=>{

  const {task, date} = req.body
  const TodoItem = new todoItem({task, date})
  await TodoItem.save()
  res.status(200).json(TodoItem)

}