const todoItem = require("../models/todo-item")

exports.todoItemCreate= async (req,res,next)=>{

  const {task, date} = req.body
  const todoItem = new todoItem({task, date})
  await todoItem.save()
  res.status(200).json(todoItem)

}