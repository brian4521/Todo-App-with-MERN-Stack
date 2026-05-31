// Core Module
const path = require('path');

// External Module
const express = require('express');

const { default: mongoose } = require('mongoose');
const cors = require("cors")
// const bodyParser = require("body-parser");

const DB_PATH = "mongodb+srv://root:root@codehype.qgks6p4.mongodb.net/todoapp?retryWrites=true&w=majority";

//Local Module
const errorsController = require("./controllers/errors");
const todoItemRouter = require('./routes/todoItemsRoute');


const app = express();



app.use(express.urlencoded());

app.use(cors())
app.use(express.json())

app.use("/api/todo",todoItemRouter)


app.use(errorsController.pageNotFound);

const PORT = 3003;

mongoose.connect(DB_PATH).then(() => {
  console.log('Connected to Mongo');
  app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
  });
}).catch(err => {
  console.log('Error while connecting to Mongo: ', err);
});
