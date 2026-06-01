const todoItem = require("../models/todo-item")

exports.todoItemCreate= async (req,res,next)=>{

  const {task, date} = req.body
  const TodoItem = new todoItem({task, date})
  await TodoItem.save()
  res.status(200).json(TodoItem)

}

exports.todoItemsList = async (req,res,next)=>{

  const todoItems = await todoItem.find()
  res.status(200).json(todoItems)
}



exports.todoItemDelete = async (req,res,next)=>{ 
  const {id} = req.params
  await todoItem.findByIdAndDelete(id)
  res.status(200).json({message: "Deleted Successfully"})
}

exports.markTodoItemCompleted = async (req,res,next)=>{
  const {id} = req.params
  const TodoItem = await todoItem.findById(id)
  TodoItem.completed = true
  await TodoItem.save()
  res.status(200).json(TodoItem)  
}