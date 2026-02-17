const express = require("express");
require("dotenv").config();

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "Hello from Node Docker App",
    env: process.env.APP_ENV || "development"
  });
});

module.exports = app;

