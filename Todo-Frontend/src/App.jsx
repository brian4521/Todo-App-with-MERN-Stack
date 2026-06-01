import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";
import "./App.css";
import { useState } from "react";
import { addItem } from "./services/itemServices";
import { useEffect } from "react";
import { getItems } from "./services/itemServices";
import { deleteItem } from "./services/itemServices";

function App() {
  const [todoItems, setTodoItems] = useState([]);

  useEffect(() => {
    getItems().then((items) => {
      setTodoItems(items);
    });
  }, []);

  const handleNewItem = async (itemName, itemDueDate) => {
    console.log(`New Item Added: ${itemName} Date:${itemDueDate}`);
    const serverItem = await addItem(itemName, itemDueDate);

    const newTodoItems = [...todoItems, serverItem];
    setTodoItems(newTodoItems);
  };

  const handleDeleteItem = async (id) => {
    const deletedItem = await deleteItem(id);
    const newTodoItems = todoItems.filter((item) => item.id !== deletedItem);
    setTodoItems(newTodoItems);
  };

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo onNewItem={handleNewItem} />
      {todoItems.length === 0 && <WelcomeMessage></WelcomeMessage>}
      <TodoItems
        todoItems={todoItems}
        onDeleteClick={handleDeleteItem}
      ></TodoItems>
    </center>
  );
}

export default App;
