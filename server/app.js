const express = require("express");
const morgan = require("morgan");
const data = require("./data.json");

const app = express();
const port = 3000;

app.use(morgan("dev"));
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.status(200).sendFile(__dirname + "/index.html");
});

app.get("/data", (req, res) => {
  res.status(200).json(data);
});

module.exports = app;
