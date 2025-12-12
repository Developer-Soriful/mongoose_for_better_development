// importing required modules
const express = require("express");
const mongoose = require("mongoose");
const todoHandler = require("./routeHandler/todoHandler"); // creating express app
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
// connecting to MongoDB using
mongoose  
  .connect("mongodb://localhost/todos")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
  });


// routes handlers
app.use("/toto", todoHandler);

// starting the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
