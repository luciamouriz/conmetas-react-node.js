require("dotenv").config({ path: "./config.env" });
const express = require("express");
const cors = require("cors");
const mongoose = require("./db/conn");
const useRoutes = require("./routes/long-goals")

const app = express()
const port = process.env.PORT || 5000;
app.use(cors());
app.use(express.json())
app.use('/api', useRoutes) //api/users


app.get('/', (req, res) => {
  res.send("Welcome to my api")
})


app.listen(port, () => console.log("listen on " + port)) 