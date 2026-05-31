//Basically it gets created to communicate with the backend

 export const addItem = async (task,date) => {
  const response = await fetch("http://localhost:3003/api/todo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task, date }),
  });
  return response.json();
};

