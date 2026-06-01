//Basically it gets created to communicate with the backend

 export const addItem = async (task,date) => {
  const response = await fetch("http://localhost:3003/api/todo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task, date }),
  });
  const item = await response.json();
  return mapserverItemtoLocalItem(item);
};

export const getItems = async () => {
  const response = await fetch("http://localhost:3003/api/todo");
  const items = await response.json();
  return items.map(mapserverItemtoLocalItem);
};

export const markItemCompleted = async (id) => {
  const response = await fetch(`http://localhost:3003/api/todo/${id}/completed`, {
    method: "PUT",
  });
  const item = await response.json(); 
  return mapserverItemtoLocalItem(item);
} 

export const deleteItem = async (id) => {
  const response = await fetch(`http://localhost:3003/api/todo/${id}`, {
    method: "DELETE",
  });
  const result = await response.json();
  return result._id;
}
 
export const mapserverItemtoLocalItem = (serverItem) => {
  return {
    id: serverItem._id,
    name: serverItem.task,
    dueDate: serverItem.date,
    createdAt: serverItem.createdAt,
    updatedAt: serverItem.updatedAt,

  };
};
